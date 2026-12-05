# FarmCare 🌾 — সুস্থ ফসল, স্মার্ট চাষাবাদ

**Healthy Crops, Smarter Farming.**
An AI-assisted crop health and weather advisory web app for Bengali-speaking smallholder farmers.

> **Round 1 submission — AETHERMIND National Innovation Challenge (BRAC University Computer Club)**
> This repository contains **only the static frontend prototype and documentation**. All AI results, weather data and farm data shown are **simulated sample data**. No backend, database or AI/ML code is included, as the Round 1 rules require.

🔗 **Live prototype:** `https://YOUR-PROJECT.vercel.app` *(replace after deploying)*

---

## The problem

- About **45%** of Bangladesh's workforce is employed in agriculture (BBS Labour Force Survey 2024), and most farmers are smallholders.
- Pests and diseases destroy a large share of crops every year. FAO estimates **around 30% annual crop losses** in Bangladesh from invasive pests and diseases.
- Farmers often notice a disease only after the damage is visible, and expert help (the Sub-Assistant Agriculture Officer or the 16123 Krishi Call Center) is not always reachable in time.
- Most digital agriculture tools are text-heavy or in English, while weather forecasts rarely say *what a farmer should do*.

## Our solution

FarmCare lets a farmer **take one photo of a sick leaf** and get, in simple Bangla:

1. **The likely disease**, with an honest AI-confidence score
2. **What to do now**, prevention steps, organic options and *responsible* pesticide guidance
3. **Local weather turned into farm advice** (e.g. "Dense fog → high late-blight risk for potato")
4. **My Farm**: saved fields and a history of past checks

When the AI is not confident, FarmCare does **not** give a treatment. It tells the farmer to show an agriculture officer or call **16123**.

## What's in this prototype (Round 1)

| Page | What it shows |
|---|---|
| Home dashboard | Big "Take a photo" action, today's weather and alert, my fields, recent checks |
| Disease check | 3-step flow: pick crop → add leaf photo (with photo-quality checklist) → check |
| Result | Marked leaf, likely disease, confidence, severity, spread risk, 4 treatment tabs, call expert, "Listen" button |
| Weather | Now, hourly, 7-day forecast, crop-specific farm advice, SMS alert toggle |
| My Farm | Field list and details, approximate location, check history |
| Add field | Simple form with live preview (a saved field appears in My Farm) |
| Mobile view | Phone layout with bottom tab bar and a centre camera button |

- **Bangla first**, with a one-tap Bangla / English switch (Bangla numerals in Bangla mode)
- Large touch targets (44 px or more), high-contrast colours, works on phone screens
- The "Demo: when AI is unsure" button on the Result page shows the low-confidence safety state

### Screenshots

| Home | Disease check | Result |
|---|---|---|
| ![Home](docs/screenshots/home.png) | ![Scan](docs/screenshots/scan.png) | ![Result](docs/screenshots/result.png) |

| Weather | My Farm | Phone |
|---|---|---|
| ![Weather](docs/screenshots/weather.png) | ![Farm](docs/screenshots/farm.png) | ![Phone](docs/screenshots/phone-home.png) |

## Tech (Round 1)

- Plain **HTML + CSS + vanilla JavaScript**: no framework, no build step, no backend
- Client-side hash routing (`#home`, `#scan`, `#result`, `#weather`, `#farm`, `#add`, `#mobile`)
- Font: Baloo Da 2 (Google Fonts)
- Hosting: Vercel (static)

```
farmcare/
├── index.html            # entry page
├── assets/
│   ├── style.css         # base styles + mobile rules
│   ├── app.js            # pages, Bangla/English text, simulated data, interactions
│   └── favicon.svg
├── docs/screenshots/     # images used in this README
└── README.md
```

## Run locally

No install needed. Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
# or
python3 -m http.server 8000
```

## Deploy on Vercel

1. Push this folder to a **public** GitHub repository.
2. On vercel.com → **Add New… → Project** → import the repository.
3. Framework preset: **Other**. Leave build command and output directory empty.
4. Click **Deploy**. You get a public URL like `https://farmcare-xyz.vercel.app`.

## Planned architecture (after 11 December, Round 2)

*Not part of this repository yet. Listed only to explain the plan.*

- **Disease model:** image classifier (transfer learning, e.g. MobileNet/EfficientNet) trained on public leaf datasets plus locally collected Bangladeshi crop images, with a confidence threshold that triggers "ask an expert"
- **Advice engine:** curated Bangla treatment content based on DAE/BARI/BRRI guidance, reviewed by agriculturists
- **Weather:** live forecast API, turned into crop-specific rules (fog, cold wave, heavy rain, spray windows)
- **Backend:** API, user farms, check history, SMS alerts
- **Later:** offline-friendly PWA, voice read-out, outbreak map for extension officers

## UN Sustainable Development Goal

**SDG 2 — Zero Hunger**
- **Target 2.3:** raise the productivity and incomes of small-scale food producers
- **Target 2.4:** sustainable, resilient food production (less crop loss, less unnecessary pesticide use)

## Disclaimer

FarmCare's AI result is **preliminary guidance, not a confirmed diagnosis**. For serious or uncertain cases, farmers should consult their Upazila agriculture office or call the Krishi Call Center (16123).

## Team

**[TEAM NAME]**: [Member 1], [Member 2], [Member 3]: Gopalganj Science and Technology University (GSTU)
