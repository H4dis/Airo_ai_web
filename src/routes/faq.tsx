import { createFileRoute } from "@tanstack/react-router";

import { SiteLayout } from "@/components/site/chrome";
import { ActionLink, FaqList, PageIntro } from "@/components/site/ui";
import { createPageHead } from "@/lib/seo";
import { billingFaqs, generalFaqs } from "@/lib/site-data";

export const Route = createFileRoute("/faq")({
  head: () => createPageHead({
    title: "پرسش‌های متداول آیرو AI | حساب، اشتراک و استفاده",
    description: "پاسخ پرسش‌های رایج دربارهٔ پیام مهمان، ورود با ایمیل، تعرفه‌ها و نحوهٔ استفاده از آیرو AI.",
    path: "/faq",
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <SiteLayout>
      <div className="mx-auto max-w-4xl px-5 lg:px-8">
        <PageIntro eyebrow="پرسش‌های متداول" title="پاسخ کوتاه و روشن" description="دربارهٔ شروع کار، حساب، تعرفه و محدودیت‌های هوش مصنوعی بیشتر بدانید." />
        <FaqList items={[...generalFaqs, ...billingFaqs]} />
        <div className="mt-10 rounded-[28px] bg-secondary p-7 text-center"><h2 className="text-xl font-extrabold">هنوز سؤال شما بی‌پاسخ است؟</h2><p className="mt-3 text-sm leading-7 text-secondary-foreground">موضوع را از صفحهٔ تماس برای ما بنویسید.</p><ActionLink to="/contact" className="mt-5">تماس با پشتیبانی</ActionLink></div>
      </div>
    </SiteLayout>
  );
}
