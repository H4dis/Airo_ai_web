import { useState } from "react";
import { ArrowDown, Check, Code2, Copy, FileText, Languages, Lightbulb, PenLine, Sparkles } from "lucide-react";

import { HorizontalRail } from "@/components/horizontal-rail";
import { ActionLink, Button } from "@/components/site/ui";

const examples = [
  {
    icon: PenLine,
    label: "ویرایش و لحن",
    prompt: "این جمله را صمیمی و کوتاه کن: «آیرو یک ابزار نوین مبتنی بر فناوری هوش مصنوعی است که به کاربران در امور نگارشی کمک می‌کند.»",
    output: "با آیرو، راحت‌تر بنویس؛ از اولین ایده تا متنی که آمادهٔ انتشار است.",
  },
  {
    icon: Languages,
    label: "ترجمهٔ طبیعی",
    prompt: "Thank you for sharing the proposal. We would love to discuss the next steps with your team.",
    output: "از ارسال پیشنهادتان سپاسگزاریم. خوشحال می‌شویم دربارهٔ مراحل بعدی با تیم شما گفتگو کنیم.",
  },
  {
    icon: FileText,
    label: "خلاصه و نکات",
    prompt: "اقدام‌های این جلسه را با ترتیب زمانی بنویس: متن‌ها سه‌شنبه آماده می‌شوند، نمونهٔ طراحی پنج‌شنبه تحویل داده می‌شود و بازبینی نهایی شنبه انجام می‌شود.",
    output: "سه‌شنبه: آماده‌سازی متن‌ها\nپنج‌شنبه: تحویل نمونهٔ طراحی\nشنبه: بازبینی نهایی",
  },
  {
    icon: Lightbulb,
    label: "ایدهٔ محتوا",
    prompt: "برای فروشگاه کتابی که مخاطبانش تازه کتاب‌خوانی را شروع کرده‌اند، سه ایدهٔ پست پیشنهاد بده.",
    output: "۱. سه کتاب کوتاه برای شروع\n۲. روزی ده صفحه؛ یک عادت کوچک\n۳. کدام کتاب برای حال‌وهوای امروزت مناسب است؟",
  },
  {
    icon: Code2,
    label: "بررسی کد",
    prompt: "چرا این تابع مقدار undefined برمی‌گرداند؟ const double = (n) => { n * 2 };",
    output: "const double = (n) => n * 2;\n\nدر بدنهٔ دارای آکولاد، باید مقدار را با return برگردانید.",
  },
];

export function ServiceShowcase() {
  const [selected, setSelected] = useState(0);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const example = examples[selected] ?? examples[0];
  if (!example) return null;

  async function copyOutput() {
    if (!example) return;
    try {
      await navigator.clipboard.writeText(example.output);
      setCopied(true);
      setCopyError(false);
    } catch {
      setCopyError(true);
    }
  }

  return (
    <section className="relative overflow-hidden border-y border-border bg-secondary/45 py-14 sm:py-20" aria-labelledby="showcase-title">
      <div className="liquid-orb liquid-orb-one" aria-hidden="true" />
      <div className="liquid-orb liquid-orb-two" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold text-primary">یک نمونه، یک قدم تا شروع</p>
          <h2 id="showcase-title" className="text-balance-fa text-2xl font-extrabold leading-relaxed sm:text-3xl">نتیجه را ببینید، بعد خودتان امتحان کنید</h2>
          <p className="mt-3 leading-8 text-muted-foreground">یک کاربرد را انتخاب کنید تا نمونهٔ گفتگوی شما با آیرو را ببینید.</p>
        </div>

        <div className="mx-auto mt-7 max-w-4xl">
          <HorizontalRail label="انتخاب نمونهٔ گفتگو">
            {examples.map((item, index) => (
              <Button
                key={item.label}
                variant={selected === index ? "primary" : "secondary"}
                className="shrink-0 whitespace-nowrap px-4"
                aria-pressed={selected === index}
                onClick={() => { setSelected(index); setCopied(false); setCopyError(false); }}
              >
                <item.icon className="size-4" />
                {item.label}
              </Button>
            ))}
          </HorizontalRail>
        </div>

        <div className="chat-preview relative mx-auto mt-8 max-w-3xl rounded-[36px] border border-border/80 bg-card/90 p-5 shadow-[0_24px_70px_-42px_color-mix(in_oklab,var(--primary)_55%,transparent)] backdrop-blur-sm sm:p-8" aria-live="polite">
          <div className="flex items-center justify-between gap-3 border-b border-border/80 pb-4">
            <div className="flex items-center gap-2 text-sm font-bold"><span className="grid size-8 place-items-center rounded-full bg-secondary text-primary"><Sparkles className="size-4" /></span>گفتگو با آیرو</div>
            <span className="rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground">نمونهٔ آماده</span>
          </div>
          <div className="space-y-5 py-6">
            <p dir="auto" className="ms-auto max-w-[92%] whitespace-pre-line rounded-[24px_24px_6px_24px] bg-primary px-5 py-4 text-sm leading-8 text-primary-foreground sm:max-w-[82%]">{example.prompt}</p>
            <div className="me-auto max-w-full sm:max-w-[92%]">
              <div className="mb-2 flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-muted-foreground">پاسخ آیرو</span>
                <Button variant="ghost" className="size-9 min-h-9 px-0" onClick={copyOutput} aria-label={copied ? "کپی شد" : "کپی نتیجه"} title={copied ? "کپی شد" : "کپی نتیجه"}>
                  {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                </Button>
              </div>
              <p dir="auto" className="whitespace-pre-line rounded-[24px_24px_24px_6px] bg-secondary px-5 py-4 text-sm font-medium leading-8 text-secondary-foreground">{example.output}</p>
              {copyError ? <p className="mt-2 text-xs text-destructive" role="status">کپی انجام نشد؛ متن نتیجه را انتخاب و کپی کنید.</p> : null}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-9 max-w-3xl text-center">
          <h3 className="text-balance-fa text-xl font-extrabold leading-8 sm:text-2xl">کار بعدی‌تان را با دو پیام رایگان شروع کنید</h3>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">بدون کارت بانکی؛ بعد از تجربهٔ مهمان، برای ادامه و ذخیرهٔ گفتگوها با ایمیل وارد شوید.</p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <ActionLink to="/" hash="guest-trial" variant="liquid" className="px-7">همین حالا رایگان امتحان کنید<ArrowDown className="size-4" /></ActionLink>
            <ActionLink to="/login" variant="ghost">ورود / ثبت‌نام</ActionLink>
          </div>
          <p className="mt-4 text-xs leading-6 text-muted-foreground">نمونه‌های بالا از پیش آماده‌اند و پاسخ زنده هنوز متصل نیست.</p>
        </div>
      </div>
    </section>
  );
}
