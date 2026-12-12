import { createFileRoute } from "@tanstack/react-router";
import { Eye, HeartHandshake, MessageCircle, ShieldCheck } from "lucide-react";

import { SiteLayout } from "@/components/site/chrome";
import { ActionLink, PageIntro, SectionHeading } from "@/components/site/ui";
import { createPageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => createPageHead({
    title: "دربارهٔ آیرو AI | دستیار هوش مصنوعی فارسی",
    description: "با هدف آیرو AI آشنا شوید: ساده‌کردن استفاده از هوش مصنوعی برای نگارش، ترجمه، یادگیری و کار روزمرهٔ فارسی‌زبان‌ها.",
    path: "/about",
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout>
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <PageIntro eyebrow="دربارهٔ آیرو AI" title="هوش مصنوعی باید قابل فهم و قابل استفاده باشد" description="آیرو AI محصولی در حال توسعه برای فارسی‌زبان‌هاست؛ با این باور که ابزار خوب، کار را روشن‌تر می‌کند، نه پیچیده‌تر." />
        <section className="grid items-center gap-8 rounded-[32px] border border-border bg-card p-7 sm:p-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div><p className="text-sm font-semibold text-primary">چرا آیرو؟</p><h2 className="mt-3 text-3xl font-black leading-relaxed">از نیاز واقعی شروع می‌کنیم، نه از فهرست مدل‌ها</h2><p className="mt-5 leading-8 text-muted-foreground">بسیاری از کاربران برای نوشتن یک متن، ترجمهٔ یک بخش یا فهمیدن یک خطا به انتخاب‌های فنی پیچیده نیاز ندارند. آیرو کارها را بر اساس حالت استفاده مرتب می‌کند تا مسیر از سؤال تا پاسخ کوتاه و روشن بماند.</p><p className="mt-4 leading-8 text-muted-foreground">نسخهٔ فعلی برای نمایش تجربهٔ محصول ساخته شده است. اتصال گفتگوی واقعی، حساب کاربری و پرداخت مرحله‌به‌مرحله تکمیل می‌شود.</p></div>
          <div className="surface-dots grid min-h-72 place-items-center rounded-[28px] bg-secondary"><span className="grid size-28 place-items-center rounded-[36px] bg-primary text-primary-foreground shadow-xl"><MessageCircle className="size-14" /></span></div>
        </section>
        <section className="py-16"><SectionHeading eyebrow="اصول محصول" title="چیزهایی که در هر تصمیم مهم‌اند" /><div className="mt-10 grid gap-5 md:grid-cols-3">{[
          { icon: Eye, title: "شفافیت", text: "محدودیت‌ها، وضعیت سرویس و هزینه‌ها باید برای کاربر قابل فهم باشند." },
          { icon: HeartHandshake, title: "سادگی", text: "هر قابلیت باید مسیر کاربر را کوتاه کند، نه اینکه فقط گزینه‌ای تازه اضافه کند." },
          { icon: ShieldCheck, title: "احتیاط", text: "اطلاعات شخصی و خروجی هوش مصنوعی هر دو به بررسی و مراقبت آگاهانه نیاز دارند." },
        ].map((item) => <article key={item.title} className="rounded-[28px] border border-border bg-card p-6"><item.icon className="size-7 text-primary" /><h3 className="mt-5 text-xl font-extrabold">{item.title}</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">{item.text}</p></article>)}</div></section>
        <div className="text-center"><ActionLink to="/contact" withArrow>برای گفتگو با ما</ActionLink></div>
      </div>
    </SiteLayout>
  );
}
