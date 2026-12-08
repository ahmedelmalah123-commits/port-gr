import type { Metadata } from "next";
import "@fontsource-variable/space-grotesk/wght.css";
import "@fontsource-variable/inter/wght.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-400.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-500.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-600.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-700.css";
import "../globals.css";

export const metadata: Metadata = {
  title: {
    default: "أحمد الملاح — أعمال إبداعية",
    template: "%s — أحمد الملاح",
  },
  description: "مختارات من الهويات البصرية وتصميمات السوشيال ميديا والحملات لأحمد الملاح.",
  icons: { icon: "/assets/brand/mala7-icon-red.png" },
  alternates: { languages: { en: "/", ar: "/ar" } },
  openGraph: {
    type: "website",
    locale: "ar_EG",
    title: "أحمد الملاح — أعمال إبداعية",
    description: "هويات بصرية ومحتوى للسوشيال ميديا ومختارات من الأعمال.",
  },
};

export default function ArabicRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body className="locale-ar">{children}</body>
    </html>
  );
}
