"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { NAV_LINKS, SITE_META } from "@/lib/content";

interface SiteHeaderProps {
  onBookDiagnostic: () => void;
}

export function SiteHeader({ onBookDiagnostic }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMobileBook = () => {
    setMobileOpen(false);
    onBookDiagnostic();
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-[background-color,border-color] duration-700 ${
        scrolled
          ? "border-[#c6a67b]/30 bg-[#0B0C0E]/94"
          : "border-transparent bg-[#0B0C0E]/72"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="group inline-flex items-center gap-3 text-foreground transition-colors hover:text-brass"
        >
          <span className="inline-block size-1.5 rounded-full bg-brass transition-transform duration-300 group-hover:scale-125" />
          <span className="font-serif text-xl font-medium tracking-[0.14em] uppercase">
            {SITE_META.brandName}
          </span>
        </a>

        <nav
          aria-label="Основная навигация"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] tracking-[0.04em] text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button
            type="button"
            onClick={onBookDiagnostic}
            className="h-9 rounded-sm bg-brass px-4 text-xs font-medium tracking-[0.08em] text-[#0B0C0E] uppercase hover:bg-brass-soft"
          >
            Назначить диагностику
          </Button>
        </div>

        <div className="lg:hidden">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Открыть меню навигации"
                  className="text-foreground hover:bg-white/5"
                />
              }
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[86vw] max-w-xs border-l border-border bg-[#0F1115] p-6 text-foreground"
            >
              <SheetHeader className="p-0 pb-6 text-left">
                <SheetTitle className="font-serif text-xl tracking-[0.12em] uppercase text-foreground">
                  {SITE_META.brandName}
                </SheetTitle>
                <SheetDescription className="text-xs leading-relaxed text-muted-foreground">
                  Архитектор систем и пространств • Стратег • Проводник смыслов
                </SheetDescription>
              </SheetHeader>

              <nav className="flex flex-col divide-y divide-border/70 border-y border-border/70">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-3.5 text-sm text-foreground/90 transition-colors hover:text-brass"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="size-3.5 text-muted-foreground" />
                  </a>
                ))}
              </nav>

              <div className="mt-6 flex flex-col gap-3">
                <Button
                  type="button"
                  onClick={handleMobileBook}
                  className="h-10 w-full rounded-sm bg-brass text-xs font-medium tracking-[0.08em] text-[#0B0C0E] uppercase hover:bg-brass-soft"
                >
                  Назначить диагностику
                </Button>

                <div className="mt-3 space-y-2.5 border-t border-border/70 pt-4 text-xs text-muted-foreground">
                  <a
                    href={SITE_META.contacts.telegramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 text-foreground/90 hover:text-brass"
                  >
                    <Send className="size-3.5 text-brass" />
                    <span>Telegram: {SITE_META.contacts.telegramHandle}</span>
                  </a>
                  <a
                    href={SITE_META.contacts.phoneByHref}
                    className="flex items-center gap-2.5 hover:text-foreground"
                  >
                    <Phone className="size-3.5 text-brass/80" />
                    <span>BY: {SITE_META.contacts.phoneByDisplay}</span>
                  </a>
                  <a
                    href={SITE_META.contacts.phoneRuHref}
                    className="flex items-center gap-2.5 hover:text-foreground"
                  >
                    <Phone className="size-3.5 text-brass/80" />
                    <span>RU: {SITE_META.contacts.phoneRuDisplay}</span>
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
