"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Mark from "./Mark";
import { useCart } from "./CartProvider";
import { fa } from "@/lib/format";
import { nav } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { count, setOpen: openCart } = useCart();
  const solid = scrolled || open || pathname !== "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // اگر منوی موبایل باز مانده و صفحه به اندازه‌ی دسکتاپ شد، قفل اسکرول نماند.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)");
    const onChange = (e) => e.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`site-header${solid ? " is-solid" : ""}`}>
      <Link className="wordmark" href="/" aria-label="انار، صفحه‌ی اصلی" onClick={() => setOpen(false)}>
        <Mark />
        <span>انار<small>کافه بیکری</small></span>
      </Link>
      <nav id="main-nav" className={`main-nav${open ? " is-open" : ""}`} aria-label="منوی اصلی">
        {nav.map((item) => (
          <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</Link>
        ))}
      </nav>
      <div className="header-actions">
        <button type="button" className="cart-btn" onClick={() => { setOpen(false); openCart(true); }} aria-label={count ? `سفارش تو، ${fa(count)} مورد` : "سفارش تو، خالی"}>
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path d="M5 8h14l-1.2 11a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M9 8V7a3 3 0 0 1 6 0v1" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          {count > 0 && <span className="cart-badge">{fa(count)}</span>}
        </button>
        <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen((v) => !v)}>
          {open ? "بستن" : "منو"}
        </button>
      </div>
    </header>
  );
}
