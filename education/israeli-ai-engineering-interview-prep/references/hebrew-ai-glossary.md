# Hebrew AI Glossary (HE / EN)

Compact glossary for AI engineering conversations in Israeli teams. Around 100 terms across 5 categories.

**Why compact**: ~90% of AI discussions in Israeli teams happen in mixed Hebrew + English, with most technical terms staying in English embedded in Hebrew sentences (e.g., "בוא נעשה brainstorm על ה-evals"). Trying to "fully translate" AI vocabulary is unnatural. This glossary covers the small set that does appear in Hebrew + the Hebrew verbs that wrap English nouns.

Format: **Hebrew** — *transliteration* — English term — short note on context

---

## Category 1: Core AI / ML Terms (often used in Hebrew)

- **בינה מלאכותית** — *bina melakhutit* — Artificial Intelligence — formal term; usually shortened to "AI" in speech
- **בינה מלאכותית יוצרת** — *bina melakhutit yotseret* — Generative AI / GenAI — formal; in practice people say "GenAI" or "ג'ן איי"
- **למידת מכונה** — *lemidat mekhona* — Machine Learning — formal term; ML in speech
- **למידה עמוקה** — *lemida amuka* — Deep Learning — used in academic / formal contexts
- **רשת נוירונים** — *reshet neyronim* — Neural Network — formal contexts; "neural net" in speech
- **מודל** — *model* — Model — same word in both languages
- **אימון** — *imun* — Training — "אימנו את המודל" = "we trained the model"
- **כיוונון עדין** — *kivnun adin* — Fine-tuning — formal; usually "fine-tuning" or "fine-tune" in speech
- **הסקה** — *hasaka* — Inference — uncommon; usually "inference" in speech
- **הזיה** — *haziya* — Hallucination — does get used in Hebrew, e.g., "המודל הוזה" = "the model hallucinated"
- **סוכן** — *sokhen* — Agent — used in Hebrew increasingly; "agentic" stays English
- **שיבוץ** — *shibutz* — Embedding — academic; usually "embedding" or "אמבדינג" in speech
- **אסימון** — *asimon* — Token — formal; usually "token" in speech

## Category 2: LLM-specific Terms

- **מודל שפה גדול** — *model safa gadol* — Large Language Model (LLM) — formal; usually "LLM" in speech
- **חלון הקשר** — *khalon hekhsher* — Context window — usually mixed: "ה-context window שלנו"
- **פרומפט** — *prompt* — Prompt — transliterated; "תכתוב לי prompt"
- **הנדסת פרומפטים** — *handasat promptim* — Prompt engineering — formal; usually "prompt engineering" in speech
- **טמפרטורה** — *temperatura* — Temperature — same word; "תוריד את הטמפרטורה ל-0"
- **שרשרת חשיבה** — *sharsheret khshiva* — Chain of Thought (CoT) — used in academic / formal contexts; "CoT" in speech
- **אחזור** — *ikhzur* — Retrieval — used in Hebrew: "אחזור מסמכים"
- **שליפה** — *shlifa* — Retrieval / fetching — alternative term, more colloquial

## Category 3: Eval & Quality

- **הערכה** — *ha'arakha* — Evaluation — used in Hebrew; "ה-eval" or "האוולים" in speech
- **מדדים** — *medadim* — Metrics — used in Hebrew commonly
- **איכות תשובה** — *eykhut tshuva* — Answer quality — used in Hebrew
- **רגרסיה** — *regresia* — Regression — same word; "תעשה regression tests"
- **קבוצת זהב** — *kvutsat zahav* — Golden set — academic; usually "golden set" in speech
- **דיוק** — *diyuk* — Precision / accuracy — used in Hebrew
- **כיסוי** — *kisuy* — Recall / coverage — used in Hebrew
- **כיול** — *kiyul* — Calibration — used in Hebrew: "המודל לא מכוייל"
- **קו בסיס** — *kav basis* — Baseline — used in Hebrew

## Category 4: Production / Operations

- **השהיה** — *hash'haya* — Latency — used in Hebrew: "ה-latency גבוהה" or "ההשהיה גבוהה"
- **עלות** — *alut* — Cost — used in Hebrew: "כמה זה עולה ב-tokens?"
- **תפוקה** — *tfuka* — Throughput — used in Hebrew
- **מטמון** — *matmon* — Cache — used in Hebrew: "תוסיף caching"
- **פרודקשן** — *production* — Production — transliterated
- **ניטור** — *nitur* — Monitoring — used in Hebrew
- **תצפית** — *tatsfit* — Observability — formal; usually "observability" in speech
- **אבחון** — *ivkhun* — Diagnostics / debugging — used in Hebrew
- **כשל** — *kashel* — Failure — used in Hebrew: "המודל נכשל על הקייס הזה"
- **חוסן** — *khosen* — Robustness / resilience — used in Hebrew
- **גיבוי** — *gibuy* — Backup / fallback — used in Hebrew
- **שדרוג** — *shidrug* — Upgrade — used in Hebrew, e.g. for model migration
- **גרסה** — *girsa* — Version — used in Hebrew: "גרסה חדשה של המודל"

## Category 5: Safety & Guardrails

- **הזרקת פרומפט** — *hazrakat prompt* — Prompt injection — formal; usually "prompt injection" in speech
- **פריצה** — *pritsa* — Jailbreak — used in Hebrew
- **מעקפים** — *ma'akafim* — Bypasses / workarounds — used in Hebrew
- **מידע אישי** — *meyda ishi* — PII / personal information — used in Hebrew
- **מסננים** — *misanenim* — Filters / content filters — used in Hebrew
- **הגנה** — *hagana* — Defense / protection — used in Hebrew
- **רעיל** — *ra'il* — Toxic — used in Hebrew for toxic content
- **חשיפה** — *khasifa* — Exposure — used in Hebrew for PII exposure, attack surface
- **הרעלה** — *har'ala* — Poisoning — used for data poisoning, prompt poisoning

---

## Hebrew verbs that wrap English AI nouns

In Israeli teams, you'll constantly hear Hebrew verbs taking English nouns as objects. This pattern is more important to internalize than the formal Hebrew translations:

- **לעשות retrieval** — *la'asot retrieval* — "do retrieval"
- **להריץ eval** — *leharits eval* — "run an eval"
- **לכייל prompt** — *lekhayel prompt* — "calibrate a prompt"
- **לבדוק regression** — *livdok regression* — "check for regression"
- **לדבג agent** — *ledabeg agent* — "debug an agent"
- **לאמן model** — *le'amen model* — "train a model"
- **לפנות ל-API** — *lifnot la-API* — "call the API"
- **להוריד latency** — *lehorid latency* — "reduce latency"
- **להעלות throughput** — *leha'alot throughput* — "increase throughput"
- **לחתוך tokens** — *lakhtokh tokens* — "trim tokens"
- **לקפסל** — *lekapsel* — "cap" (cap costs, cap tokens)
- **לעשות sanity** — *la'asot sanity* — "do a sanity check"
- **לעשות review** — *la'asot review* — "do a review"
- **לזרוק את זה ל-cache** — *lizrok et ze la-cache* — "throw it into the cache"
- **להריץ את זה ב-batch** — *leharits et ze be-batch* — "run it in batch"

---

## Realistic mixed sentences (what you'll actually hear)

- "תריץ eval על ה-golden set שלנו ותראה אם יש regression."
  *Run an eval on our golden set and see if there's regression.*

- "ה-latency של ה-retrieval גבוהה מדי, אני חושב שצריך לעבור ל-HNSW."
  *The retrieval latency is too high, I think we should switch to HNSW.*

- "בוא נחשב כמה זה יעלה לנו אם נעבור ל-Opus לכל הרצה."
  *Let's calculate how much it'll cost us if we switch to Opus for every run.*

- "המודל הוזה על הקייס הזה, צריך לעדכן את ה-system prompt."
  *The model is hallucinating on this case, we need to update the system prompt.*

- "ה-agent נכנס ל-loop אינסופי, צריך לשים cap על ה-steps."
  *The agent got into an infinite loop, we need to cap the steps.*

- "ה-prompt cache לא עוזר לנו כי ה-prefix משתנה בכל קריאה."
  *Prompt caching doesn't help us because the prefix changes on every call.*

---

## Cultural notes for AI interviews in Hebrew

1. **Ask at the start which language the interviewer prefers.** Most are fine with either; switching mid-interview is also fine.
2. **Don't force Hebrew translations of technical terms.** Saying "מודל שפה גדול" instead of "LLM" sounds stilted. The natural pattern is Hebrew syntax with English nouns.
3. **Read company materials in their original language.** Israeli AI startups' docs / blog posts / careers pages are usually in English. Hebrew-language Israeli AI content tends to be in Calcalist, Geektime, and TheMarker (business news, not technical depth).
4. **Hebrew-product questions are real.** Even if the interview is in English, expect "how would you make this work in Hebrew?" — see the Multilingual / Hebrew section of `ai-engineering-topics.md`.
5. **Slang to recognize**: "פרומפט מטופש" (*prompt metupash*) = "dumb prompt" (a non-optimized one); "מודל זריז" (*model zariz*) = "fast model" (cheaper tier); "להתעצל עם prompts" (*lehita'atsel im prompts*) = literally "to be lazy with prompts," meaning to over-rely on prompt engineering vs proper system design.
