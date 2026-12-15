import type { Metadata } from "next";
import { JetBrains_Mono, Manrope, Sofia_Sans_Extra_Condensed } from "next/font/google";
import "./globals.css";

// Deadwater sets display type in Humane. That file has no Cyrillic, so Russian
// headlines use Sofia Sans Extra Condensed: the same tall, narrow grotesque.
const display = Sofia_Sans_Extra_Condensed({
  variable: "--font-display",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["500", "600"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Андрей Акаши — Архитектор систем и пространств • Стратег • Проводник смыслов",
  description:
    "Помогаю увидеть суть, убрать лишнее и превратить смелую идею в устойчивую реальность. Стратегия и архитектура проектов, концепции пространств на земле, личное наставничество и калибровка.",
  openGraph: {
    title: "Андрей Акаши — Архитектор систем и пространств",
    description:
      "Внешний навигатор для собственников бизнеса, создателей пространств на земле и лидеров в периоде перемен.",
    locale: "ru_RU",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      className={`dark ${display.variable} ${manrope.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-brass/30">
        {children}
      </body>
    </html>
  );
}
