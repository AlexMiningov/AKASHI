"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Lock,
  RotateCcw,
} from "lucide-react";
import { PhoneIcon, TelegramIcon } from "@/components/contact-icons";
import { UsdtPayment } from "@/components/usdt-payment";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SITE_META, telegramWithText } from "@/lib/content";
import {
  DIRECTION_OPTIONS,
  FORMAT_OPTIONS,
  formatInquiryBriefText,
  getDirectionLabel,
  getFormatLabel,
  validateInquiry,
  type InquiryDirectionValue,
  type InquiryFieldErrors,
  type InquiryFormatValue,
} from "@/lib/inquiry";

interface ContactSectionProps {
  direction: InquiryDirectionValue;
  format: InquiryFormatValue;
  onDirectionChange: (value: InquiryDirectionValue) => void;
  onFormatChange: (value: InquiryFormatValue) => void;
  embedded?: boolean;
}

function ChoiceCards<T extends string>({
  legend,
  name,
  value,
  options,
  onChange,
  error,
}: {
  legend: string;
  name: string;
  value: T;
  options: readonly { value: T; label: string }[];
  onChange: (value: T) => void;
  error?: string;
}) {
  return (
    <fieldset className="min-w-0 space-y-2">
      <legend className="text-sm font-medium text-foreground">
        {legend}
      </legend>
      <div className="grid gap-2">
        {options.map((opt) => {
          const selected = value === opt.value;
          return (
            <label
              key={opt.value}
              className={
                selected
                  ? "flex cursor-pointer items-start gap-3 rounded-xl border border-[#D7BC8A] bg-[#D7BC8A]/12 px-3.5 py-3 text-sm leading-snug text-white"
                  : "flex cursor-pointer items-start gap-3 rounded-xl border border-white/12 bg-[#0C0E12] px-3.5 py-3 text-sm leading-snug text-white/85 hover:border-white/30"
              }
            >
              <input
                type="radio"
                name={name}
                value={opt.value}
                checked={selected}
                onChange={() => onChange(opt.value)}
                className="mt-1 size-4 shrink-0 accent-[#D7BC8A] focus-visible:outline-none"
              />
              <span className="min-w-0 flex-1 text-base leading-snug break-words">{opt.label}</span>
            </label>
          );
        })}
      </div>
      {error ? <p className="text-xs text-destructive">{error}</p> : null}
    </fieldset>
  );
}

interface SubmittedState {
  referenceId: string;
  delivered: "telegram" | "preview";
  name: string;
  contact: string;
  direction: InquiryDirectionValue;
  format: InquiryFormatValue;
  message: string;
}

export function ContactSection({
  direction,
  format,
  onDirectionChange,
  onFormatChange,
  embedded = false,
}: ContactSectionProps) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(true);
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [fieldErrors, setFieldErrors] = useState<InquiryFieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedState | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    const payload = {
      name,
      contact,
      direction,
      format,
      message,
      consent,
      companyWebsite,
    };

    const clientCheck = validateInquiry(payload);
    if (!clientCheck.valid || !clientCheck.data) {
      setFieldErrors(clientCheck.errors);
      const order: [keyof InquiryFieldErrors, string][] = [
        ["direction", "inquiry-direction"],
        ["format", "inquiry-format"],
        ["name", "inquiry-name"],
        ["contact", "inquiry-contact"],
        ["message", "inquiry-message"],
        ["consent", "inquiry-consent"],
      ];
      const errors = clientCheck.errors;
      requestAnimationFrame(() => {
        for (const [key, id] of order) {
          if (!errors[key]) continue;
          const node =
            document.getElementById(id) ??
            document.querySelector<HTMLElement>(`[name="${id}"]`);
          node?.focus();
          break;
        }
      });
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(clientCheck.data),
      });

      const body = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        referenceId?: string;
        delivered?: "telegram" | "preview";
        error?: string;
        fieldErrors?: InquiryFieldErrors;
      };

      if (!response.ok || !body.ok || !body.referenceId) {
        if (body.fieldErrors) {
          setFieldErrors(body.fieldErrors);
        }
        setSubmitError(
          body.error ??
            "Не удалось отправить заявку. Попробуйте ещё раз или напишите в Telegram."
        );
        return;
      }

      setSubmitted({
        referenceId: body.referenceId,
        delivered: body.delivered === "telegram" ? "telegram" : "preview",
        name: clientCheck.data.name,
        contact: clientCheck.data.contact,
        direction: clientCheck.data.direction,
        format: clientCheck.data.format,
        message: clientCheck.data.message,
      });
      setName("");
      setContact("");
      setMessage("");
      setCompanyWebsite("");
    } catch {
      setSubmitError(
        "Сетевая ошибка при отправке. Проверьте соединение или свяжитесь напрямую в Telegram."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyBrief = async () => {
    if (!submitted) return;
    const text = formatInquiryBriefText(submitted, submitted.referenceId);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const telegramShareHref = submitted
    ? `${SITE_META.contacts.telegramUrl}?text=${encodeURIComponent(
        formatInquiryBriefText(submitted, submitted.referenceId)
      )}`
    : SITE_META.contacts.telegramUrl;

  return (
    <section
      id="contact"
      className={
        embedded
          ? "overflow-x-clip text-[#f4f4f2]"
          : "overflow-x-clip bg-[#111111] py-20 text-[#f4f4f2] sm:py-28"
      }
    >
      <div className={embedded ? "flex flex-col gap-3" : "mx-auto max-w-6xl px-5 sm:px-8"}>
        {embedded ? null : (
          <div className="rounded-[2rem] bg-[#D7BC8A] px-6 py-12 text-[#141414] sm:px-12 sm:py-16">
            <h2 className="max-w-xl font-serif text-4xl leading-[1.05] font-medium tracking-[-0.03em] sm:text-6xl">
              Начну с установочной диагностики
            </h2>
            <a
              href="#inquiry-form"
              className="mt-8 inline-flex h-11 items-center rounded-full bg-[#141414] px-6 text-[13px] font-medium text-[#D7BC8A]"
            >
              Назначить диагностику
            </a>
          </div>
        )}

        <div
          id="inquiry-form"
          className={
            embedded
              ? "rounded-[28px] border border-white/12 bg-black/75 p-5 backdrop-blur-md lg:p-8"
              : "mt-16 max-w-2xl scroll-mt-28"
          }
        >
          <p className="text-sm text-muted-foreground">
            06 / Первый шаг
          </p>
          <h2
            className={
              embedded
                ? "mt-2 font-serif text-[1.7rem] leading-[1.15] font-medium tracking-[-0.03em] text-white lg:text-5xl lg:leading-[1.05]"
                : "mt-4 font-serif text-4xl font-medium leading-[1.08] tracking-[-0.03em] text-[#f4f4f2] sm:text-5xl"
            }
          >
            Установочная стратегическая диагностика
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground">
            1,5 часа, чтобы увидеть суть вашей задачи, определить «точку перекоса»
            и понять, в каком формате мне имеет смысл двигаться дальше. Оставьте
            запрос через форму ниже — я изучу вводные и отвечу лично.
          </p>
        </div>

        <div className={embedded ? "grid min-w-0 gap-3 lg:grid-cols-5 lg:items-start lg:gap-4" : "mt-12 grid min-w-0 gap-8 lg:grid-cols-12 lg:gap-10"}>
          <div
            className={
              embedded
                ? "min-w-0 rounded-[28px] border border-white/12 bg-black/75 p-5 backdrop-blur-md lg:col-span-3 lg:p-8"
                : "min-w-0 rounded-2xl border border-white/12 bg-[#161616] p-6 sm:p-10 lg:col-span-7"
            }
          >
            {submitted ? (
              <div className="space-y-6">
                <div className="flex items-start gap-3.5">
                  <CheckCircle2 className="mt-0.5 size-6 shrink-0 text-brass" />
                  <div>
                    <p className="text-sm text-[#D7BC8A]">
                      Заявка оформлена · {submitted.referenceId}
                    </p>
                    <h3 className="mt-1.5 font-serif text-3xl font-normal text-foreground">
                      Благодарю, {submitted.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {submitted.delivered === "telegram"
                        ? "Ваш запрос передан напрямую Андрею Акаши. Я изучу вводные и свяжусь с вами по указанному контакту в течение дня."
                        : "Запрос проверен и сформирован на сайте. Для мгновенной передачи в личный диалог вы можете также отправить готовый текст в Telegram в один клик."}
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5 border border-border/80 bg-[#0C0E12] p-5 text-sm">
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <span className="text-muted-foreground">Направление</span>
                    <span className="break-words text-foreground">
                      {getDirectionLabel(submitted.direction)}
                    </span>
                  </div>
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <span className="text-muted-foreground">Формат</span>
                    <span className="break-words text-foreground">
                      {getFormatLabel(submitted.format)}
                    </span>
                  </div>
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <span className="text-muted-foreground">Контакт</span>
                    <span className="break-words text-foreground">{submitted.contact}</span>
                  </div>
                  {submitted.message && (
                    <div className="border-t border-border/60 pt-3">
                      <p className="text-xs text-muted-foreground">
                        Кратко о задаче
                      </p>
                      <p className="mt-1 whitespace-pre-wrap text-foreground/90">
                        {submitted.message}
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <a
                    href={telegramShareHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#D7BC8A] px-5 py-2.5 text-center text-sm leading-snug font-medium whitespace-normal text-[#141414] transition-colors duration-200 hover:bg-[#E6D0A4]"
                  >
                    <TelegramIcon className="size-4 shrink-0" />
                    <span>
                      {submitted.delivered === "telegram"
                        ? "Открыть Telegram @Andrey_akashi"
                        : "Передать в Telegram @Andrey_akashi"}
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-white/15 bg-transparent px-5 py-2.5 text-center text-sm leading-snug font-medium whitespace-normal text-white transition-colors duration-200 hover:border-[#D7BC8A]/60"
                  >
                    {copied ? (
                      <>
                        <Check className="size-3.5 shrink-0 text-[#D7BC8A]" />
                        <span>Скопировано</span>
                      </>
                    ) : (
                      <>
                        <Copy className="size-3.5 shrink-0" />
                        <span>Скопировать текст запроса</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-2.5 text-center text-sm leading-snug whitespace-normal text-muted-foreground transition-colors duration-200 hover:text-foreground"
                  >
                    <RotateCcw className="size-3.5 shrink-0" />
                    <span>Новый запрос</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="min-w-0 space-y-5">
                <div className="flex items-start justify-between gap-3 border-b border-border/70 pb-4">
                  <div className="min-w-0">
                    <h3 className="font-serif text-2xl leading-tight font-normal break-words text-foreground">
                      Запрос на диагностику или сессию
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed break-words text-muted-foreground">
                      Заполнение занимает 1–2 минуты. Все поля передаются конфиденциально.
                    </p>
                  </div>
                  <Lock className="mt-1 hidden size-4 shrink-0 text-brass/80 lg:block" />
                </div>

                <ChoiceCards
                  legend="Направление"
                  name="inquiry-direction"
                  value={direction}
                  options={DIRECTION_OPTIONS}
                  error={fieldErrors.direction}
                  onChange={(value) => {
                    onDirectionChange(value);
                    setFieldErrors((prev) => ({
                      ...prev,
                      direction: undefined,
                    }));
                  }}
                />

                <ChoiceCards
                  legend="Формат"
                  name="inquiry-format"
                  value={format}
                  options={FORMAT_OPTIONS}
                  error={fieldErrors.format}
                  onChange={(value) => {
                    onFormatChange(value);
                    setFieldErrors((prev) => ({
                      ...prev,
                      format: undefined,
                    }));
                  }}
                />

                <div className="grid min-w-0 gap-5">
                  <div className="space-y-2">
                    <Label
                      htmlFor="inquiry-name"
                      className="block text-sm leading-snug font-medium break-words text-foreground"
                    >
                      Ваше имя *
                    </Label>
                    <Input
                      id="inquiry-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Как к вам обращаться"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (fieldErrors.name) {
                          setFieldErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={fieldErrors.name ? "inquiry-name-error" : undefined}
                      className="h-11 w-full min-w-0 rounded-sm border-input bg-[#0C0E12] px-3.5 text-base placeholder:text-muted-foreground"
                    />
                    {fieldErrors.name && (
                      <p id="inquiry-name-error" className="text-sm text-destructive">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="inquiry-contact"
                      className="block text-sm leading-snug font-medium break-words text-foreground"
                    >
                      Telegram, телефон или email *
                    </Label>
                    <Input
                      id="inquiry-contact"
                      name="contact"
                      type="text"
                      placeholder="@username или +375 / +7 ..."
                      value={contact}
                      onChange={(e) => {
                        setContact(e.target.value);
                        if (fieldErrors.contact) {
                          setFieldErrors((prev) => ({
                            ...prev,
                            contact: undefined,
                          }));
                        }
                      }}
                      aria-invalid={Boolean(fieldErrors.contact)}
                      aria-describedby={fieldErrors.contact ? "inquiry-contact-error" : undefined}
                      className="h-11 w-full min-w-0 rounded-sm border-input bg-[#0C0E12] px-3.5 text-base placeholder:text-muted-foreground"
                    />
                    {fieldErrors.contact && (
                      <p id="inquiry-contact-error" className="text-sm text-destructive">
                        {fieldErrors.contact}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="inquiry-message"
                    className="block text-sm leading-snug font-medium break-words text-foreground"
                  >
                    Кратко о задаче или ситуации
                  </Label>
                  <Textarea
                    id="inquiry-message"
                    name="message"
                    rows={4}
                    placeholder="В 2–4 предложениях: в какой точке вы сейчас находитесь и что хочется прояснить или собрать."
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (fieldErrors.message) {
                        setFieldErrors((prev) => ({
                          ...prev,
                          message: undefined,
                        }));
                      }
                    }}
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={fieldErrors.message ? "inquiry-message-error" : undefined}
                    className="min-h-28 w-full min-w-0 resize-y rounded-sm border-input bg-[#0C0E12] px-3.5 py-3 text-base leading-relaxed break-words placeholder:text-muted-foreground"
                  />
                  {fieldErrors.message && (
                    <p id="inquiry-message-error" className="text-sm text-destructive">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-[9999px] opacity-0"
                >
                  <label htmlFor="company-website">Company Website</label>
                  <input
                    id="company-website"
                    name="companyWebsite"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={companyWebsite}
                    onChange={(e) => setCompanyWebsite(e.target.value)}
                  />
                </div>

                <div className="space-y-2 pt-1">
                  <label className="flex min-w-0 cursor-pointer items-start gap-3 text-sm leading-relaxed text-foreground/90">
                    <Checkbox
                      id="inquiry-consent"
                      checked={consent}
                      onCheckedChange={(checked) => {
                        setConsent(Boolean(checked));
                        if (fieldErrors.consent) {
                          setFieldErrors((prev) => ({
                            ...prev,
                            consent: undefined,
                          }));
                        }
                      }}
                      className="mt-0.5 border-white/30 data-checked:border-[#D7BC8A] data-checked:bg-[#D7BC8A] data-checked:text-[#141414]"
                    />
                    <span className="min-w-0 flex-1 break-words">
                      Подтверждаю отправку запроса лично Андрею Акаши для
                      первичной связи в закрытом, конфиденциальном контуре.{" "}
                      <a
                        href="/privacy"
                        className="text-[#D7BC8A] underline decoration-[#D7BC8A]/40 underline-offset-4"
                      >
                        Политика конфиденциальности
                      </a>
                    </span>
                  </label>
                  {fieldErrors.consent && (
                    <p id="inquiry-consent-error" className="text-sm text-destructive">
                      {fieldErrors.consent}
                    </p>
                  )}
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="border border-destructive/40 bg-destructive/10 px-4 py-3 text-xs leading-relaxed text-foreground"
                  >
                    {submitError}
                  </div>
                )}

                <div className="pt-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-full bg-[#D7BC8A] px-6 py-2.5 text-center font-sans text-sm leading-snug font-medium whitespace-normal text-[#141414] transition-colors duration-200 hover:bg-[#E6D0A4] disabled:cursor-not-allowed disabled:opacity-60 lg:w-fit"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="mr-2 size-4 animate-spin" />
                        <span>Отправляю запрос…</span>
                      </>
                    ) : (
                      <span>Написать лично</span>
                    )}
                  </button>
                  <p className="mt-4 text-sm leading-relaxed break-words text-muted-foreground">
                    Запрос читается лично и остаётся в закрытом контуре.
                  </p>
                </div>
              </form>
            )}
          </div>

          <div
            className={
              embedded
                ? "flex min-w-0 flex-col gap-3 lg:col-span-2"
                : "flex min-w-0 flex-col gap-6 lg:col-span-5"
            }
          >
          <aside
            className={
              embedded
                ? "flex min-w-0 flex-col gap-4 rounded-[28px] border border-white/12 bg-black/75 p-5 text-[#f4f4f2] backdrop-blur-md lg:p-8"
                : "flex min-w-0 flex-col justify-between gap-6 rounded-2xl border border-white/12 bg-[#151515] p-6 text-[#f4f4f2] sm:p-10"
            }
          >
            <div>
              <p className="text-sm text-[#D7BC8A]">Прямая связь</p>
              <h3 className="mt-3 font-serif text-3xl font-medium text-[#f4f4f2]">
                Контакты Андрея Акаши
              </h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                Если удобнее начать с короткого личного сообщения или звонка —
                выберите прямой канал.
              </p>

              <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
                <a
                  href={telegramWithText()}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between py-4 transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="grid size-8 shrink-0 place-items-center text-[#D7BC8A]">
                      <TelegramIcon className="size-8" />
                    </span>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Telegram (основной канал)
                      </p>
                      <p className="mt-0.5 text-base font-medium text-[#f4f4f2] group-hover:text-[#D7BC8A]">
                        {SITE_META.contacts.telegramHandle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brass" />
                </a>

                <a
                  href={SITE_META.contacts.phoneByHref}
                  className="group flex items-center justify-between py-4 transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full border border-[#D7BC8A]/50 text-[#D7BC8A]">
                      <PhoneIcon className="size-[18px]" />
                    </span>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Беларусь
                      </p>
                      <p className="mt-0.5 text-base text-[#f4f4f2] transition-colors duration-200 group-hover:text-[#D7BC8A]">
                        {SITE_META.contacts.phoneByDisplay}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-brass" />
                </a>

                <a
                  href={SITE_META.contacts.phoneRuHref}
                  className="group flex items-center justify-between py-4 transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full border border-[#D7BC8A]/50 text-[#D7BC8A]">
                      <PhoneIcon className="size-[18px]" />
                    </span>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Россия
                      </p>
                      <p className="mt-0.5 text-base text-[#f4f4f2] transition-colors duration-200 group-hover:text-[#D7BC8A]">
                        {SITE_META.contacts.phoneRuDisplay}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-brass" />
                </a>
              </div>
            </div>

            <div className="border-t border-white/10 pt-5 text-sm leading-relaxed text-muted-foreground">
              <p className="text-sm text-[#D7BC8A]">
                Ритм ответа
              </p>
              <p className="mt-2">
                Отвечаю лично, без спешки и скриптов — как правило, в течение дня.
                Если задача срочная и касается антикризисных переговоров, отметьте
                это в первой строке.
              </p>
            </div>
          </aside>
          <UsdtPayment column />
          </div>
        </div>
      </div>
    </section>
  );
}
