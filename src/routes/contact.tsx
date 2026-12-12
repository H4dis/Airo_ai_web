import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Building2, LifeBuoy, Mail } from "lucide-react";

import { SiteLayout } from "@/components/site/chrome";
import { buttonClass, PageIntro } from "@/components/site/ui";
import { createPageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => createPageHead({
    title: "تماس با آیرو AI | پشتیبانی و استعلام سازمانی",
    description: "برای پشتیبانی، پرسش دربارهٔ اشتراک یا استعلام پلن سازمانی آیرو AI با ما در تماس باشید.",
    path: "/contact",
  }),
  component: ContactPage,
});

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <SiteLayout>
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <PageIntro eyebrow="تماس با ما" title="برای پشتیبانی یا استعلام سازمانی بنویسید" description="موضوع و توضیح درخواست را وارد کنید تا در نسخهٔ نهایی برای بخش مناسب ارسال شود. فرم فعلی فقط پیش‌نمایش است و پیامی ارسال نمی‌کند." />
        <div className="grid gap-6 lg:grid-cols-[1fr_1.5fr]">
          <aside className="space-y-5">
            <div className="rounded-[28px] border border-border bg-card p-6"><LifeBuoy className="size-7 text-primary" /><h2 className="mt-4 text-xl font-extrabold">پشتیبانی محصول</h2><p className="mt-3 text-sm leading-7 text-muted-foreground">برای مشکل در گفتگو، اشتراک یا استفاده از ابزارها، موضوع «پشتیبانی» را انتخاب کنید.</p></div>
            <div className="rounded-[28px] bg-secondary p-6"><Building2 className="size-7 text-primary" /><h2 className="mt-4 text-xl font-extrabold">استعلام سازمانی</h2><p className="mt-3 text-sm leading-7 text-secondary-foreground">تعداد کاربران، نوع استفاده و سهمیهٔ موردنظر را در توضیحات بنویسید تا نیاز شما بهتر بررسی شود.</p></div>
          </aside>
          <section className="rounded-[28px] border border-border bg-card p-6 sm:p-8" data-integration-slot="support-email">
            {submitted ? (
              <div className="grid min-h-96 place-items-center text-center" role="status"><div><span className="mx-auto grid size-14 place-items-center rounded-full bg-secondary text-primary"><Mail className="size-6" /></span><h2 className="mt-5 text-2xl font-extrabold">فرم شما بررسی شد</h2><p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted-foreground">در این نسخهٔ نمایشی پیامی ارسال یا ذخیره نشد. اتصال صندوق پشتیبانی در مرحلهٔ بعد انجام می‌شود.</p><button onClick={() => setSubmitted(false)} className={buttonClass("secondary", "mt-6")}>بازگشت به فرم</button></div></div>
            ) : (
              <form onSubmit={submit}>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div><label htmlFor="contact-name" className="text-sm font-semibold">نام</label><input id="contact-name" required maxLength={80} className="mt-2 min-h-12 w-full rounded-2xl border border-input bg-background px-4 text-sm outline-none focus:border-primary" /></div>
                  <div><label htmlFor="contact-email" className="text-sm font-semibold">ایمیل</label><input id="contact-email" required type="email" dir="ltr" autoComplete="email" className="mt-2 min-h-12 w-full rounded-2xl border border-input bg-background px-4 text-left text-sm outline-none focus:border-primary" /></div>
                </div>
                <div className="mt-5"><label htmlFor="contact-topic" className="text-sm font-semibold">موضوع</label><select id="contact-topic" className="mt-2 min-h-12 w-full rounded-2xl border border-input bg-background px-4 text-sm outline-none focus:border-primary"><option>پشتیبانی</option><option>پرسش دربارهٔ اشتراک</option><option>استعلام سازمانی</option></select></div>
                <div className="mt-5"><label htmlFor="contact-message" className="text-sm font-semibold">توضیحات</label><textarea id="contact-message" required minLength={10} maxLength={1500} rows={6} placeholder="درخواست خود را با جزئیات بنویسید…" className="mt-2 w-full resize-none rounded-2xl border border-input bg-background px-4 py-3 text-sm leading-7 outline-none focus:border-primary" /></div>
                <button type="submit" className={buttonClass("primary", "mt-5 w-full")}>بررسی فرم</button>
                <p className="mt-3 text-xs leading-6 text-muted-foreground">با اتصال سرویس پشتیبانی، دکمه به «ارسال پیام» تغییر می‌کند.</p>
              </form>
            )}
          </section>
        </div>
      </div>
    </SiteLayout>
  );
}
