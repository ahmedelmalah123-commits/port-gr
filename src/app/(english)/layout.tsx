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
    default: "Ahmed Al-Malah — Creative Portfolio",
    template: "%s — Ahmed Al-Malah",
  },
  description:
    "Selected brand identity, social media, campaign, and graphic design work by Ahmed Al-Malah.",
  icons: { icon: "/assets/brand/mala7-icon-red.png" },
  alternates: { languages: { en: "/", ar: "/ar" } },
  openGraph: {
    type: "website",
    title: "Ahmed Al-Malah — Creative Portfolio",
    description: "Brand identities, social creative, and selected visual work.",
  },
};

export default function EnglishRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="locale-en">{children}</body>
    </html>
  );
}
