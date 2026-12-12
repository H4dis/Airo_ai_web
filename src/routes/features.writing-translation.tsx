import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, BookOpenText, Check, Languages, PenLine, Wand2 } from "lucide-react";

import { GuestTrial } from "@/components/guest-trial";
import { SiteLayout } from "@/components/site/chrome";
import { ActionLink, FaqList, SectionHeading } from "@/components/site/ui";
import { createPageHead } from "@/lib/seo";
import { blogTopics } from "@/lib/site-data";

export const Route = createFileRoute("/features/writing-translation")({
  head: () => createPageHead({
    title: "دستیار نگارش، ترجمه و ویرایش متن | آیرو AI",
    description: "با آیرو AI متن فارسی و انگلیسی بنویسید، ترجمه کنید و لحن آن را ویرایش کنید؛ همراه با حفظ زمینه و اصطلاحات تخصصی.",
    path: "/features/writing-translation",
  }),
  component: WritingTranslationPage,
});

const featureFaqs = [
  { question: "چه نوع متن‌هایی را می‌توانم ترجمه کنم؟", answer: "از متن کوتاه و ایمیل تا مقاله و محتوای تخصصی. برای متن‌های بلند بهتر است بخش‌بخش ارسال کنید و زمینهٔ هر بخش را روشن نگه دارید." },
  { question: "آیا لحن متن قابل تنظیم است؟", answer: "بله؛ در درخواست خود بنویسید متن رسمی، صمیمی، آموزشی یا تبلیغاتی باشد. ویرایش نهایی را نیز پیش از استفاده انجام دهید." },
  { question: "ترجمهٔ تخصصی جای مترجم را می‌گیرد؟", answer: "آیرو ابزار کمکی است و ممکن است در اصطلاحات یا معنا خطا داشته باشد. متون حقوقی، پزشکی و اسناد مهم باید توسط متخصص بررسی شوند." },
];

function WritingTranslationPage() {
  return (
    <SiteLayout>
      <section className="border-b border-border bg-secondary/45">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 lg:grid-cols-2 lg:px-8 lg:py-20">
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold text-primary"><PenLine className="size-4" />ترجمه، نگارش و ویرایش</p>
            <h1 className="mt-5 text-balance-fa text-4xl font-black leading-[1.55] sm:text-5xl">دستیار هوش مصنوعی ترجمه و ویرایش متون تخصصی</h1>
            <p className="mt-5 max-w-xl leading-8 text-muted-foreground">متن خود را وارد کنید، زبان و لحن را مشخص کنید و پیش‌نویس قابل‌ویرایش بگیرید. آیرو برای کمک به کار شماست، نه جایگزین داوری نهایی شما.</p>
            <div className="mt-6 flex flex-wrap gap-2 text-xs text-secondary-foreground">{["فارسی و انگلیسی", "لحن دلخواه", "ویرایش در همان گفتگو"].map((item) => <span key={item} className="flex items-center gap-1 rounded-full bg-card px-3 py-2"><Check className="size-3.5 text-primary" />{item}</span>)}</div>
          </div>
          <GuestTrial variant="translation" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <SectionHeading eyebrow="چه چیزی بهتر می‌شود؟" title="معنا، لحن و ویرایش در یک مسیر" />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            { icon: BookOpenText, label: "دقت تخصصی", title: "واژگان رشتهٔ شما", text: "با دادن زمینه و معادل‌های موردنظر، خروجی را به واژگان رشتهٔ خود نزدیک‌تر کنید." },
            { icon: Languages, label: "لحن طبیعی", title: "نه صرفاً ترجمهٔ واژه‌به‌واژه", text: "هدف، انتقال معنا و لحن است؛ با این حال متن نهایی را همیشه بازخوانی کنید." },
            { icon: Wand2, label: "ویرایش همزمان", title: "ترجمه و ویرایش با هم", text: "در ادامهٔ گفتگو بخش نامناسب را مشخص کنید و نسخهٔ جدید بخواهید." },
          ].map((item) => <article key={item.title} className="rounded-[28px] border border-border bg-card p-6"><item.icon className="size-7 text-primary" /><p className="mt-5 text-xs font-semibold text-primary">{item.label}</p><h2 className="mt-2 text-xl font-extrabold">{item.title}</h2><p className="mt-3 text-sm leading-7 text-muted-foreground">{item.text}</p></article>)}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 lg:px-8">
        <div className="rounded-[28px] border border-border bg-card p-6 sm:p-8">
          <h2 className="text-2xl font-extrabold">راهنمای استفاده</h2>
          <div className="mt-7 grid gap-7 md:grid-cols-3">
            {[
              ["۱", "متن و هدف را بنویسید", "مشخص کنید متن برای وب‌سایت، مقاله یا مکاتبه است."],
              ["۲", "زبان و لحن را انتخاب کنید", "زبان مقصد و لحن رسمی یا صمیمی را روشن کنید."],
              ["۳", "نتیجه را بررسی و ویرایش کنید", "بخش نامناسب را نشان دهید و بازنویسی بخواهید."],
            ].map(([number, title, text]) => <div key={number} className="flex gap-4"><span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary font-bold text-primary-foreground">{number}</span><div><h3 className="font-bold">{title}</h3><p className="mt-2 text-sm leading-7 text-muted-foreground">{text}</p></div></div>)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[28px] bg-primary p-7 text-primary-foreground sm:p-10 md:flex-row md:items-center">
          <div><p className="text-sm opacity-80">شروع کنید</p><h2 className="mt-2 text-2xl font-black sm:text-3xl">اولین متن را در محیط سادهٔ آیرو امتحان کنید</h2></div>
          <div className="flex flex-wrap gap-3"><ActionLink to="/pricing" variant="secondary" className="border-transparent">مشاهدهٔ تعرفه‌ها</ActionLink><ActionLink to="/chat" variant="secondary" className="border-transparent bg-background">ورود به محیط چت<ArrowLeft className="size-4" /></ActionLink></div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 pb-10 lg:grid-cols-2 lg:px-8">
        <div><h2 className="mb-6 text-2xl font-extrabold">سؤال‌های متداول</h2><FaqList items={featureFaqs} /></div>
        <div><h2 className="mb-6 text-2xl font-extrabold">مقالات در دست انتشار</h2><div className="grid gap-4">{blogTopics.map((topic) => <ActionLink key={topic.title} to="/blog" variant="secondary" className="h-auto justify-start rounded-2xl p-4 text-start"><span><span className="block text-xs font-normal text-primary">{topic.category}</span><span className="mt-1 block">{topic.title}</span></span><ArrowLeft className="ms-auto size-4 shrink-0" /></ActionLink>)}</div></div>
      </section>
    </SiteLayout>
  );
}
