# Airow Farsi Chat Hub

خب شروع به ساختش کن، برای موارد آینده‌ای که گفتم جای خالی بزار مثل اینماد اینا، و فعلا سراغ دیتابیس نرو فقط فرانت درست کن، طبق نقشه‌ای که تو چت بحث کردیم پیش برو. یه چیز تقریبا ساده درست کن که سریع هم باشه.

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

## Open
- Visual look (the wireframes are grey structure only): choose a clean, modern, trustworthy look suitable for a Persian AI product, with a good Persian font (e.g. Vazirmatn). Keep it simple and fast.
- Architecture, routing, component structure, mock data for chat/dashboard, empty/loading states, responsive layouts for mobile, accessibility.
- Placeholder Persian copy where real copy isn't given, written as realistic real copy (not lorem ipsum), marked so it's easy to replace.

Build a real working app frontend, not a clickable prototype; the attached screen files show layout and content structure only (wireframes — structure only, not the look) and are never code to copy. The screens are the moments the user designed, not the whole product. Before building, walk through each flow as its user would and design what the pictures leave out, as a product designer would for this product: the steps a flow needs to finish and how the app responds to what the user does, including the moments its users will actually run into, like waiting on something or finding nothing yet. Add nothing a user of this product would never meet, and keep an app the user wants simple, simple. Where a step needs an outside service (AI chat, login, payment, Enamad), build every part up to it and say in your reply what's left to connect. Build and check each screen at the canvas it was drawn at (desktop 1280×832) and on phone 393×764. After building, screenshot the app and compare against the wireframes' structure. End your reply with "Changed from the mockups": each deliberate change and why, and "Added beyond the mockups": each step, state or interaction you built that no screen shows.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/fb1074d5-ea09-4041-8c22-ffb03b65d23e).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
