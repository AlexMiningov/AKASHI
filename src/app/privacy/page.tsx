import type { Metadata } from "next";
import { CONFIDENTIALITY_PILLARS, SITE_META } from "@/lib/content";

export const metadata: Metadata = {
  title: "Политика конфиденциальности — Андрей Акаши",
  description:
    "Как я читаю запрос с сайта: закрытый контур, личный диалог и соглашение о неразглашении по запросу.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
      <a
        href="/"
        className="text-sm text-[#D7BC8A] underline decoration-[#D7BC8A]/40 underline-offset-4"
      >
        На главную
      </a>
      <h1 className="mt-6 font-serif text-4xl leading-tight font-medium tracking-[-0.03em] sm:text-5xl">
        Политика конфиденциальности
      </h1>
      <p className="mt-4 text-base leading-relaxed text-muted-foreground">
        Запрос читается лично и остаётся в закрытом контуре.
      </p>

      <ul className="mt-10 space-y-6">
        {CONFIDENTIALITY_PILLARS.map((pillar) => (
          <li key={pillar.index}>
            <h2 className="font-serif text-2xl font-medium tracking-[-0.02em]">
              {pillar.title}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">
              {pillar.description}
            </p>
          </li>
        ))}
      </ul>

      <h2 className="mt-10 font-serif text-2xl font-medium tracking-[-0.02em]">
        Что уходит в запрос
      </h2>
      <p className="mt-2 text-base leading-relaxed text-muted-foreground">
        Заполнение занимает 1–2 минуты. Все поля передаются конфиденциально:
        имя, Telegram, телефон или email, направление, формат и краткое описание
        задачи. Подтверждение на форме — согласие на отправку запроса лично{" "}
        {SITE_META.brandName} для первичной связи в закрытом, конфиденциальном
        контуре.
      </p>
      <p className="mt-4 text-base leading-relaxed text-muted-foreground">
        Запрос проверен и сформирован на сайте. Для мгновенной передачи в личный
        диалог готовый текст можно отправить в {SITE_META.contacts.telegramHandle}.
      </p>
    </main>
  );
}
