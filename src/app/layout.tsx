import type { Metadata } from "next";
import { Manrope, Onest } from "next/font/google";
import { SITE_META, SITE_URL } from "@/lib/content";
import "./globals.css";

const display = Onest({
  variable: "--font-display",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const title = "Андрей Акаши — Архитектор систем и пространств • Стратег • Проводник смыслов";
const description =
  "Помогаю увидеть суть, убрать лишнее и превратить смелую идею в устойчивую реальность. Стратегия и архитектура проектов, концепции пространств на земле, личное наставничество и калибровка.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Андрей Акаши — Архитектор систем и пространств",
    description:
      "Внешний навигатор для собственников бизнеса, создателей пространств на земле и лидеров в периоде перемен.",
    locale: "ru_RU",
    type: "website",
    url: "/",
    siteName: "Андрей Акаши",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Андрей Акаши",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Андрей Акаши — Архитектор систем и пространств",
    description:
      "Внешний навигатор для собственников бизнеса, создателей пространств на земле и лидеров в периоде перемен.",
    images: ["/og.jpg"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_META.brandName,
  jobTitle: SITE_META.roles.join(" · "),
  description: SITE_META.tagline,
  url: SITE_URL,
  image: `${SITE_URL}/og.jpg`,
  sameAs: [SITE_META.contacts.telegramUrl],
  telephone: [SITE_META.contacts.phoneByDisplay, SITE_META.contacts.phoneRuDisplay],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      className={`dark ${display.variable} ${manrope.variable} h-full`}
    >
      <body className="min-h-full flex flex-col overflow-x-clip bg-background text-foreground selection:bg-brass/30">
        <div className="film-grain" aria-hidden="true" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
