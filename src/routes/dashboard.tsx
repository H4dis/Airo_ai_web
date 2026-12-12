import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, Bell, BookOpenText, CreditCard, Download, LifeBuoy, LogOut, MessageCircle, Settings2 } from "lucide-react";

import { Logo } from "@/components/site/chrome";
import { ActionLink, Button, buttonClass, DemoNotice } from "@/components/site/ui";
import { OrganizationDashboard } from "@/components/organization-dashboard";
import { createPageHead } from "@/lib/seo";

export const Route = createFileRoute("/dashboard")({
  head: () => createPageHead({
    title: "پنل کاربری و اشتراک | آیرو AI",
    description: "مدیریت اشتراک شخصی و فضای کاری سازمانی، اعضای تیم، سهمیه و صورتحساب آیرو AI.",
    path: "/dashboard",
    noindex: true,
  }),
  component: DashboardPage,
});

const invoices = [
  { id: "AI-1042", date: "۲۸ بهمن ۱۴۰۵", plan: "پلن تجاری — ماهانه", amount: "۴۹۰٬۰۰۰ تومان" },
  { id: "AI-0981", date: "۲۸ دی ۱۴۰۵", plan: "پلن تجاری — ماهانه", amount: "۴۹۰٬۰۰۰ تومان" },
  { id: "AI-0914", date: "۲۸ آذر ۱۴۰۵", plan: "پلن شخصی — ماهانه", amount: "۱۴۹٬۰۰۰ تومان" },
];

function DashboardPage() {
  const [account, setAccount] = useState("personal");
  const [autoRenew, setAutoRenew] = useState(true);
  const [emailNotice, setEmailNotice] = useState(false);
  const [notice, setNotice] = useState("");

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 lg:px-8">
          <div className="flex items-center gap-5"><Logo /><div className="hidden border-r border-border pr-5 sm:block"><h1 className="font-bold">پنل کاربری</h1><p className="mt-1 text-xs text-muted-foreground">{account === "personal" ? "پلن تجاری نمونه — اعتبار تا ۲۸ اسفند" : "فضای کاری سازمانی — پیش‌نمایش"}</p></div></div>
          <div className="flex items-center gap-2"><span className="rounded-full bg-secondary px-3 py-2 text-xs font-semibold text-secondary-foreground">{account === "personal" ? "۶۵٪ باقی‌مانده" : "حساب سازمانی نمونه"}</span><ActionLink to="/login" variant="ghost" className="min-h-10 px-3 text-xs"><LogOut className="size-4" />خروج</ActionLink></div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-8 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3"><div><p className="text-sm text-muted-foreground">سلام، کاربر نمونه</p><h2 className="mt-1 text-2xl font-black">وضعیت حساب شما</h2></div><ActionLink to="/chat"><MessageCircle className="size-4" />چت جدید با آیرو</ActionLink></div>
        <div className="mb-6"><DemoNotice>تمام اعداد، فاکتورها و وضعیت اشتراک در این صفحه دادهٔ نمایشی‌اند و هنوز به حساب واقعی متصل نیستند.</DemoNotice></div>
        <div className="mb-8 flex gap-2 border-b border-border pb-4" role="group" aria-label="نوع حساب">
          <Button variant={account === "personal" ? "primary" : "ghost"} aria-pressed={account === "personal"} onClick={() => setAccount("personal")}>حساب شخصی</Button>
          <Button variant={account === "organization" ? "primary" : "ghost"} aria-pressed={account === "organization"} onClick={() => setAccount("organization")}>حساب سازمانی</Button>
        </div>
        <div hidden={account !== "organization"}><OrganizationDashboard /></div>

        <div hidden={account !== "personal"}>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <section className="rounded-[28px] border border-border bg-card p-6 lg:col-span-2">
            <div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-sm text-muted-foreground">مصرف روزانه</p><h2 className="mt-2 text-2xl font-black">۶۵٪ سهمیهٔ ماهانه باقی‌مانده</h2></div><ActionLink to="/pricing" variant="secondary">تمدید یا ارتقا</ActionLink></div>
            <div className="mt-8" role="img" aria-label="نمودار نمایشی مصرف ده روز اخیر">
              <svg viewBox="0 0 800 180" className="h-44 w-full" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 160H800M0 100H800M0 40H800" stroke="var(--border)" strokeWidth="1" />
                <path d="M0 150L80 126L160 138L240 95L320 112L400 70L480 89L560 52L640 75L720 38L800 58L800 180L0 180Z" fill="color-mix(in oklab, var(--primary) 10%, transparent)" />
                <path d="M0 150L80 126L160 138L240 95L320 112L400 70L480 89L560 52L640 75L720 38L800 58" fill="none" stroke="var(--primary)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div className="flex justify-between text-[11px] text-muted-foreground"><span>۱۰ روز پیش</span><span>امروز</span></div>
            </div>
            <div className="mt-6 h-3 overflow-hidden rounded-full bg-secondary"><div className="h-full w-[35%] rounded-full bg-primary" /></div>
            <div className="mt-2 flex justify-between text-xs text-muted-foreground"><span>۳۵٪ مصرف شده</span><span>سهمیهٔ نمایشی</span></div>
          </section>

          <div className="flex flex-col gap-5">
            <section className="rounded-[28px] border border-border bg-secondary p-6"><p className="text-xs font-semibold text-secondary-foreground">ابزار</p><h2 className="mt-2 text-xl font-extrabold">چت جدید با آیرو</h2><ActionLink to="/chat" className="mt-5 w-full">شروع گفتگو<ArrowLeft className="size-4" /></ActionLink></section>
            <section className="rounded-[28px] border border-border bg-card p-6"><h2 className="font-bold">تاریخچهٔ اخیر</h2><div className="mt-4 flex flex-col gap-3 text-sm"><ActionLink to="/chat" variant="ghost" className="justify-start px-0">ویرایش متن معرفی محصول</ActionLink><ActionLink to="/chat" variant="ghost" className="justify-start px-0">ترجمهٔ یک متن انگلیسی</ActionLink><ActionLink to="/chat" variant="ghost" className="justify-start px-0">بررسی خطای یک تابع</ActionLink></div></section>
            <section className="rounded-[28px] border border-border bg-card p-6"><h2 className="font-bold">میانبر پرامپت‌ها</h2><div className="mt-4 flex flex-wrap gap-2"><ActionLink to="/chat" variant="secondary" className="min-h-9 px-3 text-xs">ویرایش متن</ActionLink><ActionLink to="/chat" variant="secondary" className="min-h-9 px-3 text-xs">ترجمه</ActionLink><ActionLink to="/chat" variant="secondary" className="min-h-9 px-3 text-xs">بررسی کد</ActionLink></div></section>
          </div>

          <section className="min-w-0 overflow-hidden rounded-[28px] border border-border bg-card p-6 lg:col-span-2">
            <div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-sm text-muted-foreground">فاکتورها</p><h2 className="mt-2 text-xl font-extrabold">تمدید خودکار ۲۸ اسفند</h2></div><CreditCard className="size-6 text-primary" /></div>
            <div className="mt-5 overflow-x-auto">
              <table className="hidden w-full min-w-[600px] text-sm lg:table"><thead><tr className="border-b border-border text-muted-foreground"><th className="p-3 text-start font-medium">شماره</th><th className="p-3 text-start font-medium">تاریخ</th><th className="p-3 text-start font-medium">شرح</th><th className="p-3 text-start font-medium">مبلغ</th><th className="p-3"><span className="sr-only">دریافت</span></th></tr></thead><tbody>{invoices.map((invoice) => <tr key={invoice.id} className="border-b border-border last:border-0"><td className="p-3" dir="ltr">{invoice.id}</td><td className="p-3">{invoice.date}</td><td className="p-3">{invoice.plan}</td><td className="p-3">{invoice.amount}</td><td className="p-3"><button onClick={() => setNotice(`فاکتور ${invoice.id} نمونه است؛ فایل واقعی پس از اتصال پرداخت صادر می‌شود.`)} className={buttonClass("ghost", "size-9 min-h-9 px-0")} aria-label={`دریافت فاکتور ${invoice.id}`}><Download className="size-4" /></button></td></tr>)}</tbody></table>
              <div className="space-y-3 lg:hidden">{invoices.map((invoice) => <article key={invoice.id} className="rounded-2xl bg-secondary/60 p-4"><div className="flex items-center justify-between gap-3"><span className="text-xs text-muted-foreground" dir="ltr">{invoice.id}</span><button onClick={() => setNotice(`فاکتور ${invoice.id} نمونه است؛ فایل واقعی پس از اتصال پرداخت صادر می‌شود.`)} className={buttonClass("ghost", "size-9 min-h-9 px-0")} aria-label={`دریافت فاکتور ${invoice.id}`}><Download className="size-4" /></button></div><p className="mt-2 text-sm font-semibold">{invoice.plan}</p><div className="mt-2 flex flex-wrap justify-between gap-2 text-xs text-muted-foreground"><span>{invoice.date}</span><span>{invoice.amount}</span></div></article>)}</div>
            </div>
            {notice ? <p className="mt-4 rounded-xl bg-secondary p-3 text-xs leading-6" role="status">{notice}</p> : null}
          </section>

          <section className="rounded-[28px] border border-border bg-card p-6">
            <Settings2 className="size-6 text-primary" />
            <h2 className="mt-4 text-xl font-extrabold">تنظیمات و پشتیبانی</h2>
            <div className="mt-5 space-y-4">
              <label className="flex cursor-pointer items-center justify-between gap-3 text-sm"><span className="flex items-center gap-2"><CreditCard className="size-4 text-muted-foreground" />تمدید خودکار نمایشی</span><input type="checkbox" checked={autoRenew} onChange={(event) => setAutoRenew(event.target.checked)} className="size-5 accent-primary" /></label>
              <label className="flex cursor-pointer items-center justify-between gap-3 text-sm"><span className="flex items-center gap-2"><Bell className="size-4 text-muted-foreground" />اطلاع‌رسانی ایمیلی</span><input type="checkbox" checked={emailNotice} onChange={(event) => setEmailNotice(event.target.checked)} className="size-5 accent-primary" /></label>
              <ActionLink to="/guide" variant="secondary" className="w-full"><BookOpenText className="size-4" />راهنمای استفاده</ActionLink>
              <ActionLink to="/contact" variant="secondary" className="w-full"><LifeBuoy className="size-4" />تماس با پشتیبانی</ActionLink>
            </div>
          </section>
        </div>
        </div>
      </main>
    </div>
  );
}
