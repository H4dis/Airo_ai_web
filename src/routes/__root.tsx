import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { NotFoundPage } from "@/components/not-found-page";
import { ActionLink } from "@/components/site/ui";

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-5">
      <div className="max-w-md text-center">
        <p className="text-sm font-semibold text-primary">آیرو AI</p>
        <h1 className="mt-4 text-2xl font-extrabold">این صفحه درست بارگذاری نشد</h1>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">یک خطای موقت رخ داده است. دوباره تلاش کنید یا به صفحهٔ اصلی برگردید.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button onClick={() => { router.invalidate(); reset(); }} className="min-h-11 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground">تلاش دوباره</button>
          <ActionLink to="/" variant="secondary">صفحهٔ اصلی</ActionLink>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "آیرو AI | دستیار هوش مصنوعی فارسی" },
      { name: "description", content: "آیرو AI؛ دستیار فارسی برای نگارش، ترجمه، یادگیری و کدنویسی با محیطی ساده." },
      { name: "author", content: "Airo AI" },
      { property: "og:title", content: "آیرو AI | دستیار هوش مصنوعی فارسی" },
      { property: "og:description", content: "دستیار فارسی برای نگارش، ترجمه، یادگیری و کدنویسی." },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "آیرو AI" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700;800;900&display=swap" },
    ],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: "آیرو AI", alternateName: "Airo AI" }),
    }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundPage,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return <QueryClientProvider client={queryClient}><Outlet /></QueryClientProvider>;
}
