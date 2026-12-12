import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, ShieldCheck, X } from "lucide-react";

import { ActionLink, buttonClass } from "@/components/site/ui";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" aria-label="آیرو AI، صفحهٔ اصلی" className={cn("inline-flex items-center gap-2 font-black", className)}>
      <span className="liquid-logo relative grid size-9 place-items-center text-primary-foreground" aria-hidden="true">
        <svg viewBox="0 0 28 28" className="relative z-10 size-6" fill="none">
          <path d="M7 9.5h14M7 14h9M7 18.5h6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M21.5 17.5v6l-3-2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="text-xl tracking-tight">آیرو <span dir="ltr" className="font-extrabold">AI</span></span>
    </Link>
  );
}

const navigation = [
  { to: "/features/writing-translation", label: "کاربردها" },
  { to: "/pricing", label: "تعرفه‌ها" },
  { to: "/guide", label: "راهنما" },
  { to: "/blog", label: "وبلاگ" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex" aria-label="ناوبری اصلی">
          {navigation.map((item) => (
            <Link key={item.to} to={item.to} className="transition-colors hover:text-foreground" activeProps={{ className: "font-semibold text-primary" }}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ActionLink to="/login" variant="secondary" className="hidden min-h-10 px-4 sm:inline-flex">ورود / ثبت‌نام</ActionLink>
          <button type="button" className={buttonClass("ghost", "size-11 min-h-11 px-0 md:hidden")} onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "بستن منو" : "باز کردن منو"}>
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open ? (
        <nav id="mobile-navigation" className="border-t border-border bg-background px-5 py-4 md:hidden" aria-label="ناوبری موبایل">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navigation.map((item) => (
              <Link key={item.to} to={item.to} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-sm hover:bg-secondary">{item.label}</Link>
            ))}
            <ActionLink to="/login" variant="primary" className="mt-2 sm:hidden">ورود / ثبت‌نام</ActionLink>
          </div>
        </nav>
      ) : null}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-[1.2fr_1fr_1fr] lg:px-8">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-7 text-muted-foreground">همراه فارسی‌زبان شما برای نوشتن، ترجمه و حل مسئله؛ ساده، خلوت و قابل فهم.</p>
          <div className="mt-6 flex flex-wrap gap-3" aria-label="جای نمادهای اعتماد آینده">
            <div className="flex min-h-16 items-center gap-2 rounded-2xl border border-dashed border-input px-4 text-xs text-muted-foreground" data-integration-slot="enamad">
              <ShieldCheck className="size-5" aria-hidden="true" />
              جای نماد اینماد
            </div>
            <div className="flex min-h-16 items-center rounded-2xl border border-dashed border-input px-4 text-xs text-muted-foreground" data-integration-slot="payment-gateway">درگاه پرداخت در مرحلهٔ بعد</div>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-bold">دسترسی سریع</h2>
          <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-3 text-sm text-muted-foreground">
            <Link to="/pricing" className="hover:text-foreground">تعرفه‌ها</Link>
            <Link to="/features/writing-translation" className="hover:text-foreground">نگارش و ترجمه</Link>
            <Link to="/guide" className="hover:text-foreground">راهنمای شروع</Link>
            <Link to="/blog" className="hover:text-foreground">وبلاگ</Link>
            <Link to="/about" className="hover:text-foreground">دربارهٔ آیرو</Link>
            <Link to="/contact" className="hover:text-foreground">تماس با ما</Link>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-bold">اعتماد و پشتیبانی</h2>
          <div className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
            <Link to="/faq" className="hover:text-foreground">پرسش‌های متداول</Link>
            <Link to="/terms" className="hover:text-foreground">شرایط استفاده</Link>
            <Link to="/privacy" className="hover:text-foreground">حریم خصوصی</Link>
            <Link to="/contact" className="hover:text-foreground">مرکز پشتیبانی</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-border px-5 py-5 text-center text-xs text-muted-foreground">© ۱۴۰۵ آیرو AI — نسخهٔ پیش‌نمایش محصول</div>
    </footer>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}
