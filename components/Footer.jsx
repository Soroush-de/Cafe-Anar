import Link from "next/link";
import Mark from "./Mark";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <Link className="wordmark" href="/" aria-label="انار، صفحه‌ی اصلی">
          <Mark />
          <span>انار<small>کافه بیکری</small></span>
        </Link>
        <nav className="footer-links" aria-label="پیوندهای پایانی">
          <Link href="/#order">سفارش</Link>
          <Link href="/about">قصه‌ی انار</Link>
          <Link href="/#visit">مسیر و تماس</Link>
          <a href={site.instagram.url} target="_blank" rel="noreferrer">اینستاگرام</a>
        </nav>
      </div>
      <p className="footer-note">
        تصاویر این وب‌سایت تصویرسازی هنری از حال‌وهوای انار هستند و عکس مستند از محل نیستند.
        برای دیدن عکس‌ها و خبرهای واقعی کافه، صفحه‌ی اینستاگرام را ببینید.
      </p>
    </footer>
  );
}
