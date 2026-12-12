import { useMemo, useState } from "react";
import { ArrowLeft, BookOpenText, Home, MessageCircle, Search } from "lucide-react";

import { SiteLayout } from "@/components/site/chrome";
import { ActionLink } from "@/components/site/ui";
import { helpDestinations } from "@/lib/site-data";

export function NotFoundPage() {
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const normalized = query.trim();
    if (!normalized) return helpDestinations.slice(0, 3);
    return helpDestinations.filter((item) => `${item.title} ${item.description} ${item.keywords}`.includes(normalized));
  }, [query]);

  return (
    <SiteLayout>
      <div className="mx-auto max-w-6xl px-5 py-10 sm:py-16">
        <section className="grid items-center gap-8 overflow-hidden rounded-[32px] border border-border bg-card p-7 sm:p-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="text-sm font-bold text-primary">کد ۴۰۴</p>
            <h1 className="mt-4 text-balance-fa text-3xl font-black leading-[1.65] sm:text-4xl">این صفحه در کهکشان آیرو AI پیدا نشد</h1>
            <p className="mt-4 max-w-xl leading-8 text-muted-foreground">آدرس ممکن است تغییر کرده باشد. از جستجو استفاده کنید یا از یکی از مسیرهای اصلی ادامه بدهید؛ گفتگوی شما از اینجا دور نیست.</p>
            <ActionLink to="/chat" withArrow className="mt-7">شروع چت با آیرو</ActionLink>
          </div>
          <div className="surface-dots relative min-h-52 rounded-[28px] bg-secondary" aria-hidden="true">
            <div className="absolute left-[18%] top-[20%] size-24 rounded-full border-[12px] border-primary/25" />
            <div className="absolute bottom-[16%] right-[18%] grid size-24 place-items-center rounded-[32px] bg-primary text-primary-foreground shadow-xl"><Search className="size-10" /></div>
            <span className="absolute right-[16%] top-[15%] text-3xl text-primary">✦</span>
          </div>
        </section>

        <section className="mt-6 rounded-[28px] border border-border bg-card p-5 sm:p-7">
          <label htmlFor="help-search" className="text-sm font-bold">جستجو در راهنماها</label>
          <div className="mt-3 flex items-center gap-3 rounded-2xl border border-input bg-background px-4 focus-within:border-primary">
            <Search className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
            <input id="help-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="مثلاً ترجمه، تعرفه یا شروع چت" className="min-h-13 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
          </div>
          <div className="mt-4 flex flex-wrap gap-2" aria-live="polite">
            {results.length > 0 ? results.map((item) => (
              <ActionLink key={item.path} to={item.path} variant="secondary" className="min-h-9 px-4 text-xs">{item.title}</ActionLink>
            )) : <p className="py-3 text-sm text-muted-foreground">موردی پیدا نشد. عبارت دیگری را امتحان کنید یا با پشتیبانی در تماس باشید.</p>}
          </div>
        </section>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          <section className="rounded-[28px] bg-primary p-6 text-primary-foreground">
            <MessageCircle className="size-7" aria-hidden="true" />
            <h2 className="mt-5 text-xl font-extrabold">مسیر گفتگو باز است</h2>
            <p className="mt-3 text-sm leading-7 opacity-85">سؤال یا متن خود را مستقیم در محیط سادهٔ چت بنویسید.</p>
            <ActionLink to="/chat" variant="secondary" className="mt-6 w-full border-transparent">ادامهٔ گفتگو</ActionLink>
          </section>
          <section className="rounded-[28px] border border-border bg-card p-6">
            <Home className="size-7 text-primary" aria-hidden="true" />
            <h2 className="mt-5 text-xl font-extrabold">مسیرهای اصلی</h2>
            <div className="mt-4 grid gap-2">
              <ActionLink to="/" variant="secondary">صفحهٔ اصلی<ArrowLeft className="size-4" /></ActionLink>
              <ActionLink to="/pricing" variant="secondary">تعرفه‌ها<ArrowLeft className="size-4" /></ActionLink>
            </div>
          </section>
          <section className="rounded-[28px] border border-border bg-card p-6">
            <BookOpenText className="size-7 text-primary" aria-hidden="true" />
            <h2 className="mt-5 text-xl font-extrabold">مقالات و راهنماهای مفید</h2>
            <div className="mt-4 flex flex-col gap-3 text-sm">
              <ActionLink to="/guide" variant="ghost" className="justify-start px-0">راهنمای شروع کار</ActionLink>
              <ActionLink to="/features/writing-translation" variant="ghost" className="justify-start px-0">ترجمهٔ بهتر با زمینه</ActionLink>
              <ActionLink to="/blog" variant="ghost" className="justify-start px-0">مطالب آیندهٔ وبلاگ</ActionLink>
            </div>
          </section>
        </div>
      </div>
    </SiteLayout>
  );
}
