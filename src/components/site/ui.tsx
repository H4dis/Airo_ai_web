import type { ComponentProps, ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "liquid";

export function buttonClass(variant: ButtonVariant = "primary", className?: string) {
  return cn(
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors disabled:pointer-events-none disabled:opacity-50",
    variant === "primary" && "bg-primary text-primary-foreground hover:bg-primary/90",
    variant === "secondary" && "border border-border bg-card text-foreground hover:bg-secondary",
    variant === "ghost" && "text-foreground hover:bg-secondary",
    variant === "liquid" && "liquid-button text-primary-foreground",
    className,
  );
}

export function Button({ variant = "primary", className, type = "button", ...props }: ComponentProps<"button"> & { variant?: ButtonVariant }) {
  return <button type={type} className={buttonClass(variant, className)} {...props} />;
}

export function ActionLink({
  to,
  hash,
  children,
  variant = "primary",
  className,
  withArrow = false,
}: {
  to: string;
  hash?: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  withArrow?: boolean;
}) {
  return (
    <Link to={to} {...(hash === undefined ? {} : { hash })} className={buttonClass(variant, className)}>
      {children}
      {withArrow ? <ArrowLeft className="size-4" aria-hidden="true" /> : null}
    </Link>
  );
}

export function SectionHeading({ eyebrow, title, description, align = "center" }: { eyebrow?: string; title: string; description?: string; align?: "center" | "start" }) {
  return (
    <div className={cn("max-w-2xl", align === "center" ? "mx-auto text-center" : "text-start")}>
      {eyebrow ? <p className="mb-3 text-sm font-semibold text-primary">{eyebrow}</p> : null}
      <h2 className="text-balance-fa text-2xl font-extrabold leading-relaxed sm:text-3xl">{title}</h2>
      {description ? <p className="mt-3 leading-8 text-muted-foreground">{description}</p> : null}
    </div>
  );
}

export function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <section className="mx-auto max-w-3xl px-5 pb-10 pt-14 text-center sm:pb-14 sm:pt-20">
      <p className="mb-4 text-sm font-semibold text-primary">{eyebrow}</p>
      <h1 className="text-balance-fa text-3xl font-black leading-[1.65] sm:text-4xl">{title}</h1>
      <p className="mt-5 leading-8 text-muted-foreground">{description}</p>
    </section>
  );
}

export function FaqList({ items }: { items: readonly { question: string; answer: string }[] }) {
  return (
    <div className="divide-y divide-border overflow-hidden rounded-3xl border border-border bg-card px-5 sm:px-7">
      {items.map((item, index) => (
        <details key={item.question} className="group py-1" open={index === 0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold leading-7 marker:hidden">
            {item.question}
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-secondary text-secondary-foreground transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="max-w-3xl pb-6 text-sm leading-8 text-muted-foreground">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

export function DemoNotice({ children }: { children: ReactNode }) {
  return <p className="rounded-2xl bg-secondary px-4 py-3 text-xs leading-6 text-secondary-foreground">{children}</p>;
}
