import localFont from "next/font/local";
import "./globals.css";

const vazir = localFont({
  src: "./fonts/Vazirmatn-Variable.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-fa",
  fallback: ["Tahoma", "sans-serif"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata = {
  metadataBase: new URL(siteUrl || "http://localhost:3000"),
  title: { default: "کافه بیکری انار | چهارباغ بالا، اصفهان", template: "%s | کافه بیکری انار" },
  description:
    "کافه بیکری انار در چهارباغ بالای اصفهان؛ منو را ببین، سفارشت را بچین و بیا.",
  ...(siteUrl ? { alternates: { canonical: "/" } } : {}),
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "کافه بیکری انار",
    title: "کافه بیکری انار | چهارباغ بالا، اصفهان",
    description: "قهوه، شیرینی و مکث‌های کوچک وسط روز، در چهارباغ بالای اصفهان.",
    images: [{ url: "/images/hero.webp", width: 1536, height: 1024, alt: "تصویرسازی هنری از میز کافه با کروسان، کیک انار و لاته" }],
  },
};

export const viewport = { themeColor: "#3a1018" };

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl" className={vazir.variable}>
      <body>{children}</body>
    </html>
  );
}
