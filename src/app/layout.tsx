import type { Metadata } from "next";
import { Manrope, Onest } from "next/font/google";
import "./globals.css";

const SITE_URL = "https://systems-navigator.apps.grok.bot";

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
        url: "/images/portrait.webp",
        width: 1280,
        height: 1280,
        alt: "Портрет Андрея Акаши",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Андрей Акаши — Архитектор систем и пространств",
    description:
      "Внешний навигатор для собственников бизнеса, создателей пространств на земле и лидеров в периоде перемен.",
    images: ["/images/portrait.webp"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      className={`dark ${display.variable} ${manrope.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-brass/30">
        {children}
      </body>
    </html>
  );
}
