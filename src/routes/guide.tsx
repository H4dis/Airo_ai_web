import { createFileRoute } from "@tanstack/react-router";
import { Code2, Languages, MessageCircle, PenLine } from "lucide-react";

import { SiteLayout } from "@/components/site/chrome";
import { ActionLink, PageIntro, SectionHeading } from "@/components/site/ui";
import { createPageHead } from "@/lib/seo";

export const Route = createFileRoute("/guide")({
  head: () => createPageHead({
    title: "راهنمای شروع کار با آیرو AI",
    description: "آموزش سادهٔ شروع گفتگو، انتخاب حالت نگارش یا تحلیل و نوشتن درخواست بهتر در آیرو AI.",
    path: "/guide",
  }),
  component: GuidePage,
});

function GuidePage() {
  return (
    <SiteLayout>
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <PageIntro eyebrow="راهنمای شروع" title="از اولین سؤال تا نتیجهٔ قابل استفاده" description="برای کار با آیرو لازم نیست زبان فنی بلد باشید. موضوع، هدف و نتیجهٔ موردنظرتان را روشن بنویسید." />
        <section className="grid gap-5 md:grid-cols-3">
          {[
            ["۱", "حالت کار را انتخاب کنید", "برای سؤال روزمره، نگارش و ترجمه یا تحلیل و کدنویسی، حالت مرتبط را بزنید."],
            ["۲", "زمینه و نتیجه را توضیح دهید", "متن، مخاطب، لحن و هر محدودیت مهم را در درخواست خود بیاورید."],
            ["۳", "پاسخ را بررسی و ادامه دهید", "اگر بخشی مناسب نیست، همان بخش را مشخص کنید و اصلاح بخواهید."],
          ].map(([number, title, text]) => <article key={number} className="rounded-[28px] border border-border bg-card p-6"><span className="grid size-10 place-items-center rounded-full bg-primary font-bold text-primary-foreground">{number}</span><h2 className="mt-5 text-xl font-extrabold">{title}</h2><p className="mt-3 text-sm leading-7 text-muted-foreground">{text}</p></article>)}
        </section>

        <section className="py-16">
          <SectionHeading eyebrow="انتخاب ساده" title="هر حالت برای چه کاری مناسب است؟" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              { icon: MessageCircle, title: "سریع و عمومی", text: "پرسش‌های روزمره، خلاصه‌سازی، ایده‌گرفتن و یادگیری موضوع‌های تازه." },
              { icon: Languages, title: "نگارش و ترجمه", text: "ویرایش متن، تغییر لحن، ترجمه و آماده‌سازی پیش‌نویس برای مخاطب مشخص." },
              { icon: Code2, title: "تحلیل و کدنویسی", text: "بررسی مسئله، توضیح کد، پیدا کردن خطا و مقایسهٔ راه‌حل‌های مختلف." },
            ].map((item) => <article key={item.title} className="rounded-[28px] bg-secondary p-6"><item.icon className="size-7 text-primary" /><h3 className="mt-5 text-xl font-extrabold">{item.title}</h3><p className="mt-3 text-sm leading-7 text-secondary-foreground">{item.text}</p></article>)}
          </div>
        </section>

        <section className="mb-8 grid gap-6 rounded-[28px] border border-border bg-card p-7 sm:p-10 lg:grid-cols-2">
          <div><p className="text-sm font-semibold text-primary">نمونهٔ درخواست بهتر</p><h2 className="mt-3 text-2xl font-extrabold">به‌جای «یک متن بنویس» کمی زمینه بدهید</h2><p className="mt-4 text-sm leading-8 text-muted-foreground">هرچه هدف و مخاطب مشخص‌تر باشد، ارزیابی و اصلاح نتیجه برای شما آسان‌تر می‌شود. اطلاعات محرمانه یا رمز عبور را وارد گفتگو نکنید.</p></div>
          <div className="rounded-2xl bg-secondary p-5"><PenLine className="size-5 text-primary" /><p className="mt-3 text-sm leading-8 text-secondary-foreground">«یک متن ۱۰۰ کلمه‌ای برای معرفی یک اپلیکیشن مدیریت هزینه بنویس. مخاطب، کاربران تازه‌کار است؛ لحن صمیمی و بدون وعدهٔ اغراق‌آمیز باشد.»</p></div>
        </section>
        <div className="text-center"><ActionLink to="/chat" withArrow>اولین گفتگو را شروع کنید</ActionLink></div>
      </div>
    </SiteLayout>
  );
}
