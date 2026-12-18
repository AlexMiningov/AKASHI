export const DIRECTION_OPTIONS = [
  { value: "business", label: "Бизнес и проекты — архитектура и стратегия" },
  { value: "space", label: "Пространство и земля — концепция и материализация" },
  { value: "personal", label: "Личность и наставничество — точка опоры и переход" },
  { value: "partnership", label: "Партнёрство и со-творчество" },
  { value: "undecided", label: "Пока не определился — нужна диагностика" },
] as const;

export const FORMAT_OPTIONS = [
  { value: "shake", label: "Встряска — 100 USDT, разовая сессия" },
  { value: "energy-checkup", label: "Энерго check-up — 50 USDT, по фото в полный рост" },
  { value: "diagnostic", label: "Точечная диагностика (1,5–2 часа)" },
  { value: "architecture", label: "Архитектурная сессия (2–4 встречи)" },
  { value: "mentorship", label: "Стратегическое менторство (4 и более раз в месяц)" },
  { value: "partnership", label: "Партнёрство и со-творчество" },
] as const;

export type InquiryDirectionValue = (typeof DIRECTION_OPTIONS)[number]["value"];
export type InquiryFormatValue = (typeof FORMAT_OPTIONS)[number]["value"];

export interface InquiryPayload {
  name: string;
  contact: string;
  direction: InquiryDirectionValue;
  format: InquiryFormatValue;
  message: string;
  consent: boolean;
  companyWebsite?: string;
}

export interface InquiryFieldErrors {
  name?: string;
  contact?: string;
  direction?: string;
  format?: string;
  message?: string;
  consent?: string;
}

const VALID_DIRECTIONS = new Set<string>(DIRECTION_OPTIONS.map((o) => o.value));
const VALID_FORMATS = new Set<string>(FORMAT_OPTIONS.map((o) => o.value));

export function getDirectionLabel(value: string): string {
  return (
    DIRECTION_OPTIONS.find((o) => o.value === value)?.label ??
    "Не указано"
  );
}

export function getFormatLabel(value: string): string {
  return (
    FORMAT_OPTIONS.find((o) => o.value === value)?.label ??
    "Точечная диагностика (1,5–2 часа)"
  );
}

export function normalizeText(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.replace(/\r\n/g, "\n").trim();
}

export function validateInquiry(input: unknown): {
  valid: boolean;
  errors: InquiryFieldErrors;
  data?: InquiryPayload;
} {
  if (!input || typeof input !== "object") {
    return {
      valid: false,
      errors: { name: "Заполните форму перед отправкой." },
    };
  }

  const raw = input as Record<string, unknown>;
  const name = normalizeText(raw.name);
  const contact = normalizeText(raw.contact);
  const direction = normalizeText(raw.direction);
  const format = normalizeText(raw.format);
  const message = normalizeText(raw.message);
  const consent = raw.consent === true;
  const companyWebsite = normalizeText(raw.companyWebsite);

  const errors: InquiryFieldErrors = {};

  if (name.length < 2) {
    errors.name = "Укажите, как к вам обращаться (от 2 символов).";
  } else if (name.length > 100) {
    errors.name = "Имя не должно превышать 100 символов.";
  }

  if (contact.length < 3) {
    errors.contact = "Укажите Telegram, телефон или email для связи.";
  } else if (contact.length > 140) {
    errors.contact = "Контакт не должен превышать 140 символов.";
  }

  if (!VALID_DIRECTIONS.has(direction)) {
    errors.direction = "Выберите направление запроса.";
  }

  if (!VALID_FORMATS.has(format)) {
    errors.format = "Выберите формат взаимодействия.";
  }

  if (message.length > 2000) {
    errors.message = "Описание задачи не должно превышать 2000 символов.";
  }

  if (!consent) {
    errors.consent =
      "Подтвердите согласие на передачу запроса в закрытом контуре.";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    data: {
      name,
      contact,
      direction: direction as InquiryDirectionValue,
      format: format as InquiryFormatValue,
      message,
      consent: true,
      companyWebsite,
    },
  };
}

export function formatInquiryBriefText(
  data: Pick<InquiryPayload, "name" | "contact" | "direction" | "format" | "message">,
  referenceId: string
): string {
  const lines = [
    `Запрос на сайте Андрея Акаши (${referenceId})`,
    `Имя: ${data.name}`,
    `Контакт: ${data.contact}`,
    `Направление: ${getDirectionLabel(data.direction)}`,
    `Формат: ${getFormatLabel(data.format)}`,
  ];

  if (data.message) {
    lines.push("", "О задаче:", data.message);
  }

  return lines.join("\n");
}
