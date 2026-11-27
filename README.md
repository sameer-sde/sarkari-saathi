<div align="center">

# Sarkari Saathi

**Find the government support you're owed, just by speaking.**

A voice-first assistant that helps people in Telangana discover which welfare schemes they likely qualify for, in **Telugu, Hindi or English**, and tells them out loud what to do next.

![Docker](https://img.shields.io/badge/run-docker%20compose%20up-1E2A5A?logo=docker&logoColor=white)
![Node](https://img.shields.io/badge/node-%E2%89%A520-2F7D4E?logo=node.js&logoColor=white)
![Dependencies](https://img.shields.io/badge/npm%20dependencies-0-F2A81D)
![Tests](https://img.shields.io/badge/tests-32%20passing-2F7D4E)
![Accuracy](https://img.shields.io/badge/held--out%20field%20accuracy-91.5%25%20·%200%20wrong%20values-2F7D4E)
![API keys](https://img.shields.io/badge/API%20keys-not%20required-1E2A5A)
![License](https://img.shields.io/badge/license-MIT-lightgrey)

Built for the **Scaler × Wispr Flow hackathon, "India Runs on Voice"** · Theme: *Public infrastructure and civic services*

<img src="docs/screenshots/results-desktop.png" alt="Sarkari Saathi results screen: You can likely get 4 schemes, with next steps" width="860" />

</div>

---

## Contents

- [The problem](#the-problem)
- [What it does](#what-it-does)
- [Quick start](#quick-start)
- [How it works](#how-it-works)
- [Schemes covered](#schemes-covered)
- [Try it yourself](#try-it-yourself)
- [Built for real Indian speech](#built-for-real-indian-speech)
- [Trust, safety and privacy](#trust-safety-and-privacy)
- [Testing](#testing)
- [API](#api)
- [Project structure](#project-structure)
- [Limitations and roadmap](#limitations-and-roadmap)

---

## The problem

Nearly **41 lakh people** in Telangana receive Cheyutha (formerly Aasara) social security pensions ([Telangana Today, Aug 2026](https://telanganatoday.com/telangana-leaves-four-categories-out-of-new-cheyutha-pension-enrolment)), yet low awareness still keeps many eligible people from applying.

The people who most need welfare schemes (widows, older adults, small farmers, people with disabilities) are the least able to navigate them:

- Eligibility rules are spread across portals and PDFs, mostly in English or formal Telugu.
- Rules and names keep changing (Aasara became Cheyutha; the 2026 enrolment drive excluded new senior citizens).
- Many people can't read the rules or fill in online forms, so they pay middlemen or make repeated trips to offices, often losing a day's wages each time.

They can, however, **explain their situation perfectly well by speaking.** Sarkari Saathi is built around that.

## What it does

| | Step | What the person does | What Sarkari Saathi does |
|:-:|---|---|---|
| 🎙️ | **Speak** | Taps one button and describes their life, in any mix of Telugu, Hindi and English | Shows live captions as they talk |
| ✅ | **Confirm** | Taps **Yes**, or taps a wrong detail to remove it | Reads back what it understood; **numbers are always confirmed** ("Did you say 52?") |
| ❓ | **Questions** | Answers by voice or with big Yes / No / Don't know buttons | Asks **at most 3** questions, choosing the one that unblocks the most schemes |
| 📋 | **Result** | Listens, taps a helpline to call, or sends the result to a family member on WhatsApp | Says which schemes they likely qualify for and why, quotes the official rule, and drafts an application letter |
| 🧭 | **How to get it** | Opens a scheme, or taps **Hear the steps** | Shows the amount, step-by-step applying, documents, what to check before going, how to check status, tap-to-call helplines, where to complain if it gets stuck, and related schemes |
| 📋 | **Track** | Taps **I applied**, optionally adds the application number | Keeps a list of applications on the phone only (never sent): days since applying, Waiting / Approved / Rejected, how to check status, helplines, and where to complain after 30 days or a rejection |

<table>
<tr>
<td width="50%"><img src="docs/screenshots/home-desktop.png" alt="Home screen" /></td>
<td width="50%"><img src="docs/screenshots/confirm-desktop.png" alt="Confirm screen with editable chips" /></td>
</tr>
<tr>
<td align="center"><sub>Home: one big button, live captions, typing fallback</sub></td>
<td align="center"><sub>Confirm: every fact can be corrected before it's used</sub></td>
</tr>
</table>

<p align="center">
<img src="docs/screenshots/home-mobile.png" alt="Mobile home" width="240" />&nbsp;&nbsp;
<img src="docs/screenshots/results-mobile.png" alt="Mobile results" width="240" />&nbsp;&nbsp;
<img src="docs/screenshots/scheme-depth-mobile.png" alt="A scheme card opened: what you get, and how to get it step by step" width="240" />
</p>

## Quick start

**Requirements:** Docker with Docker Compose. That's all: no API keys, no `.env` file, no `npm install`.

```bash
git clone https://github.com/sameer-sde/sarkari-saathi.git
cd sarkari-saathi
docker compose up --build
```

Open **http://localhost:3000** in **Google Chrome** and allow microphone access.

- **Try it by voice** (Telugu): *"నా భర్త గత సంవత్సరం చనిపోయారు, నా వయస్సు 52, తెల్ల రేషన్ కార్డు ఉంది"*
- **Or in Hinglish:** *"mere pati pichle saal guzar gaye, meri umar 52 saal hai, safed ration card hai"*
- **No microphone?** Click **Try an example** or **Type instead**. The rest of the flow is identical.

> Chrome provides the speech recognition for `te-IN`, `hi-IN` and `en-IN`. The microphone works on `localhost` or HTTPS.

### Run without Docker

```bash
node server/index.js      # Node 20+, no dependencies to install
```

### Optional configuration

Copy `.env.example` to `.env`. **Everything is optional**; the full core flow works without it.

| Variable | Default | Purpose |
|---|---|---|
| `GEMINI_API_KEY` | *(unset)* | Lets an LLM help extract facts from messy speech. Eligibility is still decided by the rules engine. |
| `GEMINI_MODEL` | `gemini-2.5-flash` | Model used when the key is set |
| `PORT` | `3000` | HTTP port |

## How it works

```mermaid
flowchart LR
    A["🎙️ Speech<br/>Chrome Web Speech API<br/>te-IN · hi-IN · en-IN"] --> B["Fact extraction<br/>rule-based, multilingual<br/>+ optional Gemini, validated"]
    B --> C["✅ Confirm<br/>read back, numbers checked,<br/>wrong facts removable"]
    C --> D["Rules engine<br/>deterministic, 15 schemes<br/>likely / maybe / no"]
    D -->|missing fact| E["❓ One follow-up question<br/>max 3"]
    E --> C
    D --> F["📋 Answer<br/>spoken + cards + quoted rule<br/>+ documents + letter draft"]
```

### Key design decisions

**1. The AI never decides eligibility.** Facts are extracted from speech (by rules, optionally helped by an LLM); **eligibility comes only from explicit rules** in [`server/schemes.js`](server/schemes.js), each stored with the rule text it is based on, a source URL and the date it was checked. Every answer can be traced to a rule.

**2. "Likely", never "guaranteed".** Missing facts produce **maybe**, never **no**. Borderline cases are sent to MeeSeva instead of guessed. Known policy caveats are encoded. For example, Cheyutha old-age pension is capped at "maybe" because the 2026 enrolment drive excluded new senior citizens, and PM-JAY via a ration card alone is "maybe" because the family must be on the official beneficiary list.

**3. Works with zero keys and zero dependencies.** The server uses only Node.js built-ins, so `docker compose up` can't fail on a package install, and the whole flow (speech → understanding → eligibility → spoken answer) runs without any API key.

**4. Ask the right question, not every question.** For each unknown fact, the engine counts how many still-possible schemes it blocks, and asks about the one that unblocks the most. It never asks more than three.

**5. Designed for older, low-literacy users.** One big button, 56–64 px tap targets, every answer spoken aloud, status shown with icon **and** word (never colour alone), extra line spacing for Telugu, and a typing fallback that is always visible.

## Schemes covered

Prototype data compiled from public sources and checked on **28 Nov 2026**. Each result in the app links to its source.

| Scheme | Level | Key rule encoded | What the person gets |
|---|---|---|---|
| Cheyutha Widow Pension (formerly Aasara) | Telangana | Widow, 18+, BPL | Monthly pension (amount not shown: public sources disagree) |
| Cheyutha Old Age Pension | Telangana | 57+, BPL; capped at *maybe* (enrolment caveat) | Monthly pension |
| Cheyutha Disability Pension | Telangana | SADAREM 40%+, any age | Monthly pension |
| PM-KISAN | Central | Landholding farmer family; income-tax payers and government employees excluded | ₹6,000/year in 3 instalments |
| Rythu Bharosa | Telangana | Landholding farmer, cultivable land | ₹12,000/acre/year |
| Indiramma Atmiya Bharosa | Telangana | Landless, MGNREGA work; *maybe* (20-day record check) | ₹12,000/year |
| Rajiv Aarogyasri | Telangana | White ration card | Treatment up to ₹10 lakh/family/year |
| Ayushman Bharat PM-JAY | Central | Age 70+ → *likely*; poor household → *maybe* (beneficiary list check) | Treatment up to ₹5 lakh/family/year |
| Free monthly ration (PMGKAY / NFSA) | Central | Food security card holder | 6 kg rice/person in Telangana, or 35 kg/AAY family |
| Telangana Food Security Card (apply) | Telangana | Shown only to people with **no ration card**; income and land limits | Access to ration and card-linked schemes |
| Indiramma Indlu | Telangana | White card, no pucca house; *maybe* (survey lists) | ₹5 lakh in 4 instalments |
| Kalyana Lakshmi / Shaadi Mubarak | Telangana | Shown only when a daughter's marriage is mentioned; SC/ST/BC/minority; *maybe* (income, bride 18+) | ₹1,00,116 one time |
| Gruha Jyothi | Telangana | White card; *maybe* (Praja Palana application) | Zero bill up to 200 units/month |
| Mahalakshmi ₹500 gas | Telangana | White card; *maybe* (Praja Palana application) | LPG refill at ₹500 (refund to bank) |
| Mahalakshmi free bus | Telangana | Women, girls and transgender people | Free TGSRTC Palle Velugu / Express travel |

**Why no separate NSAP pensions?** In Telangana, the central NSAP old age, widow and disability pensions are paid *inside* the Cheyutha pension (CAG audit: the central amount is dovetailed into it). Listing both would double-count, so each Cheyutha card says "you apply only once".

> ⚠️ Scheme rules change by government order. Verify on the official portals before relying on any result.

## Try it yourself

Open the app and press **Try an example** (each press shows a different person), or type or say any of these. Expected results were checked against the rules engine; answer **No** to follow-up questions unless noted.

| Say or type | Expected *likely* schemes |
|---|---|
| `My husband died last year, I am 52, white ration card, no land` | Cheyutha widow pension, Aarogyasri, free ration, free bus |
| `I am 70 years old, white ration card, no land` | PM-JAY (everyone 70+), Aarogyasri, free ration; old-age pension as *check* (enrolment caveat) |
| `I am 45, I am a farmer, I have 3 acres of land` | PM-KISAN (₹6,000/yr), Rythu Bharosa (₹12,000/acre/yr) |
| `I am 45, farmer, 2 acres land, I pay income tax` | Rythu Bharosa only; PM-KISAN excluded (income-tax payer) |
| `I am 35, I have a disability certificate, white ration card` | Cheyutha disability pension, Aarogyasri, free ration |
| `I do not have a ration card, I am 40, daily wage work` | None yet: *apply for a food security card* is suggested; card-based schemes are ruled out until then |
| `My daughter wedding is next month, we are SC, white ration card` | Aarogyasri, free ration; Kalyana Lakshmi (₹1,00,116) as *check* |
| `I am a man, 40 years, white card, we live in a rented house` | Aarogyasri, free ration; no widow pension or free bus; Indiramma Indlu as *check* |
| `I have no land, I work under MGNREGA, white ration card, 38 years` | Aarogyasri, free ration; Indiramma Atmiya Bharosa as *check* |
| `My son is 30 and I am 58, white ration card` | Age is read as **58**, not 30 |
| `నా భర్త గత సంవత్సరం చనిపోయారు, నా వయస్సు 52, తెల్ల రేషన్ కార్డు ఉంది` | Same as the first row, in Telugu |
| `मेरी बेटी की शादी अगले महीने है, हम SC हैं, सफेद राशन कार्ड है` | Kalyana Lakshmi as *check*, in Hindi |

More test sentences, with expected facts, are in [`test/utterances.json`](test/utterances.json) (52) and [`test/heldout.json`](test/heldout.json) (20).

## Built for real Indian speech

The rule-based extractor ([`server/extract.js`](server/extract.js)) understands how people actually talk:

| Input | Understood as |
|---|---|
| `naa husband last year chanipoyaru, naaku 52 yellu, tella ration card undi` | Widow · Age 52 · White ration card |
| `मेरी उम्र ५२ साल है` (Devanagari digits) | Age 52 |
| `I am sixty seven years old` | Age 67 |
| `I own 3 acres and earn 8000 rupees` | Owns land · **no age** (3 and 8000 aren't ages) |
| `మాకు పొలం లేదు` / `zameen nahi hai` | No land |
| `white ration card and no land` | White card · No land (the "no" isn't applied to the card) |
| `naaku ration card ledu` | No ration card → suggests applying for one, **without** ruling out pensions |
| `Telugu lo cheppandi` | Switches the conversation to Telugu |
| `कैसे हो` | A friendly prompt to describe their situation |

It also handles silence (8-second timeout), low recognition confidence (asks to confirm), and repeated mishearing (switches to large tap buttons).

## Trust, safety and privacy

- **Nothing is stored.** No database, no accounts, no transcript logs. State lives in the browser tab and is cleared on *Start over*.
- **Honest about speech processing.** Speech-to-text is done by the browser's speech service (Chrome uses Google's servers), so audio leaves the device for that step. If `GEMINI_API_KEY` is set, the transcript is also sent to Gemini for extraction. The app says this in plain language.
- **No silent failures.** *How this works* shows whether speech input, voice output for the chosen language and AI extraction are available, and what the fallback is.
- **LLM output is never trusted blindly.** Every value Gemini returns is checked against an allow-list (types, enums, ranges). Anything else is discarded, and any failure falls back to the rule-based extractor.
- **Clearly independent.** The app states it is not a government website and that the final decision is made at MeeSeva / Gram Panchayat.

## Testing

### Accuracy on realistic speech

| Set | Field accuracy | Wrong values | False positives |
|---|---|---|---|
| **Held-out: 20 unseen utterances** (5 language styles) | **91.5%** | **0** | **0** |

On sentences it had never seen, every error was a **missed** fact, never a wrong or invented one, and a missed fact just leads to a follow-up question. Method, raw results and fixes: [docs/ACCURACY.md](docs/ACCURACY.md).

```bash
npm run accuracy
```

### Unit and API tests

```bash
npm test     # Node's built-in test runner, no dependencies
```

**44 tests** cover:

- extraction in five language styles (Telugu script, Hindi script, English, Telugu-English mix, Hinglish)
- native digits, number words and number traps
- negation, and the regression case "white ration card and no land"
- every scheme's rules and caveats, including the 8 Telangana schemes added later
- every scheme has an amount, steps in all three languages, and a source
- follow-up question selection
- letter drafting with blanks instead of invented details
- LLM output validation
- the HTTP API, including path-traversal protection
- a regression guard that keeps all 52 development utterances correct
- a translation check: every rule reason and document exists in Telugu and Hindi

## API

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/health` | Status, AI mode, scheme count, data date |
| `GET` | `/api/schemes` | Scheme catalogue (names, sources, dates) |
| `POST` | `/api/understand` | `{ text, lang, profile?, field? }` → extracted facts + read-back sentence |
| `POST` | `/api/evaluate` | `{ profile, lang, asked? }` → results per scheme + next question or spoken summary |
| `POST` | `/api/draft` | `{ schemeId, profile, lang }` → application letter text |

## Project structure

```
server/
  index.js     HTTP server and JSON API (Node built-ins only)
  extract.js   multilingual rule-based fact extractor
  rules.js     deterministic eligibility engine + next-question selection
  schemes.js   scheme catalogue: rules, quoted rule text, documents, sources, dates
  i18n.js      Telugu / Hindi / English phrases
  draft.js     application letter templates
  llm.js       optional Gemini extraction with strict validation and fallback
public/        web app: HTML, CSS, JS (no framework, no build step)
scripts/       accuracy.js: scores the extractor on labelled utterances
test/          node:test suite + labelled utterance sets (dev and held-out)
docs/          screenshots, ACCURACY.md
```

## Limitations and roadmap

**Known limitations**
- Speech recognition uses the browser's engine. Accuracy for rural accents varies, which is why key facts are always confirmed.
- The application tracker cannot fetch live status: government portals offer no public status API. It remembers what was applied for and points to the official status page.
- Spoken output depends on the voices installed on the device. If no Telugu voice exists, answers are shown as text.
- 15 schemes, scoped to Telangana. Data is compiled from public sources, not an official API.
- Not yet validated with rural users at scale.

**Next steps**
- Pilot with 10–20 beneficiaries in one Telangana mandal, with a local self-help group or NGO.
- Indian-language speech models (e.g. Bhashini or Sarvam) for better accuracy and natural Telugu voices.
- WhatsApp and phone-call (IVR) access for people without smartphones.
- More schemes, added only after their rules are verified against government orders.

---

<div align="center">

Built by **[Sameer Ahmed](https://github.com/sameer-sde)** during the Scaler × Wispr Flow hackathon, by voice with Wispr Flow and AI coding tools.

**Sarkari Saathi is an independent project, not affiliated with or endorsed by the Government of Telangana or the Government of India.** Results are preliminary guidance, not an official eligibility decision.

MIT License

</div>
