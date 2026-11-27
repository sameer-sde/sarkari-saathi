# Sarkari Saathi 🎙️

**Ask about government welfare schemes by speaking, in Telugu, Hindi or English.**

A widow in rural Telangana taps one button and says, in her own words:

> "naa husband last year chanipoyaru, naaku 52 yellu, tella ration card undi"
> (My husband died last year, I'm 52, I have a white ration card.)

Sarkari Saathi reads back what it understood ("Did you say you are 52?"), asks at most three short follow-up questions, then **tells her out loud, in her language** which schemes she likely qualifies for, **quotes the official rule behind each answer**, lists the documents to bring and where to apply, and drafts a short application letter.

Built for the Scaler × Wispr Flow hackathon "India Runs on Voice", theme: **Public infrastructure and civic services**.

---

## Run it (one command, no keys needed)

```bash
docker compose up --build
```

Open **http://localhost:3000** in **Google Chrome** (Chrome provides speech recognition for Telugu, Hindi and English). Allow microphone access and tap the mic.

- No API keys and no `.env` file are needed. The full core flow works in **rule-based mode**.
- No other browser? Use **"Type instead"** under the mic button. Everything else works the same.

### Optional environment variables

Copy `.env.example` to `.env` to enable them. The app starts and works without them.

| Variable | Required | What it does |
|---|---|---|
| `GEMINI_API_KEY` | No | Enables an LLM to help extract facts from messy speech. Eligibility is still decided by the rules engine. |
| `GEMINI_MODEL` | No | Model name, default `gemini-2.5-flash`. |
| `PORT` | No | Port inside the container, default `3000`. |

### Run tests

```bash
npm test        # Node's built-in test runner, no dependencies
```

24 tests cover extraction in five language styles (Telugu script, Hindi script, English, Telugu-English mix, Hinglish), native digits, negation, the eligibility rules, follow-up question selection, letter drafting, LLM output validation, and the HTTP API.

---

## How it works

```
 Voice (Chrome speech recognition: te-IN / hi-IN / en-IN)
        │  transcript
        ▼
 /api/understand ── rule-based extractor (Telugu / Hindi / English / code-mixed)
        │            + optional LLM, validated against an allow-list
        ▼
 Confirm screen ── every number is read back; wrong chips can be tapped away
        ▼
 /api/evaluate ─── deterministic rules engine over 8 schemes
        │            → likely / maybe / no, with the reason for each
        │            → picks the ONE question that unblocks the most schemes (max 3)
        ▼
 Results ───────── spoken summary + cards: reason, quoted rule, documents,
                   where to apply, source link, date checked
        ▼
 /api/draft ────── application letter in the user's language, unknowns left blank
```

**Design decisions**

- **The AI never decides eligibility.** Facts are extracted (by rules, optionally helped by an LLM); eligibility comes from explicit rules in `server/schemes.js`, each with the rule text it is based on. Every answer can be traced to a rule and a source.
- **"Likely", never "guaranteed".** Missing facts produce "maybe", and borderline cases are sent to MeeSeva instead of guessed.
- **Known policy caveats are encoded.** Example: Cheyutha old-age pension enrolment did not include new senior citizens in the 2026 drive, so that scheme is capped at "maybe" with an explanation.
- **Works with zero keys and zero npm dependencies.** Only Node.js built-ins are used, so `docker compose up` cannot fail on a package install.
- **Handles real-world speech.** It accepts code-mixed sentences, native-script digits (५२, ౫౨) and number words, and distinguishes "3 acres" or "8000 rupees" from an age. It also handles negation ("polam ledu", "zameen nahi"), silence (8-second timeout), low recognition confidence (asks to confirm), repeated mishearing (switches to big Yes/No/age-range buttons), and spoken language switching ("Telugu lo cheppandi", "Hindi mein bolo").
- **Privacy.** We store nothing: no database, no transcript logs. State lives in the browser tab and is cleared on "Start over". Note: speech-to-text is done by the browser's speech service (Chrome uses Google's servers), so audio leaves the device for that step. If `GEMINI_API_KEY` is set, the transcript is also sent to Google's Gemini API for extraction.
- **No silent failures.** A status strip shows whether speech input, voice output for the chosen language and AI extraction are available, and what the fallback is (typing, on-screen text, rule-based mode).

## Schemes covered (prototype data, checked 27 Nov 2026)

| Scheme | Level |
|---|---|
| Indira Gandhi National Widow Pension (NSAP) | Central |
| Indira Gandhi National Old Age Pension (NSAP) | Central |
| Indira Gandhi National Disability Pension (NSAP) | Central |
| Cheyutha Widow Pension (formerly Aasara) | Telangana |
| Cheyutha Old Age Pension (formerly Aasara) | Telangana |
| Cheyutha Disability Pension (formerly Aasara) | Telangana |
| PM-KISAN | Central |
| Ayushman Bharat PM-JAY | Central (age 70+ → likely; poor household → maybe, must be on beneficiary list) |

⚠️ Scheme rules change by government order. This is prototype data compiled from public sources; verify on the official portals linked in each result before relying on it.

## Project structure

```
server/
  index.js     HTTP server + API (Node built-ins only)
  extract.js   rule-based multilingual fact extractor
  rules.js     deterministic eligibility engine + next-question selection
  schemes.js   scheme catalogue: rules, quoted rule text, documents, sources
  i18n.js      Telugu / Hindi / English phrases
  draft.js     application letter templates
  llm.js       optional Gemini extraction with strict validation and fallback
public/        web app (HTML, CSS, JS; no build step)
test/          node:test suite
```

## Known limitations

- Speech recognition uses the browser's engine. Accuracy for rural accents varies, which is why numbers and key facts are always confirmed.
- Text-to-speech depends on the voices installed on the device. If no Telugu voice exists, the answer is shown as text.
- Scheme data covers 8 schemes and is scoped to Telangana.

## License

MIT
