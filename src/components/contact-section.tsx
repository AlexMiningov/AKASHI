"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Lock,
  Phone,
  RotateCcw,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { SITE_META } from "@/lib/content";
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
          <div className="rounded-[2rem] bg-[#E4F56B] px-6 py-12 text-[#141414] sm:px-12 sm:py-16">
            <h2 className="max-w-xl font-serif text-4xl leading-[1.05] font-medium tracking-[-0.03em] sm:text-6xl">
              Начнём с установочной диагностики
            </h2>
            <a
              href="#inquiry-form"
              className="mt-8 inline-flex h-11 items-center rounded-full bg-[#141414] px-6 text-[13px] font-medium text-[#E4F56B]"
            >
              Назначить диагностику
            </a>
          </div>
        )}

        <div
          id="inquiry-form"
          className={
            embedded
              ? "rounded-[28px] border border-white/10 bg-black/45 p-5 backdrop-blur-xl"
              : "mt-16 max-w-2xl scroll-mt-28"
          }
        >
          <p className="text-[11px] tracking-[0.16em] text-white/45 uppercase">
            06 / Первый шаг
          </p>
          <h2
            className={
              embedded
                ? "mt-2 font-serif text-[1.7rem] leading-[1.15] font-medium tracking-[-0.03em] text-white"
                : "mt-4 font-serif text-4xl font-medium leading-[1.08] tracking-[-0.03em] text-[#f4f4f2] sm:text-5xl"
            }
          >
            Установочная стратегическая диагностика
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/60">
            1,5 часа, чтобы увидеть суть вашей задачи, определить «точку перекоса»
            и понять, в каком формате нам имеет смысл двигаться дальше. Оставьте
            запрос через форму ниже — я изучу вводные и отвечу лично.
          </p>
        </div>

        <div className={embedded ? "grid min-w-0 gap-3" : "mt-12 grid min-w-0 gap-8 lg:grid-cols-12 lg:gap-10"}>
          <div
            className={
              embedded
                ? "min-w-0 rounded-[28px] border border-white/10 bg-black/45 p-5 backdrop-blur-xl"
                : "min-w-0 rounded-2xl border border-white/12 bg-[#161616] p-6 sm:p-10 lg:col-span-7"
            }
          >
            {submitted ? (
              <div className="space-y-6">
                <div className="flex items-start gap-3.5">
                  <CheckCircle2 className="mt-0.5 size-6 shrink-0 text-brass" />
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.16em] text-brass uppercase">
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
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between">
                    <span className="text-muted-foreground">Направление</span>
                    <span className="text-foreground">
                      {getDirectionLabel(submitted.direction)}
                    </span>
                  </div>
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between">
                    <span className="text-muted-foreground">Формат</span>
                    <span className="text-foreground">
                      {getFormatLabel(submitted.format)}
                    </span>
                  </div>
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between">
                    <span className="text-muted-foreground">Контакт</span>
                    <span className="text-foreground">{submitted.contact}</span>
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

                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Button
                    nativeButton={false}
                    render={
                      <a
                        href={telegramShareHref}
                        target="_blank"
                        rel="noreferrer"
                      />
                    }
                    className="h-10 rounded-sm bg-brass px-5 text-xs font-medium tracking-[0.08em] text-[#0B0C0E] uppercase hover:bg-brass-soft"
                  >
                    <Send className="mr-1.5 size-3.5" />
                    <span>
                      {submitted.delivered === "telegram"
                        ? "Открыть Telegram @Andrey_akashi"
                        : "Передать в Telegram @Andrey_akashi"}
                    </span>
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleCopyBrief}
                    className="h-10 rounded-sm border-border bg-transparent px-4 text-xs font-medium tracking-[0.08em] text-foreground uppercase hover:border-brass/45 hover:bg-white/[0.03]"
                  >
                    {copied ? (
                      <>
                        <Check className="mr-1.5 size-3.5 text-brass" />
                        <span>Скопировано</span>
                      </>
                    ) : (
                      <>
                        <Copy className="mr-1.5 size-3.5" />
                        <span>Скопировать текст запроса</span>
                      </>
                    )}
                  </Button>

                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => setSubmitted(null)}
                    className="h-10 rounded-sm px-3 text-xs text-muted-foreground hover:text-foreground"
                  >
                    <RotateCcw className="mr-1.5 size-3.5" />
                    <span>Новый запрос</span>
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="flex items-center justify-between border-b border-border/70 pb-4">
                  <div>
                    <h3 className="font-serif text-2xl font-normal text-foreground">
                      Запрос на диагностику или сессию
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Заполнение занимает 1–2 минуты. Все поля передаются конфиденциально.
                    </p>
                  </div>
                  <Lock className="hidden size-4 text-brass/80 sm:block" />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label
                      htmlFor="inquiry-direction"
                      className="text-xs font-medium tracking-[0.06em] text-foreground/85 uppercase"
                    >
                      Направление
                    </Label>
                    <Select
                      value={direction}
                      onValueChange={(value) => {
                        if (value) {
                          onDirectionChange(value as InquiryDirectionValue);
                          setFieldErrors((prev) => ({
                            ...prev,
                            direction: undefined,
                          }));
                        }
                      }}
                    >
                      <SelectTrigger
                        id="inquiry-direction"
                        className="h-11 w-full min-w-0 rounded-sm border-input bg-[#0C0E12] px-3 text-sm text-foreground"
                      >
                        <SelectValue>
                          {getDirectionLabel(direction)}
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent className="border-border bg-[#14171D] text-foreground">
                        {DIRECTION_OPTIONS.map((opt) => (
                          <SelectItem key={opt.value} value={opt.value}>
                            {opt.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {fieldErrors.direction && (
                      <p className="text-xs text-destructive">
                        {fieldErrors.direction}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="inquiry-format"
                      className="text-xs font-medium tracking-[0.06em] text-foreground/85 uppercase"
                    >
                      Формат
                    </Label>
                    <Select
                      value={format}
                      onValueChange={(value) => {
                        if (value) {
                          onFormatChange(value as InquiryFormatValue);
                          setFieldErrors((prev) => ({
                            ...prev,
                            format: undefined,
                          }));
                        }
                      }}
                    >
                      <SelectTrigger
                        id="inquiry-format"
                        className="h-11 w-full min-w-0 rounded-sm border-input bg-[#0C0E12] px-3 text-sm text-foreground"
                      >
                        <SelectValue>{getFormatLabel(format)}</SelectValue>
                      </SelectTrigger>
                      <SelectContent className="border-border bg-[#14171D] text-foreground">
                        {FORMAT_OPTIONS.map((opt) => (
                          <SelectItem key={opt.value} value={opt.value}>
                            {opt.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {fieldErrors.format && (
                      <p className="text-xs text-destructive">
                        {fieldErrors.format}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label
                      htmlFor="inquiry-name"
                      className="text-xs font-medium tracking-[0.06em] text-foreground/85 uppercase"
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
                      className="h-11 rounded-sm border-input bg-[#0C0E12] px-3.5 text-sm placeholder:text-muted-foreground/60"
                    />
                    {fieldErrors.name && (
                      <p className="text-xs text-destructive">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="inquiry-contact"
                      className="text-xs font-medium tracking-[0.06em] text-foreground/85 uppercase"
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
                      className="h-11 rounded-sm border-input bg-[#0C0E12] px-3.5 text-sm placeholder:text-muted-foreground/60"
                    />
                    {fieldErrors.contact && (
                      <p className="text-xs text-destructive">
                        {fieldErrors.contact}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="inquiry-message"
                    className="text-xs font-medium tracking-[0.06em] text-foreground/85 uppercase"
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
                    className="min-h-28 resize-y rounded-sm border-input bg-[#0C0E12] px-3.5 py-3 text-sm leading-relaxed placeholder:text-muted-foreground/60"
                  />
                  {fieldErrors.message && (
                    <p className="text-xs text-destructive">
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
                  <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-muted-foreground">
                    <Checkbox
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
                      className="mt-0.5 border-input data-checked:border-brass data-checked:bg-brass data-checked:text-[#0B0C0E]"
                    />
                    <span>
                      Подтверждаю отправку запроса лично Андрею Акаши для
                      первичной связи в закрытом, конфиденциальном контуре.
                    </span>
                  </label>
                  {fieldErrors.consent && (
                    <p className="text-xs text-destructive">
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
                    className="inline-flex h-11 items-center rounded-full bg-[#E4F56B] px-6 font-sans text-[12px] font-medium tracking-[0.08em] text-[#141414] uppercase transition-colors duration-500 hover:bg-[#f3ff9a] disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="mr-2 size-4 animate-spin" />
                        <span>Отправляем запрос…</span>
                      </>
                    ) : (
                      <span>Написать лично</span>
                    )}
                  </button>
                  <p className="mt-4 max-w-sm text-xs leading-relaxed text-muted-foreground">
                    Запрос читается лично и остаётся в закрытом контуре.
                  </p>
                </div>
              </form>
            )}
          </div>

          <aside
            className={
              embedded
                ? "flex min-w-0 flex-col gap-4 rounded-[28px] border border-white/10 bg-black/45 p-5 text-[#f4f4f2] backdrop-blur-xl"
                : "flex min-w-0 flex-col justify-between gap-6 rounded-2xl border border-white/12 bg-[#151515] p-6 text-[#f4f4f2] sm:p-10 lg:col-span-5"
            }
          >
            <div>
              <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[#E4F56B] uppercase">
                <span className="size-1.5 rounded-full bg-[#E4F56B]" />
                Прямая связь
              </p>
              <h3 className="mt-3 font-serif text-3xl font-medium text-[#f4f4f2]">
                Контакты Андрея Акаши
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#9b9b9b]">
                Если удобнее начать с короткого личного сообщения или звонка —
                выберите прямой канал.
              </p>

              <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
                <a
                  href={SITE_META.contacts.telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between py-4 transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex size-9 items-center justify-center border border-brass/35 bg-brass/10 text-brass">
                      <Send className="size-4" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.16em] text-[#9b9b9b] uppercase">
                        Telegram (основной канал)
                      </p>
                      <p className="mt-0.5 text-base font-medium text-[#f4f4f2] group-hover:text-[#E4F56B]">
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
                    <span className="flex size-9 items-center justify-center border border-white/15 text-[#E4F56B]">
                      <Phone className="size-4" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.16em] text-[#9b9b9b] uppercase">
                        Беларусь
                      </p>
                      <p className="mt-0.5 font-mono text-sm text-[#f4f4f2] group-hover:text-[#E4F56B]">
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
                    <span className="flex size-9 items-center justify-center border border-white/15 text-[#E4F56B]">
                      <Phone className="size-4" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.16em] text-[#9b9b9b] uppercase">
                        Россия
                      </p>
                      <p className="mt-0.5 font-mono text-sm text-[#f4f4f2] group-hover:text-[#E4F56B]">
                        {SITE_META.contacts.phoneRuDisplay}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-brass" />
                </a>
              </div>
            </div>

            <div className="border-t border-white/10 pt-5 text-xs leading-relaxed text-[#9b9b9b]">
              <p className="font-mono text-[10px] tracking-[0.16em] text-[#E4F56B] uppercase">
                Ритм ответа
              </p>
              <p className="mt-2">
                Отвечаю лично, без спешки и скриптов — как правило, в течение дня.
                Если задача срочная и касается антикризисных переговоров, отметьте
                это в первой строке.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
