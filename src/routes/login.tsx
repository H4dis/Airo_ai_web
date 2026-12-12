import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Mail } from "lucide-react";

import { SiteLayout } from "@/components/site/chrome";
import { ActionLink, buttonClass } from "@/components/site/ui";
import { createPageHead } from "@/lib/seo";

export const Route = createFileRoute("/login")({
  head: () => createPageHead({
    title: "ورود با ایمیل | آیرو AI",
    description: "ورود به حساب آیرو AI با ایمیل.",
    path: "/login",
    noindex: true,
  }),
  component: LoginPage,
});

function LoginPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function submit(event: FormEvent) {
    event.preventDefault();
    if (email.trim()) setSubmitted(true);
  }

  return (
    <SiteLayout>
      <div className="mx-auto grid min-h-[70vh] max-w-6xl items-center gap-10 px-5 py-12 lg:grid-cols-2">
        <div className="mx-auto w-full max-w-md">
          <ActionLink to="/" variant="ghost" className="mb-6 px-0"><ArrowRight className="size-4" />بازگشت به صفحهٔ اصلی</ActionLink>
          <div className="rounded-[28px] border border-border bg-card p-6 sm:p-8" data-integration-slot="email-auth">
            <span className="grid size-12 place-items-center rounded-2xl bg-secondary text-primary"><Mail className="size-6" /></span>
            <h1 className="mt-5 text-2xl font-black">ورود با ایمیل</h1>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">برای ادامهٔ گفتگو، مشاهدهٔ تاریخچه و مدیریت اشتراک وارد حساب خود شوید.</p>
            {submitted ? (
              <div className="mt-6 rounded-2xl bg-secondary p-5" role="status">
                <h2 className="font-bold text-secondary-foreground">رابط ورود آماده است</h2>
                <p className="mt-2 text-sm leading-7 text-secondary-foreground">ارسال لینک ورود در نسخهٔ نمایشی انجام نشد. پس از اتصال سرویس ایمیل و احراز هویت، این مرحله کامل می‌شود.</p>
                <button onClick={() => setSubmitted(false)} className={buttonClass("secondary", "mt-4 w-full")}>ویرایش ایمیل</button>
              </div>
            ) : (
              <form onSubmit={submit} className="mt-6">
                <label htmlFor="login-email" className="text-sm font-semibold">ایمیل</label>
                <input id="login-email" type="email" required autoComplete="email" dir="ltr" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="name@example.com" className="mt-2 min-h-12 w-full rounded-2xl border border-input bg-background px-4 text-left text-sm outline-none focus:border-primary" />
                <button type="submit" className={buttonClass("primary", "mt-4 w-full")}>ادامه با ایمیل</button>
                <p className="mt-3 text-xs leading-6 text-muted-foreground">در این نسخه ایمیلی ارسال نمی‌شود و اطلاعات شما ذخیره نمی‌گردد.</p>
              </form>
            )}
            <p className="mt-6 text-center text-xs leading-6 text-muted-foreground">با ورود، <ActionLink to="/terms" variant="ghost" className="inline min-h-0 p-0 text-primary">شرایط استفاده</ActionLink> و <ActionLink to="/privacy" variant="ghost" className="inline min-h-0 p-0 text-primary">حریم خصوصی</ActionLink> را می‌پذیرید.</p>
            <ActionLink to="/dashboard" variant="ghost" withArrow className="mt-4 w-full text-primary">مشاهدهٔ پنل نمونهٔ شخصی و سازمانی</ActionLink>
          </div>
        </div>
        <div className="surface-dots hidden min-h-[420px] place-items-center rounded-[32px] bg-secondary lg:grid">
          <div className="max-w-sm rounded-[28px] bg-card p-8 text-center shadow-xl">
            <p className="text-sm font-semibold text-primary">همه‌چیز در یک حساب</p>
            <h2 className="mt-4 text-2xl font-black leading-relaxed">گفتگوها و اشتراک شما، همیشه در دسترس</h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">بدون پیامک و شمارهٔ مجازی؛ فقط با ایمیل خودتان.</p>
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}
