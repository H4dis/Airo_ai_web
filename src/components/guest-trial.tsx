import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUp, Languages, LockKeyhole, RotateCcw } from "lucide-react";

import { ActionLink, buttonClass } from "@/components/site/ui";
import { canSendGuestMessage, nextGuestMessageCount, remainingGuestMessages } from "@/lib/guest-trial";
import { cn } from "@/lib/utils";

type TrialMessage = { id: number; role: "user" | "assistant"; text: string };

export function GuestTrial({ variant = "general" }: { variant?: "general" | "translation" }) {
  const [messages, setMessages] = useState<TrialMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [usedMessages, setUsedMessages] = useState(0);
  const [waiting, setWaiting] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const nextId = useRef(1);
  const isTranslation = variant === "translation";
  const limitReached = !canSendGuestMessage(usedMessages);

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  function reset() {
    if (timerRef.current) clearTimeout(timerRef.current);
    setMessages([]);
    setUsedMessages(0);
    setDraft("");
    setWaiting(false);
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    const text = draft.trim();
    if (!text || waiting || !canSendGuestMessage(usedMessages)) return;

    const userMessage: TrialMessage = { id: nextId.current++, role: "user", text };
    setMessages((current) => [...current, userMessage]);
    setDraft("");
    setUsedMessages((current) => nextGuestMessageCount(current));
    setWaiting(true);
    timerRef.current = setTimeout(() => {
      const response = isTranslation
        ? "این نمونه برای نمایش محیط ترجمه است. پس از اتصال سرویس هوش مصنوعی، ترجمهٔ متن شما با لحن انتخاب‌شده همین‌جا نمایش داده می‌شود."
        : "پیام شما دریافت شد. این پاسخ برای پیش‌نمایش رابط است؛ اتصال موتور گفتگو در مرحلهٔ بعد انجام می‌شود و پاسخ واقعی همین‌جا خواهد نشست.";
      setMessages((current) => [...current, { id: nextId.current++, role: "assistant", text: response }]);
      setWaiting(false);
    }, 550);
  }

  return (
    <div className="overflow-hidden rounded-[28px] border border-border bg-card shadow-[0_18px_60px_-30px_color-mix(in_oklab,var(--primary)_35%,transparent)]" data-guest-trial>
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <div className="flex items-center gap-2 text-sm font-semibold">
          {isTranslation ? <Languages className="size-4 text-primary" /> : <span className="size-2 rounded-full bg-success" aria-hidden="true" />}
          {isTranslation ? "تست درجای ترجمه" : "۲ پیام رایگان برای شروع"}
        </div>
        <span className="rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground">پیش‌نمایش تعاملی</span>
      </div>

      {messages.length > 0 ? (
        <div className="scrollbar-subtle max-h-72 space-y-4 overflow-y-auto p-5" aria-live="polite">
          {messages.map((message) => (
            <div key={message.id} className={cn("max-w-[92%] rounded-2xl px-4 py-3 text-sm leading-7", message.role === "user" ? "ms-auto bg-primary text-primary-foreground" : "me-auto bg-secondary text-secondary-foreground")}>
              {message.text}
            </div>
          ))}
          {waiting ? <div className="flex w-20 gap-1 rounded-2xl bg-secondary px-4 py-4" aria-label="در حال آماده‌سازی پاسخ"><span className="size-1.5 animate-pulse rounded-full bg-muted-foreground" /><span className="size-1.5 animate-pulse rounded-full bg-muted-foreground [animation-delay:150ms]" /><span className="size-1.5 animate-pulse rounded-full bg-muted-foreground [animation-delay:300ms]" /></div> : null}
        </div>
      ) : null}

      <div className="p-4 sm:p-5">
        {limitReached && !waiting ? (
          <div className="rounded-2xl bg-secondary p-5 text-center" role="status">
            <LockKeyhole className="mx-auto size-6 text-primary" aria-hidden="true" />
            <h2 className="mt-3 font-bold">دو پیام مهمان شما کامل شد</h2>
            <p className="mt-2 text-sm leading-7 text-secondary-foreground">برای ادامه، ورود با ایمیل در نسخهٔ نهایی فعال می‌شود.</p>
            <div className="mt-4 flex flex-col justify-center gap-2 sm:flex-row">
              <ActionLink to="/login">ورود با ایمیل</ActionLink>
              <button type="button" onClick={reset} className={buttonClass("secondary")}><RotateCcw className="size-4" />شروع دوبارهٔ پیش‌نمایش</button>
            </div>
          </div>
        ) : (
          <>
            {isTranslation ? (
              <div className="mb-3 flex gap-2">
                <select className="min-h-10 flex-1 rounded-xl border border-input bg-background px-3 text-xs" aria-label="زبان مبدأ"><option>انگلیسی</option><option>فارسی</option></select>
                <select className="min-h-10 flex-1 rounded-xl border border-input bg-background px-3 text-xs" aria-label="زبان مقصد"><option>فارسی</option><option>انگلیسی</option></select>
              </div>
            ) : null}
            <form onSubmit={submit}>
              <label htmlFor={`trial-${variant}`} className="sr-only">{isTranslation ? "متن برای ترجمه" : "پیام شما به آیرو"}</label>
              <div className="flex items-end gap-2 rounded-2xl border border-input bg-background p-2 focus-within:border-primary">
                {isTranslation ? (
                  <textarea id={`trial-${variant}`} value={draft} onChange={(event) => setDraft(event.target.value)} rows={4} maxLength={700} placeholder="متن انگلیسی یا فارسی را اینجا بنویسید…" className="max-h-36 min-h-24 flex-1 resize-none bg-transparent px-3 py-2 text-sm leading-7 outline-none placeholder:text-muted-foreground" />
                ) : (
                  <textarea id={`trial-${variant}`} value={draft} onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); event.currentTarget.form?.requestSubmit(); } }} rows={1} maxLength={500} placeholder="اولین سؤالتان را از آیرو بپرسید…" className="max-h-28 min-h-11 flex-1 resize-none bg-transparent px-3 py-2.5 text-sm leading-7 outline-none placeholder:text-muted-foreground" />
                )}
                <button type="submit" disabled={!draft.trim() || waiting} className={buttonClass("primary", "size-11 shrink-0 px-0")} aria-label={isTranslation ? "ترجمه کن" : "ارسال پیام"}><ArrowUp className="size-5" /></button>
              </div>
            </form>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
              <span>{remainingGuestMessages(usedMessages)} پیام مهمان باقی مانده</span>
              <span>پاسخ‌ها در این نسخه نمونه‌اند</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
