import { createFileRoute } from "@tanstack/react-router";

import { NotFoundPage } from "@/components/not-found-page";
import { createPageHead } from "@/lib/seo";

export const Route = createFileRoute("/404")({
  head: () => createPageHead({
    title: "صفحه پیدا نشد | آیرو AI",
    description: "صفحهٔ موردنظر پیدا نشد. در راهنماهای آیرو جستجو کنید یا به چت و صفحهٔ اصلی برگردید.",
    path: "/404",
    noindex: true,
  }),
  component: NotFoundPage,
});
