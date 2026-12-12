import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUp, Check, Code2, Download, FileText, Languages, Lightbulb, Mail, Menu, MessageCircle, PenLine, Pencil, Plus, Trash2, UserRound, X } from "lucide-react";

import { Logo } from "@/components/site/chrome";
import { Button, buttonClass } from "@/components/site/ui";
import { HorizontalRail } from "@/components/horizontal-rail";
import { cn } from "@/lib/utils";

type ChatMessage = { id: number; role: "user" | "assistant"; text: string };
type Chat = { id: string; title: string; mode: string; messages: ChatMessage[] };

const modes = [
  { id: "general", label: "عمومی" },
  { id: "writing", label: "محتوا" },
  { id: "analysis", label: "تحلیل" },
];

const initialChats: Chat[] = [
  { id: "writing-sample", title: "ویرایش متن معرفی محصول", mode: "writing", messages: [
    { id: 1, role: "user", text: "این متن معرفی محصول را کوتاه و صمیمی کن: آیرو ابزار نوینی برای ارتباط با هوش مصنوعی است." },
    { id: 2, role: "assistant", text: "آیرو، همراه سادهٔ شما برای گفتگو با هوش مصنوعی؛ سؤالتان را بنویسید و مسیر را قدم‌به‌قدم جلو ببرید.\n\nاین پاسخ صرفاً برای نمایش محیط چت است." },
  ] },
  { id: "translation-sample", title: "ترجمهٔ یک متن انگلیسی", mode: "writing", messages: [] },
  { id: "code-sample", title: "بررسی خطای یک تابع", mode: "analysis", messages: [] },
];

const suggestions = [
  { icon: PenLine, title: "ویرایش و لحن", mode: "writing", prompt: "این متن را با لحنی صمیمی و روان ویرایش کن: " },
  { icon: FileText, title: "خلاصه و نکات", mode: "writing", prompt: "متن زیر را خلاصه کن و نکات مهم و اقدام‌های بعدی را جداگانه بنویس: " },
  { icon: Lightbulb, title: "ایدهٔ محتوا", mode: "writing", prompt: "برای موضوع زیر، پنج ایدهٔ محتوای کاربردی با تیتر پیشنهادی بنویس: " },
  { icon: Mail, title: "ایمیل کاری", mode: "writing", prompt: "یک ایمیل حرفه‌ای و کوتاه با این هدف بنویس؛ مخاطب و هدف: " },
  { icon: Languages, title: "ترجمهٔ طبیعی", mode: "writing", prompt: "متن زیر را به فارسی روان ترجمه کن و اصطلاحات مهم را حفظ کن: " },
  { icon: Code2, title: "بررسی کد", mode: "analysis", prompt: "این کد را بررسی کن و خطای احتمالی را با دلیل توضیح بده: " },
];

export function ChatWorkspace() {
  const [chats, setChats] = useState<Chat[]>(initialChats);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [mode, setMode] = useState("general");
  const [draft, setDraft] = useState("");
  const [waiting, setWaiting] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState("");
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const messageId = useRef(10);
  const messageEnd = useRef<HTMLDivElement>(null);
  const activeChat = chats.find((chat) => chat.id === activeId) ?? null;
  const messages = activeChat?.messages ?? [];

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  useEffect(() => { messageEnd.current?.scrollIntoView({ block: "end" }); }, [messages.length, waiting, activeId]);

  function startNewChat() {
    setActiveId(null);
    setDraft("");
    setMode("general");
    setSidebarOpen(false);
  }

  function removeChat(id: string) {
    setChats((current) => current.filter((chat) => chat.id !== id));
    if (activeId === id) setActiveId(null);
  }

  function saveTitle(id: string) {
    const title = editingTitle.trim();
    if (title) setChats((current) => current.map((chat) => chat.id === id ? { ...chat, title } : chat));
    setEditingId(null);
  }

  function sendMessage(event: FormEvent) {
    event.preventDefault();
    const text = draft.trim();
    if (!text || waiting) return;
    const targetId = activeId ?? `chat-${Date.now()}`;
    const userMessage: ChatMessage = { id: messageId.current++, role: "user", text };
    if (!activeId) {
      const newChat: Chat = { id: targetId, title: text.slice(0, 42), mode, messages: [userMessage] };
      setChats((current) => [newChat, ...current]);
      setActiveId(targetId);
    } else {
      setChats((current) => current.map((chat) => chat.id === targetId ? { ...chat, mode, messages: [...chat.messages, userMessage] } : chat));
    }
    setDraft("");
    setWaiting(true);
    timerRef.current = setTimeout(() => {
      const response: ChatMessage = { id: messageId.current++, role: "assistant", text: "پیام شما در محیط چت ثبت شد. پاسخ این نسخه برای نمایش تجربهٔ کاربری است؛ پس از اتصال موتور گفتگو، پاسخ واقعی آیرو اینجا ظاهر می‌شود." };
      setChats((current) => current.map((chat) => chat.id === targetId ? { ...chat, messages: [...chat.messages, response] } : chat));
      setWaiting(false);
    }, 650);
  }

  function exportChat() {
    if (!activeChat || activeChat.messages.length === 0) return;
    const body = activeChat.messages.map((message) => `${message.role === "user" ? "شما" : "آیرو"}:\n${message.text}`).join("\n\n");
    const url = URL.createObjectURL(new Blob([`${activeChat.title}\n\n${body}`], { type: "text/plain;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "airo-chat.txt";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  const sidebar = (
    <aside className={cn("fixed inset-y-0 right-0 z-50 flex w-[286px] shrink-0 flex-col border-l border-border bg-card p-4 transition-transform md:relative md:translate-x-0", sidebarOpen ? "translate-x-0" : "translate-x-full")} aria-label="گفتگوهای آیرو">
      <div className="flex items-center justify-between px-1"><Logo /><button className={buttonClass("ghost", "size-10 min-h-10 px-0 md:hidden")} onClick={() => setSidebarOpen(false)} aria-label="بستن تاریخچه"><X className="size-5" /></button></div>
      <button onClick={startNewChat} className={buttonClass("primary", "mt-6 w-full")}><Plus className="size-4" />چت جدید</button>
      <div className="scrollbar-subtle mt-5 flex-1 overflow-y-auto border-t border-border py-3">
        <p className="px-2 py-2 text-xs font-semibold text-muted-foreground">اخیر</p>
        {chats.length ? chats.map((chat) => (
          <div key={chat.id} className={cn("group mb-1 flex items-center gap-1 rounded-2xl transition-colors", activeId === chat.id ? "bg-secondary" : "hover:bg-secondary/60")}>
            {editingId === chat.id ? (
              <form className="flex flex-1 gap-1 p-1" onSubmit={(event) => { event.preventDefault(); saveTitle(chat.id); }}>
                <input autoFocus value={editingTitle} onChange={(event) => setEditingTitle(event.target.value)} className="min-w-0 flex-1 rounded-xl border border-input bg-card px-2 py-2 text-xs" aria-label="نام گفتگو" />
                <button type="submit" className={buttonClass("ghost", "size-9 min-h-9 px-0")} aria-label="ذخیرهٔ نام"><Check className="size-4" /></button>
              </form>
            ) : (
              <>
                <button type="button" onClick={() => { setActiveId(chat.id); setMode(chat.mode); setSidebarOpen(false); }} className="min-w-0 flex-1 truncate px-3 py-3 text-start text-sm">{chat.title}</button>
                <div className="flex opacity-100 md:opacity-0 md:group-focus-within:opacity-100 md:group-hover:opacity-100">
                  <button type="button" onClick={() => { setEditingId(chat.id); setEditingTitle(chat.title); }} className={buttonClass("ghost", "size-8 min-h-8 px-0")} aria-label={`تغییر نام ${chat.title}`}><Pencil className="size-3.5" /></button>
                  <button type="button" onClick={() => removeChat(chat.id)} className={buttonClass("ghost", "size-8 min-h-8 px-0 hover:text-destructive")} aria-label={`حذف ${chat.title}`}><Trash2 className="size-3.5" /></button>
                </div>
              </>
            )}
          </div>
        )) : <p className="px-3 py-8 text-center text-xs leading-6 text-muted-foreground">هنوز گفتگویی ندارید.<br />اولین سؤال را بپرسید.</p>}
      </div>
      <Link to="/pricing" className="mt-4 rounded-3xl border border-border bg-secondary p-4 transition-colors hover:bg-accent">
        <div className="flex justify-between text-xs"><span className="font-semibold">اشتراک نمونه</span><span>۱۲ روز</span></div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-card"><div className="h-full w-[40%] rounded-full bg-primary" /></div>
        <p className="mt-2 text-[11px] text-secondary-foreground">۴۰٪ سهمیهٔ نمایشی استفاده شده</p>
      </Link>
      <Link to="/dashboard" className="mt-3 flex items-center gap-3 rounded-2xl px-2 py-2 hover:bg-secondary">
        <span className="grid size-10 place-items-center rounded-full bg-secondary text-primary"><UserRound className="size-5" /></span>
        <span><span className="block text-sm font-semibold">حساب نمایشی</span><span className="text-xs text-muted-foreground">مشاهدهٔ پنل کاربری</span></span>
      </Link>
    </aside>
  );

  return (
    <div className="flex h-dvh overflow-hidden bg-background">
      {sidebarOpen ? <button className="fixed inset-0 z-40 bg-foreground/30 md:hidden" onClick={() => setSidebarOpen(false)} aria-label="بستن منوی تاریخچه" /> : null}
      {sidebar}
      <main className="flex min-w-0 flex-1 flex-col">
        <header className="flex min-h-[72px] items-center justify-between gap-3 border-b border-border bg-card px-4 sm:px-6">
          <div className="flex items-center gap-2">
            <button onClick={() => setSidebarOpen(true)} className={buttonClass("ghost", "size-11 min-h-11 px-0 md:hidden")} aria-label="باز کردن تاریخچه"><Menu className="size-5" /></button>
            <div className="flex max-w-[calc(100vw-140px)] overflow-x-auto rounded-full border border-border bg-background p-1 sm:max-w-none">
              {modes.map((item) => <button key={item.id} type="button" onClick={() => setMode(item.id)} aria-pressed={mode === item.id} className={cn("min-h-9 shrink-0 rounded-full px-2 text-[10px] transition-colors sm:px-4 sm:text-xs", mode === item.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}>{item.label}</button>)}
            </div>
          </div>
          <button type="button" onClick={exportChat} disabled={!messages.length} className={buttonClass("secondary", "size-11 min-h-11 shrink-0 px-0 sm:w-auto sm:px-4")} aria-label="دریافت متن گفتگو"><Download className="size-4" /><span className="hidden sm:inline">دریافت متن</span></button>
        </header>

        <div className="scrollbar-subtle flex-1 overflow-y-auto">
          <div className={cn("mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-10", messages.length === 0 && "flex min-h-full flex-col justify-center")}>
            <div className={cn("text-center", messages.length > 0 && "sr-only")}>
              <span className="mx-auto grid size-16 place-items-center rounded-full bg-secondary text-primary"><MessageCircle className="size-8" /></span>
              <p className="mt-5 text-sm font-semibold text-primary">آیرو AI</p>
              <h1 className="mt-3 text-2xl font-extrabold leading-relaxed sm:text-3xl">امروز روی چه چیزی کار می‌کنیم؟</h1>
            </div>

            {messages.length > 0 ? (
              <div className="space-y-5" aria-live="polite">
                {messages.map((message) => (
                  <article key={message.id} className={cn("flex gap-3", message.role === "user" ? "justify-start" : "justify-end")}>
                    {message.role === "user" ? <span className="mt-1 grid size-8 shrink-0 place-items-center rounded-full bg-secondary text-primary"><UserRound className="size-4" /></span> : null}
                    <div className={cn("max-w-[85%] whitespace-pre-line rounded-3xl px-5 py-4 text-sm leading-8 sm:max-w-[75%]", message.role === "user" ? "rounded-tr-md bg-primary text-primary-foreground" : "rounded-tl-md border border-border bg-card")}>{message.text}</div>
                  </article>
                ))}
                {waiting ? <div className="flex justify-end"><div className="flex gap-1 rounded-3xl border border-border bg-card px-5 py-5" aria-label="آیرو در حال آماده‌سازی پاسخ است"><span className="size-1.5 animate-pulse rounded-full bg-muted-foreground" /><span className="size-1.5 animate-pulse rounded-full bg-muted-foreground [animation-delay:150ms]" /><span className="size-1.5 animate-pulse rounded-full bg-muted-foreground [animation-delay:300ms]" /></div></div> : null}
              </div>
            ) : null}
            <div ref={messageEnd} />
          </div>
        </div>

        <div className="border-t border-border bg-card px-4 py-4 sm:px-6">
          <form onSubmit={sendMessage} className="mx-auto max-w-4xl">
            <div className="flex items-end gap-2 rounded-[24px] border border-input bg-background p-2 focus-within:border-primary">
              <label htmlFor="chat-composer" className="sr-only">پیام شما</label>
              <textarea id="chat-composer" value={draft} onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); event.currentTarget.form?.requestSubmit(); } }} rows={1} maxLength={2000} placeholder="برای آیرو بنویسید…" className="max-h-36 min-h-12 min-w-0 flex-1 resize-none bg-transparent px-3 py-2.5 text-sm leading-7 outline-none placeholder:text-muted-foreground" />
              <button type="submit" disabled={!draft.trim() || waiting} className={buttonClass("primary", "size-12 shrink-0 px-0")} aria-label="ارسال پیام"><ArrowUp className="size-5" /></button>
            </div>
            <div className="mt-2">
              <HorizontalRail label="پیشنهادهای گفتگو">
                {suggestions.map((suggestion) => <Button key={suggestion.title} variant="secondary" className="min-h-10 shrink-0 whitespace-nowrap px-4 text-xs" disabled={waiting} onClick={() => { setDraft(suggestion.prompt); setMode(suggestion.mode); document.getElementById("chat-composer")?.focus(); }}><suggestion.icon className="size-4 text-primary" />{suggestion.title}</Button>)}
              </HorizontalRail>
            </div>
            <p className="mt-2 text-center text-[11px] leading-5 text-muted-foreground">این نسخه پاسخ نمایشی می‌دهد. خروجی هوش مصنوعی را پیش از استفاده بررسی کنید.</p>
          </form>
        </div>
      </main>
    </div>
  );
}
