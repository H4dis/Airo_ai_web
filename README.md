

Product: «آیرو AI» (Airo AI) — a simple Persian (fa, RTL) AI chat service website, modelled on samimai.app: one chat, monthly plans, little content. The attached proposal (design_and_seo_strategy_proposal.md) is the agreed plan; follow it for pages, SEO and indexing policy.

## Locked
- Brand name «آیرو AI» (Airo AI) in the header, titles and all pages (user's words: «اسم برند هم آیرو ai هست»).
- Frontend only in this build. No database, no auth backend, no payments backend, no AI connection yet (user: «فعلا سراغ دیتابیس نرو فقط فرانت درست کن»). Leave clear placeholder slots for future items, e.g. Enamad (اینماد) trust badge, payment gateway, email login, chat backend (user: «برای موارد آینده جای خالی بزار مثل اینماد اینا»).
- Not WordPress — custom web app. Public pages must be server-rendered/crawlable for SEO (SEO is the top priority).
- Pages to build (from the attached wireframes, in this order): Home/landing (opens here), Pricing, SEO feature/use-case landing page (writing & translation), Chat workspace, User dashboard (subscription status, usage quota, invoices, settings/support), custom 404. Plus simple public trust/legal pages from the proposal (about, contact, FAQ, terms, privacy) and a blog index placeholder.
- Home flow: H1 + chat input with «۲ پیام رایگان» guest trial, benefits, use cases, pricing preview, trust/FAQ. After 2 guest messages, prompt the user to log in with email.
- Three plans: شخصی، تجاری، سازمانی. Enterprise is «تماس با ما / استعلام» in phase 1, no multi-user panel. Exact prices and quotas are not settled — show them as editable placeholders, priced in Toman, structured like samimai.
- Login is email-based in phase 1 (no SMS).
- Don't show a long list of model names; organise by use mode instead.
- Indexing policy: public useful pages (home, pricing, feature pages, guides, blog, trust pages) indexable with unique title/description, canonical, OpenGraph, sitemap.xml and robots.txt. Chat, chat history, dashboard and login pages are `noindex` (meta robots, crawlable so the noindex is seen — don't rely on robots.txt alone).
- 404 page: not a dead end — search field, links to home, pricing, start chat, and popular articles.
- Don't claim unverified things like guaranteed uptime, «بدون فیلتر» or speed promises.



```markdown
# راهنمای راه‌اندازی و اجرای لوکال پروژه آیرو AI (Airo AI)

این پروژه یک وب‌اپلیکیشن تمام‌عیار با **React 19**، **TanStack Start (SSR)** و **Tailwind CSS v4** است که با ابزار **Vite** بیلد می‌شود.

---

### پیش‌نیازها
قبل از شروع، مطمئن شوید نرم‌افزارهای زیر روی سیستم نصب باشند:
- **Node.js**: نسخهٔ `20` یا `22` (پیشنهاد: آخرین نسخهٔ LTS)
- **مدیریت پکیج**: یکی از ابزارهای `npm`، `pnpm` یا `bun`

برای بررسی نسخه در ترمینال:
```bash
node -v
npm -v
```

---

### مرحله ۱: نصب پکیج‌ها و کتابخانه‌ها
وارد پوشهٔ اصلی پروژه شوید و دستور زیر را اجرا کنید:

```bash
با استفاده از npm
npm install

یا با استفاده از pnpm
pnpm install

یا با استفاده از bun
bun install
```
*(تمامی پکیج‌ها از جمله روتینگ، کامپوننت‌های رادیکس، آیکون‌های لوسید و استایل‌های تیل‌ویند خودکار نصب می‌شوند).*

---

### مرحله ۲: اجرای محیط توسعه (Development)
برای اجرای سایت روی سیستم لوکال:

```bash
npm run dev
```

پس از اجرای دستور، آدرس لوکال (معمولاً `http://localhost:8080` یا پورت نمایش‌داده‌شده در ترمینال) را در مرورگر باز کنید. تغییرات کدها به صورت آنی (Hot Reload) نمایش داده می‌شوند.

---

### سایر دستورات کاربردی

- **اجرای تست‌ها (Vitest):**
  ```bash
  npm run test
  ```
- **بیلد نهایی برای پروداکشن:**
  ```bash
  npm run build
  ```
- **پیش‌نمایش بیلد پروداکشن:**
  ```bash
  npm run preview
  ```
```

اگر برنامه‌نویس سؤالی درباره متغیرهای محیطی (`.env`) یا نحوه اتصال اندپوینت‌های
## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
