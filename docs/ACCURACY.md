# Extractor accuracy

How well does Sarkari Saathi understand what people say, **without any API key** (rule-based mode)?

## Method

1. **Development set:** [`test/utterances.json`](../test/utterances.json), 52 realistic utterances across five styles (Telugu script, Telugu-English mix, Hindi script, Hinglish, English). Each is labelled with the facts it actually states. It deliberately includes traps: other people's ages ("my son is 25"), durations ("2 years ago"), land sizes and money ("3 acres", "8000 rupees"), negation ("polam ledu", "I don't have a disability"), and a widower ("my wife passed away").
2. The extractor was measured on this set, then **general** weaknesses were fixed (not one-off patches).
3. **Held-out set:** [`test/heldout.json`](../test/heldout.json), 20 **new** utterances written *after* those fixes and scored before any further change. This is the number we report.

**Scoring:** a fact counts as correct only if it is extracted with exactly the right value. Any fact extracted that was never said is a **false positive**. An utterance is "fully correct" only if every stated fact is right and there are no false positives. Scored fields: age, marital status, ration card, BPL, land ownership, occupation, disability.

Run it yourself:

```bash
npm run accuracy
```

## Results

| Set | When measured | Field accuracy | Fully correct | Wrong values | False positives |
|---|---|---|---|---|---|
| Development (52) | First run, before any fixes | 95.1% (116/122) | 86.5% (45/52) | 3 | 1 |
| **Held-out (20)** | **After dev fixes, before held-out fixes** | **91.5% (43/47)** | **80.0% (16/20)** | **0** | **0** |

**Key finding:** on unseen sentences, every error was a **missed** fact, never a wrong one and never an invented one. A missed fact is safe: the app asks a short follow-up question. A wrong fact could tell someone they qualify when they don't, and that never happened.

### What failed, and what was fixed

| Seen in | Failure | General fix |
|---|---|---|
| Dev | `गुज़र` (with nukta) not matched | Devanagari nukta normalised before matching |
| Dev | "mera beta 25 saal ka" → age 25 | Numbers next to son/daughter/child words are ignored |
| Dev | "chanipoyi 2 years ayindi" → age 2 | Durations ("ago", "ayindi", "pehle", "క్రితం") are ignored |
| Dev | "అరవై ఐదు" (65) missed | Telugu number words converted to digits |
| Dev | "My wife passed away" → married | "my wife" no longer implies married (could be a widower) |
| Dev | "I don't have a disability" → disabled | Negation handled for disability |
| Held-out | "మా వారు", "ayana", "पति की मृत्यु" missed | Respectful and formal words for husband / death added |
| Held-out | "గుడ్డి" (blind) missed | More Telugu disability words added |

After these fixes, both sets score 100%. Because they were then used for fixing, **we do not report those 100% figures as accuracy.** A regression test keeps the development set at 100% so future changes can't silently break it.

## Limitations

- The utterances were written by the developer to mimic real speech; they are not recordings of real users. Real speech-to-text output adds its own errors (handled in the app by always confirming facts).
- Hindi number words (e.g. "बावन" = 52) are not yet converted; in practice Chrome's speech recognition outputs digits.
- The next step is a test set built from real users' transcripts during the pilot.
