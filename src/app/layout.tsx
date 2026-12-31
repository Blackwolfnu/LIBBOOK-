import type { Metadata, Viewport } from "next";
import { Fraunces, Noto_Sans, Noto_Sans_Telugu, Outfit } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { LocaleProvider } from "@/components/i18n/LocaleProvider";
import { BRAND_NAME, BRAND_TAGLINE } from "@/lib/brand";
import { getI18n } from "@/lib/i18n/get-i18n";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const telugu = Noto_Sans_Telugu({
  subsets: ["telugu"],
  weight: ["400", "600", "700"],
  variable: "--font-telugu",
  display: "swap",
});

const hindi = Noto_Sans({
  subsets: ["devanagari"],
  weight: ["400", "600", "700"],
  variable: "--font-hindi",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { dict } = await getI18n();
  return {
    title: `${BRAND_NAME} | ${BRAND_TAGLINE}`,
    description: dict.hero.text,
    applicationName: BRAND_NAME,
    openGraph: {
      title: BRAND_NAME,
      description: dict.hero.text,
      siteName: BRAND_NAME,
      type: "website",
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B1F33",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { locale, dict } = await getI18n();

  return (
    <html
      lang={locale}
      className={`${outfit.variable} ${fraunces.variable} ${telugu.variable} ${hindi.variable}`}
    >
      <body>
        <LocaleProvider locale={locale} dict={dict}>
          <Header />
          <main>{children}</main>
          <Footer />
        </LocaleProvider>
      </body>
    </html>
  );
}
