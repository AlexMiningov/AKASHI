import { SectionMark } from "@/components/section-mark";
import { Starfield } from "@/components/starfield";
import { NAV_LINKS, SITE_META, telegramWithText } from "@/lib/content";

const CONTACT_LINES = [
  {
    label: "Telegram",
    value: SITE_META.contacts.telegramHandle,
    href: telegramWithText(),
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
    <footer className="relative overflow-hidden bg-[#111111]">
      <Starfield />
      <div className="relative mx-auto max-w-6xl px-5 pt-16 sm:px-8">
        <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-3">
          <div>
            <SectionMark>{SITE_META.shortMark}</SectionMark>
            <p className="mt-4 text-sm leading-[1.7] text-[#9b9b9b]">
              Запрос читается лично и остаётся в закрытом контуре.
            </p>
            <a
              href={telegramWithText()}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex text-[13px] font-medium text-[#D7BC8A] underline decoration-[#D7BC8A]/40 underline-offset-4"
            >
              Написать лично
            </a>
            <a
              href="/privacy"
              className="mt-3 block text-[13px] text-[#9b9b9b] underline decoration-white/20 underline-offset-4 hover:text-[#D7BC8A]"
            >
              Политика конфиденциальности
            </a>
          </div>
          <nav aria-label="Разделы">
            <ul className="space-y-2">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-sm text-[#cfcfcf] hover:text-[#D7BC8A]">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="space-y-2">
            {CONTACT_LINES.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="flex items-baseline justify-between gap-4 text-sm"
                >
                  <span className="text-[#9b9b9b]">{item.label}</span>
                  <span className="text-[#f4f4f2] hover:text-[#D7BC8A]">{item.value}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="pt-6 text-xs text-[#9b9b9b]">{SITE_META.roles.join(" · ")}</p>
        <p className="mt-6 font-serif text-[16vw] leading-[0.84] font-medium tracking-[-0.045em] text-[#f4f4f2]">
          Андрей
          <span className="block text-[#D7BC8A]">Акаши</span>
        </p>
      </div>
    </footer>
  );
}
