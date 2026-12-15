import { NAV_LINKS, SITE_META } from "@/lib/content";

const CONTACT_LINES = [
  {
    label: "Telegram",
    value: SITE_META.contacts.telegramHandle,
    href: SITE_META.contacts.telegramUrl,
    external: true,
  },
  {
    label: "Беларусь",
    value: SITE_META.contacts.phoneByDisplay,
    href: SITE_META.contacts.phoneByHref,
    external: false,
  },
  {
    label: "Россия",
    value: SITE_META.contacts.phoneRuDisplay,
    href: SITE_META.contacts.phoneRuHref,
    external: false,
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-[#c6a67b]/25 bg-[#090A0C]">
      <div className="draft-grid pointer-events-none absolute inset-0 opacity-35" />

      <div className="relative mx-auto max-w-6xl px-5 pt-16 sm:px-8 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] tracking-[0.22em] text-[#c6a67b]/80 uppercase">
              {SITE_META.shortMark}
            </p>
            <p className="mt-5 max-w-md font-serif text-3xl leading-[1.05] font-normal text-foreground sm:text-4xl">
              {SITE_META.tagline}
            </p>
            <p className="mt-6 max-w-sm text-sm leading-[1.8] font-light text-muted-foreground">
              Запрос читается лично и остаётся в закрытом контуре.
            </p>
            <a
              href="#contact"
              className="mt-8 inline-flex text-[11px] tracking-[0.18em] text-[#c6a67b] uppercase underline decoration-[#c6a67b]/30 underline-offset-4 transition-colors duration-700 hover:text-[#edeae2]"
            >
              Написать лично
            </a>
          </div>

          <nav aria-label="Разделы" className="lg:col-span-3">
            <p className="font-mono text-[11px] tracking-[0.22em] text-[#c6a67b]/80 uppercase">
              Разделы
            </p>
            <ul className="mt-5 border-t border-[#c6a67b]/25">
              {NAV_LINKS.map((item, index) => (
                <li key={item.href} className="border-b border-[#c6a67b]/15">
                  <a
                    href={item.href}
                    className="group flex items-baseline justify-between gap-4 py-3.5 text-sm text-foreground/90 transition-colors duration-700 hover:text-[#c6a67b]"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[11px] tracking-[0.16em] text-[#c6a67b]/70">
                      0{index + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] tracking-[0.22em] text-[#c6a67b]/80 uppercase">
              Прямая связь
            </p>
            <ul className="mt-5 border-t border-[#c6a67b]/25">
              {CONTACT_LINES.map((item) => (
                <li key={item.label} className="border-b border-[#c6a67b]/15">
                  <a
                    href={item.href}
                    {...(item.external
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                    className="group flex items-baseline justify-between gap-4 py-3.5"
                  >
                    <span className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                      {item.label}
                    </span>
                    <span className="text-right text-sm text-foreground transition-colors duration-700 group-hover:text-[#c6a67b]">
                      {item.value}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-[#c6a67b]/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs tracking-[0.08em] text-muted-foreground">
            {SITE_META.roles.join(" · ")}
          </p>
          <a
            href="#top"
            className="text-[11px] tracking-[0.18em] text-[#c6a67b] uppercase transition-colors duration-700 hover:text-[#edeae2]"
          >
            Наверх
          </a>
        </div>
      </div>

      <div className="footer-mark relative mt-12 px-5 pb-4 sm:mt-16 sm:px-8 sm:pb-6">
        <p className="font-serif font-medium text-[#edeae2]">
          Андрей
          <span className="block">Акаши</span>
        </p>
      </div>
    </footer>
  );
}
