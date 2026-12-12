import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, BookOpenText } from "lucide-react";

import { SiteLayout } from "@/components/site/chrome";
import { ActionLink, PageIntro } from "@/components/site/ui";
import { createPageHead } from "@/lib/seo";
import { blogTopics } from "@/lib/site-data";

export const Route = createFileRoute("/blog")({
  head: () => createPageHead({
    title: "وبلاگ آیرو AI | راهنمای نگارش، ترجمه و کار با هوش مصنوعی",
    description: "مرکز مقالات و آموزش‌های کاربردی آیرو AI برای نگارش بهتر، ترجمهٔ دقیق‌تر و استفادهٔ آگاهانه از هوش مصنوعی.",
    path: "/blog",
  }),
  component: BlogPage,
});

function BlogPage() {
  return (
    <SiteLayout>
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <PageIntro eyebrow="وبلاگ آیرو" title="یادگیری کوتاه، برای کار واقعی" description="این بخش به‌تدریج با راهنماهای اختصاصی فارسی تکمیل می‌شود. موضوع‌های نخست آماده‌سازی شده‌اند و پس از انتشار، مقالهٔ کامل همین‌جا در دسترس خواهد بود." />
        <div className="grid gap-5 md:grid-cols-3">
          {blogTopics.map((topic, index) => (
            <article key={topic.title} className="flex flex-col rounded-[28px] border border-border bg-card p-6">
              <div className="surface-dots grid h-32 place-items-center rounded-2xl bg-secondary"><BookOpenText className="size-9 text-primary" /></div>
              <div className="mt-5 flex items-center justify-between text-xs"><span className="font-semibold text-primary">{topic.category}</span><span className="rounded-full bg-muted px-2.5 py-1 text-muted-foreground">در دست انتشار {index + 1}</span></div>
              <h2 className="mt-4 text-xl font-extrabold leading-9">{topic.title}</h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{topic.description}</p>
            </article>
          ))}
        </div>
        <section className="mt-12 flex flex-col items-start justify-between gap-5 rounded-[28px] bg-secondary p-7 sm:p-10 md:flex-row md:items-center">
          <div><h2 className="text-2xl font-extrabold">فعلاً با راهنمای شروع آغاز کنید</h2><p className="mt-3 text-sm leading-7 text-secondary-foreground">مراحل ساخت اولین گفتگو و نوشتن درخواست بهتر آمادهٔ خواندن است.</p></div>
          <ActionLink to="/guide">راهنمای شروع<ArrowLeft className="size-4" /></ActionLink>
        </section>
      </div>
    </SiteLayout>
  );
}
