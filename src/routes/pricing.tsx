import { createFileRoute } from "@tanstack/react-router";
import { CreditCard, ShieldCheck } from "lucide-react";

import { PricingCards } from "@/components/pricing-cards";
import { SiteLayout } from "@/components/site/chrome";
import { FaqList, PageIntro } from "@/components/site/ui";
import { createPageHead } from "@/lib/seo";
import { billingFaqs } from "@/lib/site-data";

export const Route = createFileRoute("/pricing")({
  head: () => createPageHead({
    title: "تعرفه‌های آیرو AI | پلن شخصی، تجاری و سازمانی",
    description: "پلن‌های ماهانه و سالانهٔ آیرو AI را مقایسه کنید؛ برای استفادهٔ شخصی، کار حرفه‌ای یا استعلام سازمانی.",
    path: "/pricing",
  }),
  component: PricingPage,
});

const comparisonRows = [
  { label: "سهمیهٔ پیام", values: ["پیشنهادی روزانه", "پیشنهادی بیشتر", "توافقی"] },
  { label: "حالت‌های کاربردی", values: ["همهٔ حالت‌ها", "همه + تحلیل پیشرفته", "توافقی"] },
  { label: "پشتیبانی", values: ["استاندارد", "اولویت‌دار", "اختصاصی"] },
  { label: "فاکتور سازمانی", values: ["—", "—", "پس از توافق"] },
];

function PricingPage() {
  return (
    <SiteLayout>
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <PageIntro eyebrow="تعرفه‌ها" title="تعرفه‌های منصفانه برای دسترسی به هوش مصنوعی" description="بدون جدول طولانی مدل‌ها و گزینه‌های مبهم. نیاز خود را انتخاب کنید و پیش از خرید، جزئیات پلن را ببینید." />
        <PricingCards />

        <section className="mt-16">
          <h2 className="mb-6 text-2xl font-extrabold">مقایسهٔ امکانات</h2>
          <div className="overflow-x-auto rounded-[28px] border border-border bg-card">
            <table className="w-full min-w-[680px] border-collapse text-sm">
              <thead><tr className="border-b border-border bg-secondary/55 text-start"><th className="p-5 text-start font-bold">امکانات</th><th className="p-5 text-start font-bold">شخصی</th><th className="p-5 text-start font-bold text-primary">تجاری</th><th className="p-5 text-start font-bold">سازمانی</th></tr></thead>
              <tbody>{comparisonRows.map((row) => <tr key={row.label} className="border-b border-border last:border-0"><th className="p-5 text-start font-medium">{row.label}</th>{row.values.map((value, index) => <td key={`${row.label}-${index}`} className="p-5 text-muted-foreground">{value}</td>)}</tr>)}</tbody>
            </table>
          </div>
        </section>

        <div className="mt-16 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <section><h2 className="mb-6 text-2xl font-extrabold">سؤال‌های متداول مالی</h2><FaqList items={billingFaqs} /></section>
          <aside className="h-fit rounded-[28px] border border-border bg-secondary p-7">
            <CreditCard className="size-8 text-primary" aria-hidden="true" />
            <h2 className="mt-5 text-2xl font-extrabold">پرداخت امن و تومانی</h2>
            <p className="mt-3 text-sm leading-7 text-secondary-foreground">درگاه بانکی و صدور رسید پس از تکمیل اتصال پرداخت فعال می‌شوند. در این نسخه هیچ مبلغی دریافت نمی‌شود.</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="grid min-h-20 place-items-center rounded-2xl border border-dashed border-input bg-card/60 text-xs text-muted-foreground" data-integration-slot="shetab">جای درگاه شتاب</div>
              <div className="grid min-h-20 place-items-center rounded-2xl border border-dashed border-input bg-card/60 text-xs text-muted-foreground" data-integration-slot="enamad-pricing"><ShieldCheck className="mb-1 size-5" />جای اینماد</div>
            </div>
          </aside>
        </div>
      </div>
    </SiteLayout>
  );
}
