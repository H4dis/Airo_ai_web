import { useState, type FormEvent } from "react";
import { Building2, Check, KeyRound, Plus, ShieldCheck, Trash2, Users, X } from "lucide-react";

import { ActionLink, Button } from "@/components/site/ui";
import { initialMembers, inviteDemoMember, totalDemoUsage } from "@/lib/enterprise-demo";
import { cn } from "@/lib/utils";

const tabs = ["نمای کلی", "اعضای تیم", "اطلاعات حقوقی و صورتحساب", "امنیت و دسترسی"];
const number = (value: number) => value.toLocaleString("fa-IR");
const inputClass = "mt-2 min-h-11 w-full rounded-lg border border-input bg-card px-3 text-sm outline-none focus:border-primary";

export function OrganizationDashboard() {
  const [tab, setTab] = useState(tabs[0] ?? "نمای کلی");
  const [members, setMembers] = useState(initialMembers);
  const [inviting, setInviting] = useState(false);
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [role, setRole] = useState("کارشناس");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [removing, setRemoving] = useState<string | null>(null);
  const [legal, setLegal] = useState({ company: "شرکت نمونهٔ آیرو", national: "", economic: "", address: "" });
  const [allowedIps, setAllowedIps] = useState("");
  const used = totalDemoUsage(members);
  const quota = 10000;
  const active = members.filter((member) => member.status === "active").length;

  function invite(event: FormEvent) {
    event.preventDefault();
    const result = inviteDemoMember(members, email, department, role);
    if (result.error) { setError(result.error); return; }
    setMembers(result.members); setEmail(""); setDepartment(""); setError(""); setInviting(false);
    setNotice("عضو به فهرست نمایشی اضافه شد؛ دعوت ایمیلی ارسال نشده است.");
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-5 border-b border-border pb-6">
        <div className="flex items-center gap-4"><Building2 className="size-8 text-primary" /><div><h2 className="text-xl font-extrabold">{legal.company || "سازمان شما"}</h2><p className="mt-2 text-sm text-muted-foreground">فضای کاری سازمانی · حساب مدیر نمونه</p></div></div>
        <ActionLink to="/contact" variant="secondary">استعلام قرارداد سازمانی</ActionLink>
      </div>
      <div className="scrollbar-subtle flex overflow-x-auto border-b border-border" role="tablist" aria-label="بخش‌های سازمان">
        {tabs.map((item, index) => <Button key={item} variant="ghost" role="tab" id={`org-tab-${index}`} aria-controls="org-panel" aria-selected={tab === item} className={cn("min-h-14 shrink-0 rounded-none border-b-2 px-4 text-xs sm:text-sm", tab === item ? "border-primary text-primary" : "border-transparent text-muted-foreground")} onClick={() => { setTab(item); setNotice(""); }}>{item}</Button>)}
      </div>
      <div role="tabpanel" id="org-panel" aria-labelledby={`org-tab-${tabs.indexOf(tab)}`} className="py-8">
        {tab === "نمای کلی" ? <>
          <div className="grid gap-6 border-b border-border pb-8 sm:grid-cols-3">
            {[{ label: "اعضای فعال", value: `${number(active)} نفر`, icon: Users }, { label: "مصرف اشتراکی", value: `${number(used)} پیام`, icon: Building2 }, { label: "باقی‌ماندهٔ نمونه", value: `${number(Math.max(0, quota - used))} پیام`, icon: ShieldCheck }].map((item) => <div key={item.label} className="flex items-center gap-4"><item.icon className="size-6 shrink-0 text-primary" /><div><p className="text-xs text-muted-foreground">{item.label}</p><p className="mt-2 text-2xl font-extrabold">{item.value}</p></div></div>)}
          </div>
          <div className="mt-8 grid gap-10 lg:grid-cols-2">
            <section><h3 className="font-bold">سهمیهٔ مشترک سازمان</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">{number(used)} از {number(quota)} پیام نمونه در این دوره مصرف شده است.</p><progress value={used} max={quota} className="demo-progress mt-6 h-3 w-full" aria-label="مصرف کل سازمان" /><p className="mt-4 text-xs leading-6 text-muted-foreground">مقدار نهایی سهمیه و دورهٔ قرارداد، پس از استعلام تعیین می‌شود.</p></section>
            <section><h3 className="font-bold">مصرف به تفکیک عضو</h3><div className="mt-4 space-y-5">{members.filter((member) => member.usage > 0).map((member) => <div key={member.email}><div className="flex justify-between gap-3 text-xs"><span>{member.name} · {member.department}</span><span>{number(member.usage)} پیام</span></div><progress value={member.usage} max={Math.max(1, used)} className="demo-progress mt-2 h-2 w-full" aria-label={`مصرف ${member.name}`} /></div>)}</div></section>
          </div>
        </> : null}
        {tab === "اعضای تیم" ? <>
          <div className="flex flex-wrap items-center justify-between gap-4"><div><h3 className="text-lg font-bold">اعضای سازمان</h3><p className="mt-2 text-xs text-muted-foreground">{number(active)} عضو فعال · {number(members.length - active)} دعوت نمایشی</p></div><Button onClick={() => { setInviting(true); setError(""); }}><Plus className="size-4" />دعوت عضو</Button></div>
          {inviting ? <form onSubmit={invite} className="mt-6 border-y border-border py-6">
            <div className="flex items-center justify-between"><h4 className="font-bold">دعوت با ایمیل</h4><Button variant="ghost" className="size-10 min-h-10 px-0" aria-label="بستن دعوت" onClick={() => setInviting(false)}><X className="size-4" /></Button></div>
            <div className="mt-4 grid gap-4 sm:grid-cols-3"><label className="text-sm">ایمیل عضو<input autoFocus type="email" required dir="ltr" value={email} onChange={(event) => setEmail(event.target.value)} className={inputClass} placeholder="colleague@example.com" /></label><label className="text-sm">واحد سازمانی<input value={department} onChange={(event) => setDepartment(event.target.value)} className={inputClass} placeholder="مثلاً بازاریابی" /></label><label className="text-sm">نقش عضو<select value={role} onChange={(event) => setRole(event.target.value)} className={inputClass}><option>کارشناس</option><option>مدیر</option></select></label></div>
            {error ? <p className="mt-3 text-sm text-destructive" role="alert">{error}</p> : null}
            <div className="mt-4 flex flex-wrap items-center gap-4"><Button type="submit">ثبت دعوت نمایشی</Button><p className="text-xs text-muted-foreground">ایمیلی ارسال نمی‌شود.</p></div>
          </form> : null}
          <div className="mt-6 divide-y divide-border border-y border-border">
            {members.map((member) => <div key={member.email} className="grid items-center gap-4 py-5 sm:grid-cols-[minmax(0,2fr)_1fr_1fr_auto]">
              <div className="min-w-0"><p className="text-sm font-semibold">{member.name} <span className="mr-2 text-xs font-normal text-muted-foreground">{member.status === "active" ? "فعال" : "دعوت ارسال نشده"}</span></p><p className="mt-1 break-all text-xs text-muted-foreground" dir="ltr">{member.email}</p></div>
              <span className="text-sm text-muted-foreground">{member.department}</span>
              <select className="min-h-11 rounded-lg border border-input bg-card px-3 text-xs" value={member.role} aria-label={`نقش ${member.email}`} onChange={(event) => { setMembers((current) => current.map((item) => item.email === member.email ? { ...item, role: event.target.value } : item)); setNotice("نقش فقط در پیش‌نمایش تغییر کرد؛ مجوز واقعی اعمال نشده است."); }}><option>مدیر</option><option>کارشناس</option></select>
              {removing === member.email ? <div className="flex items-center gap-2"><Button variant="secondary" className="min-h-10 px-3 text-xs" onClick={() => { setMembers((current) => current.filter((item) => item.email !== member.email)); setRemoving(null); setNotice("عضو از فهرست نمایشی حذف شد."); }}>تأیید حذف</Button><Button variant="ghost" className="size-10 min-h-10 px-0" onClick={() => setRemoving(null)} aria-label="لغو حذف"><X className="size-4" /></Button></div> : <Button variant="ghost" className="size-10 min-h-10 px-0 text-destructive" onClick={() => setRemoving(member.email)} aria-label={`حذف ${member.email}`} title="حذف عضو"><Trash2 className="size-4" /></Button>}
            </div>)}
            {members.length === 0 ? <p className="py-10 text-center text-sm text-muted-foreground">هنوز عضوی ندارید؛ اولین دعوت را ثبت کنید.</p> : null}
          </div>
        </> : null}
        {tab === "اطلاعات حقوقی و صورتحساب" ? <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <form onSubmit={(event) => { event.preventDefault(); setNotice("اطلاعات حقوقی در این پیش‌نمایش به‌روزرسانی شد؛ با بارگذاری دوباره پاک می‌شود."); }}><h3 className="text-lg font-bold">مشخصات حقوقی سازمان</h3><div className="mt-5 grid gap-5 sm:grid-cols-2"><label className="text-sm sm:col-span-2">نام شرکت<input required className={inputClass} value={legal.company} onChange={(event) => setLegal({ ...legal, company: event.target.value })} /></label><label className="text-sm">شناسهٔ ملی<input className={inputClass} inputMode="numeric" dir="ltr" value={legal.national} onChange={(event) => setLegal({ ...legal, national: event.target.value })} /></label><label className="text-sm">کد اقتصادی<input className={inputClass} inputMode="numeric" dir="ltr" value={legal.economic} onChange={(event) => setLegal({ ...legal, economic: event.target.value })} /></label><label className="text-sm sm:col-span-2">نشانی<textarea rows={3} className={`${inputClass} py-3`} value={legal.address} onChange={(event) => setLegal({ ...legal, address: event.target.value })} /></label></div><Button type="submit" className="mt-5"><Check className="size-4" />ثبت تغییرات نمایشی</Button></form>
          <section className="border-r-2 border-border pr-6" data-integration-slot="organization-invoices"><h3 className="font-bold">قرارداد و فاکتور رسمی</h3><p className="mt-4 text-sm leading-8 text-muted-foreground">هنوز قراردادی ثبت نشده و فاکتور رسمی صادر نشده است. هزینه و سهمیهٔ سازمانی با استعلام مشخص می‌شود.</p><ActionLink to="/contact" variant="secondary" className="mt-5">درخواست پیش‌فاکتور</ActionLink></section>
        </div> : null}
        {tab === "امنیت و دسترسی" ? <div className="grid gap-10 lg:grid-cols-2">
          <section data-integration-slot="organization-api"><KeyRound className="size-7 text-primary" /><h3 className="mt-4 text-lg font-bold">کلید دسترسی اختصاصی</h3><p className="mt-3 text-sm leading-8 text-muted-foreground">هیچ کلیدی صادر نشده است. اتصال سرویس و صدور کلید امن در مرحلهٔ بعد انجام می‌شود.</p><Button variant="secondary" disabled className="mt-5">صدور کلید — هنوز فعال نیست</Button></section>
          <form data-integration-slot="organization-ip-policy" onSubmit={(event) => { event.preventDefault(); setNotice("فهرست فقط در پیش‌نمایش ثبت شد؛ محدودیت دسترسی شبکه فعال نیست."); }}><ShieldCheck className="size-7 text-primary" /><h3 className="mt-4 text-lg font-bold">محدودیت شبکهٔ سازمان</h3><label className="mt-4 block text-sm">آدرس‌های مجاز پیشنهادی<textarea rows={3} dir="ltr" value={allowedIps} onChange={(event) => setAllowedIps(event.target.value)} className={`${inputClass} py-3`} placeholder="192.0.2.10" /></label><p className="mt-2 text-xs leading-6 text-muted-foreground">این فهرست در نسخهٔ فعلی هیچ دسترسی‌ای را محدود نمی‌کند.</p><Button type="submit" variant="secondary" className="mt-4">ثبت فهرست نمایشی</Button></form>
        </div> : null}
      </div>
      {notice ? <p role="status" className="border-r-2 border-primary bg-secondary px-4 py-3 text-sm leading-7">{notice}</p> : null}
    </div>
  );
}