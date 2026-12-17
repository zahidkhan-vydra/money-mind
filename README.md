# MoneyMind - Think Rich, Grow Rich
Powered by Vydra | White + Dark Blue + Green Premium Design

## Language Map
- HTML: all pages (SEO + fast)
- CSS + Tailwind: css/style.css (White bg, Dark Blue header, Green buttons)
- JavaScript: js/main.js, calculators.js, scam-check.js, chatbot.js, rates.js, daily-tip.js
- CHANGED: TypeScript -> JavaScript (no build needed on GitHub Pages)
- CHANGED: Python (Scam + Chatbot) -> JavaScript (GitHub Pages cannot run Python server, JS runs instantly offline)
- CHANGED: Node.js (Daily Update) -> JavaScript + rates.js (Date() in browser, 1 file to edit)
- CHANGED: Firebase -> No Backend (no login/data needed, free, works offline)

## Structure
- Root: index, about, contact, calculators, scam-check, privacy, terms, disclaimer
- blog/: 10 guides
- css/style.css, js/*.js, sitemap.xml, robots.txt

## Update Rates in 1 Minute
Edit ONLY js/rates.js - change goldPerTola, dollarPKR, petrolPerLitre, save.

## Publish (GitHub Pages)
1. Repo: moneymind, Public
2. Upload ALL files inside this folder (keep blog/, css/, js/)
3. Settings > Pages > Deploy from branch > main / root > Save
4. Replace moneymind.example.com with your real domain in sitemap.xml, robots.txt, canonical links
5. Submit sitemap in Google Search Console
