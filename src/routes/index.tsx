import { createFileRoute } from "@tanstack/react-router";
import { CreditCard, GraduationCap, Mail, ShieldCheck } from "lucide-react";

import { GuestTrial } from "@/components/guest-trial";
import { PricingCards } from "@/components/pricing-cards";
import { ServiceShowcase } from "@/components/service-showcase";
import { SiteLayout } from "@/components/site/chrome";
import { ActionLink, FaqList, SectionHeading } from "@/components/site/ui";
import { createPageHead } from "@/lib/seo";
import { generalFaqs } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => createPageHead({
    title: "آیرو AI | دستیار هوش مصنوعی فارسی برای نگارش و ترجمه",
    description: "با آیرو AI فارسی بنویسید، ترجمه کنید و برای کدنویسی کمک بگیرید. دو پیام مهمان و تعرفه‌های شخصی، تجاری و سازمانی.",
    path: "/",
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <SiteLayout>
      <section className="surface-dots relative overflow-hidden border-b border-border/70">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-secondary-foreground">
              <span className="size-2 rounded-full bg-success" aria-hidden="true" />
              دستیار فارسی، بدون پیچیدگی
            </div>
            <h1 className="text-balance-fa text-4xl font-black leading-[1.5] tracking-tight sm:text-5xl lg:text-[52px]">هوش مصنوعی، برای کاری که امروز باید انجام شود</h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">با آیرو AI بنویسید، ترجمه کنید و راه‌حل بسازید؛ بدون انتخاب‌های گیج‌کننده و با تجربه‌ای که از همان سؤال اول روشن است.</p>
          </div>
          <div id="guest-trial" className="mx-auto mt-10 max-w-3xl scroll-mt-24"><GuestTrial /></div>
          <p className="mt-5 text-center text-xs leading-6 text-muted-foreground">برای دریافت پاسخ واقعی، اتصال سرویس گفتگو در مرحلهٔ بعد فعال می‌شود.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8" aria-label="مزیت‌های آیرو">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { icon: Mail, title: "ورود ساده با ایمیل", text: "بدون نیاز به شمارهٔ موبایل یا شمارهٔ مجازی." },
            { icon: GraduationCap, title: "مناسب کار فارسی‌زبان‌ها", text: "حالت‌های روشن برای نیازهای روزمره و حرفه‌ای." },
            { icon: CreditCard, title: "پرداخت تومانی در نسخهٔ نهایی", text: "اتصال درگاه بانکی در مرحلهٔ بعد انجام می‌شود." },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-4 border-r-2 border-border px-5 py-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-secondary text-primary"><item.icon className="size-5" /></span>
              <div><h2 className="font-bold">{item.title}</h2><p className="mt-2 text-sm leading-7 text-muted-foreground">{item.text}</p></div>
            </div>
          ))}
        </div>
      </section>

      <ServiceShowcase />

      <section className="border-y border-border bg-secondary/55 py-16">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading eyebrow="تعرفه‌های قابل فهم" title="پلنی که به اندازهٔ نیاز شماست" description="برای شروع، کار حرفه‌ای یا استفادهٔ سازمانی؛ جزئیات نهایی قیمت و سهمیه پیش از فروش اعلام می‌شود." />
          <div className="mt-10"><PricingCards compact /></div>
          <div className="mt-8 text-center"><ActionLink to="/pricing" variant="secondary" withArrow>مقایسهٔ کامل تعرفه‌ها</ActionLink></div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div>
          <p className="text-sm font-semibold text-primary">قبل از شروع</p>
          <h2 className="mt-3 text-3xl font-black leading-relaxed">سؤال‌هایی که ممکن است برایتان پیش بیاید</h2>
          <p className="mt-4 leading-8 text-muted-foreground">اگر پاسخ خود را پیدا نکردید، از صفحهٔ تماس برای ما بنویسید.</p>
          <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground"><ShieldCheck className="size-5 text-primary" />بدون وعدهٔ اغراق‌آمیز؛ با توضیح روشن محدودیت‌ها</div>
          <ActionLink to="/contact" variant="secondary" className="mt-6">تماس با پشتیبانی</ActionLink>
        </div>
        <FaqList items={generalFaqs} />
      </section>
    </SiteLayout>
  );
}
