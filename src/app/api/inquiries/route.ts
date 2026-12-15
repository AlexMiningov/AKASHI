import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  formatInquiryBriefText,
  validateInquiry,
} from "@/lib/inquiry";

const MAX_BODY_BYTES = 8 * 1024;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_LIMIT_MAX_KEYS = 1000;

interface RateEntry {
  count: number;
  resetAt: number;
}

const rateStore = globalThis as unknown as {
  inquiryRateMap?: Map<string, RateEntry>;
};

function getRateMap(): Map<string, RateEntry> {
  if (!rateStore.inquiryRateMap) {
    rateStore.inquiryRateMap = new Map();
  }
  return rateStore.inquiryRateMap;
}

function getClientKey(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first.slice(0, 64);
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 64);
  return "anonymous";
}

function checkRateLimit(key: string): { allowed: boolean; retryAfterSec?: number } {
  const now = Date.now();
  const map = getRateMap();

  if (map.size > RATE_LIMIT_MAX_KEYS) {
    for (const [k, entry] of map.entries()) {
      if (entry.resetAt <= now || map.size > RATE_LIMIT_MAX_KEYS) {
        map.delete(k);
      }
      if (map.size <= RATE_LIMIT_MAX_KEYS * 0.75) break;
    }
  }

  const existing = map.get(key);
  if (!existing || existing.resetAt <= now) {
    map.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true };
  }

  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    const retryAfterSec = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
    return { allowed: false, retryAfterSec };
  }

  existing.count += 1;
  return { allowed: true };
}

function createReferenceId(): string {
  const random = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `AK-${random}`;
}

export async function POST(request: NextRequest) {
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin" && fetchSite !== "none") {
    return NextResponse.json(
      { ok: false, error: "Запрос отклонён политикой безопасности." },
      { status: 403 }
    );
  }

  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, error: "Слишком большой объём сообщения." },
      { status: 413 }
    );
  }

  const clientKey = getClientKey(request);
  const limit = checkRateLimit(clientKey);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Слишком много отправок подряд. Попробуйте через несколько минут или напишите напрямую в Telegram.",
      },
      {
        status: 429,
        headers: limit.retryAfterSec
          ? { "Retry-After": String(limit.retryAfterSec) }
          : undefined,
      }
    );
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Не удалось прочитать данные формы." },
      { status: 400 }
    );
  }

  if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, error: "Слишком большой объём сообщения." },
      { status: 413 }
    );
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawBody);
  } catch {
    return NextResponse.json(
      { ok: false, error: "Некорректный формат запроса." },
      { status: 400 }
    );
  }

  if (
    parsed &&
    typeof parsed === "object" &&
    typeof (parsed as Record<string, unknown>).companyWebsite === "string" &&
    (parsed as Record<string, unknown>).companyWebsite !== ""
  ) {
    return NextResponse.json({
      ok: true,
      referenceId: createReferenceId(),
      delivered: "preview",
    });
  }

  const validation = validateInquiry(parsed);
  if (!validation.valid || !validation.data) {
    return NextResponse.json(
      {
        ok: false,
        error: "Проверьте корректность заполнения полей.",
        fieldErrors: validation.errors,
      },
      { status: 400 }
    );
  }

  const referenceId = createReferenceId();
  const briefText = formatInquiryBriefText(validation.data, referenceId);

  const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim() ?? "";
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim() ?? "";

  if (botToken !== "" && chatId !== "") {
    try {
      const telegramEndpoint = `https://api.telegram.org/bot${encodeURIComponent(botToken)}/sendMessage`;
      const response = await fetch(telegramEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: briefText,
          disable_web_page_preview: true,
        }),
        signal: AbortSignal.timeout(8000),
      });

      if (!response.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Сервис доставки временно недоступен. Попробуйте ещё раз или напишите напрямую в Telegram.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        referenceId,
        delivered: "telegram",
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Не удалось доставить заявку из-за сетевой задержки. Попробуйте ещё раз или напишите напрямую в Telegram.",
        },
        { status: 502 }
      );
    }
  }

  return NextResponse.json({
    ok: true,
    referenceId,
    delivered: "preview",
  });
}
