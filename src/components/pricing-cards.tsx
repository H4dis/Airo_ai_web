import { useState } from "react";
import { Check, Building2 } from "lucide-react";

import { ActionLink } from "@/components/site/ui";
import { plans } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function PricingCards({ compact = false }: { compact?: boolean }) {
  const [annual, setAnnual] = useState(false);

  return (
    <div>
      {!compact ? (
        <div className="mb-8 flex flex-col items-center gap-3">
          <div className="inline-flex rounded-full border border-border bg-card p-1" aria-label="دورهٔ اشتراک">
            <button type="button" onClick={() => setAnnual(false)} aria-pressed={!annual} className={cn("min-h-10 rounded-full px-5 text-sm transition-colors", !annual ? "bg-primary text-primary-foreground" : "text-muted-foreground")}>ماهانه</button>
            <button type="button" onClick={() => setAnnual(true)} aria-pressed={annual} className={cn("min-h-10 rounded-full px-5 text-sm transition-colors", annual ? "bg-primary text-primary-foreground" : "text-muted-foreground")}>سالانه <span className="text-xs">دو ماه هدیه</span></button>
          </div>
          <p className="text-xs text-muted-foreground">مبالغ و سهمیه‌ها برای پیش‌نمایش‌اند و پیش از فروش نهایی می‌شوند.</p>
        </div>
      ) : null}
      <div className="grid gap-5 md:grid-cols-3">
        {plans.map((plan) => (
          <article key={plan.id} className={cn("relative flex flex-col rounded-[28px] border bg-card p-6", plan.featured ? "border-primary shadow-[0_18px_50px_-28px_color-mix(in_oklab,var(--primary)_55%,transparent)]" : "border-border")}>
            {plan.featured ? <span className="absolute -top-3 start-6 rounded-full bg-highlight px-3 py-1 text-xs font-bold text-highlight-foreground">پیشنهاد محبوب</span> : null}
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-extrabold">{plan.name}</h3>
              {plan.id === "enterprise" ? <Building2 className="size-5 text-primary" aria-hidden="true" /> : null}
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{plan.caption}</p>
            <div className="mt-7 min-h-16">
              {plan.id === "enterprise" ? (
                <p className="text-2xl font-black">تماس و استعلام</p>
              ) : (
                <p><span className="text-3xl font-black">{annual ? plan.annualPrice : plan.monthlyPrice}</span> <span className="text-sm text-muted-foreground">تومان / {annual ? "سال" : "ماه"}</span></p>
              )}
            </div>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">{plan.description}</p>
            <ul className="my-6 space-y-3 text-sm">
              {plan.features.map((feature) => <li key={feature} className="flex items-start gap-2"><Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" /><span>{feature}</span></li>)}
            </ul>
            <ActionLink to={plan.id === "enterprise" ? "/contact" : "/login"} variant={plan.featured ? "primary" : "secondary"} className="mt-auto w-full">
              {plan.id === "enterprise" ? "تماس با فروش سازمانی" : "انتخاب پلن"}
            </ActionLink>
          </article>
        ))}
      </div>
    </div>
  );
}
