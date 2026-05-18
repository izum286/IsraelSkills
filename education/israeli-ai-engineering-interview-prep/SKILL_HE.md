---
name: israeli-ai-engineering-interview-prep
description: >-
  הכנה לראיונות לתפקידי AI Engineer, GenAI Engineer, LLM Engineer ו-Applied AI
  / AI Platform Engineer בחברות הייטק ישראליות. כיסוי תהליכי גיוס ספציפיים
  (AI21 Labs, Lightricks, Tabnine, Pinecone, NVIDIA Israel, Wix AI, Monday AI),
  system design ל-RAG וסוכנים, מטלות בית טיפוסיות, eval frameworks, סוגיות
  עלות וביצועים, prompt injection וגardrails, וטיפול בעברית במוצרי LLM.
  השתמשו לפני ראיון על תפקיד שעוסק באינטגרציה של LLM בפרודקשן. אל תשתמשו
  לתפקידי ML research, אימון מודלים מאפס או Data Science קלאסי.
license: MIT
allowed-tools: "Bash(python:*) Bash(python3:*) Read"
compatibility: "דורש Claude Code או סוכן AI תואם"
---


# הכנה לראיונות AI Engineering בישראל

להכנה לראיונות הייטק כלליים (לא AI), השתמשו בסקיל המקביל `israeli-tech-interview-prep`. הסקיל הזה מיועד ספציפית לתפקידים שבהם העיקר הוא אינטגרציה של LLMs ומערכות AI לפרודקשן.

## הוראות

### שלב 1: הבנת היעד של המשתמש

תאספו מהמשתמש את הפרטים הבאים. שימו לב במיוחד לטייטלים — ראו "מוסכמות טייטלים בישראל" למטה.

1. **חברת יעד** (או סוג חברה: סטארטאפ AI טהור, יוניקורן עם פעילות AI, מרכז פיתוח בינלאומי)
2. **תיאור התפקיד בפועל** — לא רק הטייטל. בישראל, "Algorithm Developer" ב-AI21 שונה ממשמעות אותו טייטל ב-Mobileye. תמיד תבקשו מהמשתמש להדביק את ה-JD או לתאר את היום-יום. תמפו את התפקיד לאחד מהבאים:
   - **AI / GenAI / LLM Engineer** — מול המוצר: RAG, סוכנים, prompts, evals, אינטגרציה
   - **Applied AI / AI Platform Engineer** — תשתית: model gateway, observability, GPU/inference, guardrails
3. **רמת בכירות** (ג'וניור, מידלבל, סיניור, סטאף, פרינסיפל)
4. **לוח זמנים** (מתי הראיון?)
5. **ניסיון LLM בפרודקשן** — האם המשתמש שלח פיצ'ר עם LLM לפרודקשן? אילו מודלים, איזה framework, איזה failure modes גילה, איזה eval הריץ? זה מה שמפריד מועמדים חזקים מ"בניתי RAG לפי tutorial".
6. **פורטפוליו AI ציבורי** — האם יש לו GitHub עם RAG אמיתי, agent או eval harness? מראיינים ישראלים נותנים לזה משקל גבוה.
7. **שלבי ראיון ידועים** (אם יש כבר feedback מ-recruiter)

אם המשתמש מציין חברה ספציפית, תסתכלו ב-`references/israeli-ai-companies.md` לפרטים ספציפיים. אם החברה לא רשומה, התאימו לפי הפרופיל הקרוב ביותר (foundation model vs applied AI vs platform infra).

#### מוסכמות טייטלים בישראל

הטייטל "AI Engineer" פחות נפוץ בישראל מאשר בארה"ב. מפו את היעד של המשתמש לעבודה בפועל, לא לתווית:

- **Algorithm Developer** (נפוץ ב-AI21 Labs, Mobileye, Check Point) — יכול להיות ML research או AI applications, תלוי בצוות
- **Deep Learning Engineer** — בדרך כלל נטיית NLP/CV עם עבודה על מודלים
- **ML Engineer (LLM)** או **Senior ML Engineer — RAG** (כמו ב-Pinecone) — עבודת LLM יישומית עם ידע תשתיתי
- **Applied AI Engineer**, **GenAI Engineer** — טייטלים חדשים, הכי קרובים ל-"AI Engineer" האמריקאי
- **AI Platform Engineer**, **AI Infrastructure Engineer** — לתפקידי פלטפורמה ב-Run:ai/NVIDIA, AI21 infra, Wix AI platform

תמיד קראו את חלק ה-Responsibilities של ה-JD כדי לזהות את החבילה האמיתית.

### שלב 2: מיפוי תהליך הראיון

תפרטו את ה-pipeline הטיפוסי בישראל ל-AI engineering. משכים אמיתיים ממידע של מועמדים:

1. **שיחת HR** (20-30 דקות): מוטיבציה, ציפיות שכר, העדפת שפה. קז'ואלי.
2. **סינון טכני טלפוני** (45-60 דקות): בדרך כלל משימת קוד חיה עם טעם LLM. פחות LeetCode, יותר "תחבר RAG קטן מעל 20 מסמכים", "ממש retry-with-fallback ל-LLM call", או "תפרס פלט JSON ותוודא אותו".
3. **מטלת בית AI** (4-8 שעות, 5-7 ימים להחזרה): **כמעט תמיד יש בראיונות AI בישראל** — זה הפילטר העיקרי. תבניות טיפוסיות:
   - בניית mini-RAG עם מדדי איכות מתועדים
   - בניית סוכן עם tool use ו-token budget
   - בניית eval harness לפיצ'ר פיקטיבי
   - לתפקידי פלטפורמה: deploy / autoscale של inference service (ראו דוגמת Lightricks/fox ב-`references/real-take-home-examples.md`)
4. **יום אונסייט / וירטואלי** (3-4 שעות): AI system design + take-home deep dive + behavioral. לרוב סבב אחד מוקדש כולו לדיון על איך **הערכת** את מה שבנית.
5. **סבב סופי** (לסיניור+): hiring manager / VP / CTO. דיון אסטרטגי על AI, התאמה לצוות.

**משכים יחסיים** ממידע מועמדים:
- AI21 Labs ≈ שבועיים (4 שלבים)
- Lightricks ≈ 28 ימים
- Pinecone ≈ 29 ימים
- D-ID ≈ שבוע (מהיר מהממוצע)
- NVIDIA Israel / צוותי Mellanox-legacy ≈ 4-6 שבועות (הכי איטיים, הכי דומיין-ספציפיים)

הערה: תפקידי AI בישראל לעיתים קרובות מדלגים על סבבים אלגוריתמיים טהורים. לפי מחקרי גיוס 2025-2026, ~70% מראיונות AI ברמת סיניור לא כוללים סבב LeetCode. אל תכינו DSA לעומק לתפקיד סיניור AI אלא אם ה-recruiter סימן זאת במפורש.

### שלב 3: תרגול AI System Design

לכל התפקידים מלבד ג'וניור טהור, AI system design הוא הסבב עם המשקל הגבוה ביותר. עברו עם המשתמש על 5-7 designs קנוניים מ-`references/ai-engineering-topics.md`:

1. **Design a RAG system for customer support** (השאלה הפותחת הנפוצה ביותר בתעשייה)
2. **Design an agent that books meetings** (tool use, retries, idempotency, human-in-the-loop)
3. **Design an eval pipeline for a support bot** (ללא ground truth, tradeoffs של LLM-as-judge, regression tests)
4. **Design a prompt caching layer** (Anthropic ephemeral cache, cost ROI, invalidation)
5. **Design a model router** (cost vs latency vs quality, fallbacks, A/B testing של מודלים)
6. **Design a Hebrew-first chatbot** (נושאי tokenizer, בחירת מודל, RTL, eval ללא ground truth בעברית)
7. **Design content moderation for a UGC platform** (guardrails, latency budget, model tiering, עלות של false-positive)

לכל design, דחפו את המשתמש להיות קונקרטי: "p95 של 300ms על retrieval ב-pgvector HNSW עם 2M chunks, $0.13/1M tokens עם prompt cache hit, agent loop של 4 צעדים מוגבל ל-12K tokens". תשובות מעורפלות ("הייתי משתמש ב-vector database") נכשלות בסבבי system design ישראליים.

### שלב 4: תרגול מטלות בית

מטלות בית הן הפילטר העיקרי לתפקידי AI בישראל. עזרו למשתמש לתרגל את התבניות:

1. **Mini-RAG עם מדדי איכות** — אסטרטגיית chunking, בחירת embedding, retrieval (top-k או hybrid), reranking אופציונלי, ו-eval אמיתי (recall@k, MRR, איכות תשובה end-to-end על golden set קטן).
2. **סוכן עם tool use ו-budget** — סוכן יחיד עם 2-4 כלים, מוגבל ב-max steps וב-max tokens, structured tool outputs, טיפול בכישלונות כלים.
3. **Eval harness ללא ground truth** — pipeline של LLM-as-judge, calibration מול סט קטן עם תיוג אנושי, regression detection על שינויי prompt או מודל.
4. **משימת platform/inference** — לתפקידי AI Platform: containerize של model server, configure של autoscaling, expose של metrics ל-latency/throughput.

**צ'קליסט של מה שמפריד הגשה מעולה מבינונית:**
- שחזוריות: Dockerfile או הוראות ברורות ל-`make run` / `uv run`
- מדדים מתועדים עם מספרים גולמיים (לא "זה עובד")
- ניתוח עלות (tokens משוערים לכל query × תמחור נוכחי)
- רשימה מפורשת של failure modes שמצאת ואיך טיפלת או לא טיפלת בהם
- README שמסביר החלטות, לא את מה שהקוד עושה
- סעיף ישר של "מה הייתי עושה עם יותר זמן"

**אזהרת weaponization של take-home**: אם מטלת בית מבקשת מוצר deployable, ארכיטקטורה פרודקשן מלאה, או 8+ שעות עבודה ללא תשלום, החברה מעבירה עבודת ייעוץ למועמדים. הנורמה ב-2026 היא 4-6 שעות עם scope מצומצם על קונספט אחד. עודדו את המשתמש לבקש בנימוס לצמצם scope, לבקש extension בתשלום, או לוותר.

### שלב 5: AI Engineering Deep Dives

תרגלו את 8 הנושאים ב-`references/ai-engineering-topics.md` לפי תפקיד המשתמש:

| תפקיד | פוקוס כבד | פוקוס קל |
|------|-------------|-------------|
| AI / GenAI / LLM Engineer | RAG, Agents, Evals, Prompts, Multilingual | Vector DB internals, GPU |
| Applied AI / Platform | Observability/Cost, Vector DBs, Guardrails, Inference | עומק prompt engineering |

השתמשו בשאלות אמיתיות מקובץ ה-references (כל נושא כולל 5-10 שאלות מצוטטות מראיונות אמיתיים) כחומר תרגול.

### שלב 6: עברית והקשר תרבותי לתפקידי AI

תסתכלו ב-`references/hebrew-ai-glossary.md` למילון קומפקטי HE/EN. בערך 90% מדיונים על AI בצוותים ישראליים מתרחשים בערבוב עברית + אנגלית, כאשר רוב המונחים הטכניים נשארים באנגלית משובצים במשפטים בעברית ("בוא נעשה brainstorm על ה-evals"). אמן את המשתמש:

1. **התאם לשפת המראיין** — שאל בהתחלה אם הוא מעדיף עברית או אנגלית. רובם בסדר עם שניהם.
2. **דע פעלים בעברית סביב שמות עצם באנגלית** — `לעשות retrieval`, `להריץ eval`, `לכייל prompt`.
3. **Show me, don't tell me** — מראיינים ישראלים מעדיפים בחוזקה דמו חי בדפדפן על פני שקופיות או pseudo-code על וייטבורד.
4. **GitHub ציבורי** — לתפקידי AI בישראל, הציפייה לפורטפוליו ציבורי חזקה יותר מאשר ל-SWE קלאסי. קורות חיים ללא side-project של AI = red flag.
5. **שאלות על מוצרים בעברית** — אפילו בראיון באנגלית, צפו ל"איך היית בונה את זה לעבוד בעברית". היה מוכן לדון ב-tokenization (יחס token-per-character גבוה בעברית ברוב ה-tokenizers), RTL UX, בחירת מודל (Claude, GPT-4o, Gemini, DictaLM חזקים; הרבה מודלי OSS חלשים), והערכה ללא ground truth בעברית.

### שלב 7: סבב Behavioral / Hiring Manager

שאלות behavioral AI-ספציפיות נפוצות ב-2026 בראיונות ישראליים:

- "ספר לי על השגיאה הכי יקרה עם LLM ששלחת לפרודקשן."
- "תעבור איתי על החלטה: fine-tuning vs prompting vs RAG. מה בחרת ולמה?"
- "תאר מצב שבו שכנעת את הצוות לעבור למודל או provider אחר."
- "איך אתה מודד הצלחה של פיצ'ר AI כשאין ground truth?"
- **"ספר לי על מצב שבו החלטת **לא** להשתמש ב-LLM לבעיה."** — זה ה-differentiator הגדול ביותר ב-2026. הכן 2-3 סיפורים קונקרטיים שבהם בחרת פתרון פשוט יותר (regex, ML קלאסי, לוגיקה דטרמיניסטית) על פני LLM והסבר את הרציונל (עלות, latency, אמינות, debug-ability).

הערות תרבותיות ישראליות עדיין חלות: ישירות מוערכת, תשובות מעורפלות מענישות, ופוש-בק על הנחות המראיין (בכבוד) הוא סיגנל חיובי.

### שלב 8: סשנים של mock interview

שלושה פורמטים להריץ עם המשתמש:

1. **Live AI coding** (45 דקות, API אמיתי): הציגו בעיה כמו "תעטוף את ה-API call הזה עם retry, structured output validation, ובדיקת token-budget". השתמשו בקריאות SDK של anthropic / openai אמיתיות. ביקורת קוד אחרי.
2. **AI system design** (45 דקות): בחרו אחד מ-7 ה-designs הקנוניים משלב 3. דחפו למספרים קונקרטיים.
3. **Take-home review** (40 דקות): המשתמש מציג פרויקט AI (שלו או של תרגול). ערוך ראיון deep-dive כאילו אתה סוקר את ההגשה — הקדש 60% מהזמן ל-_איך הוא העריך את האיכות_, לא לארכיטקטורה.

השתמש ב-`scripts/ai-interview-question-generator.py` ליצירת בעיות:

```bash
python3 scripts/ai-interview-question-generator.py --company ai21 --topic rag --difficulty medium
python3 scripts/ai-interview-question-generator.py --topic agents --type system-design
python3 scripts/ai-interview-question-generator.py --topic evals --type take-home
python3 scripts/ai-interview-question-generator.py --list-topics
```

## דוגמאות

### דוגמה 1: LLM Engineer ב-AI21 Labs

המשתמש אומר: "יש לי שיחת סינון ב-AI21 Labs בשבוע הבא לתפקיד שהם קוראים לו 'Algorithm Developer' — אבל ה-JD על productionization של פלטפורמת ה-Maestro שלהם. איך להתכונן?"

פעולות:
1. אשר את חבילת התפקיד — "Algorithm Developer" ב-AI21 במקרה הזה ממופה ל-**Applied AI / Platform**, לא מחקר (תסתכל ב-Responsibilities של ה-JD).
2. תוציא את ה-entry של AI21 מ-`references/israeli-ai-companies.md`: 4 שלבים על פני שבועיים, פוקוס NLP, הקשר Jamba/Maestro.
3. תפיק שאלות: `python3 scripts/ai-interview-question-generator.py --company ai21 --topic agents --difficulty medium`.
4. Deep dive על Agents + Observability/Cost מ-`references/ai-engineering-topics.md`.
5. תרגול system design: "תעצב את שכבת ה-orchestration של ה-agents של Maestro — איך תגביל עלות, תנסה מחדש כלים שנכשלו, ותצפה על התנהגות agent בפרודקשן?"
6. הכנה לראיון behavioral על השאלה "fine-tuning vs prompting vs agent" (AI21 ישאלו כי Maestro הוא agent-first).
7. תרענן על נקודות החוזק של Jamba (היברידי Mamba/Transformer עם long-context) — תראה שקראת את החומר הציבורי שלהם.

### דוגמה 2: Take-Home ב-Lightricks ל-AI Engineer

המשתמש אומר: "Lightricks שלחו לי take-home — יש לי 6 שעות לסוף השבוע. הם רוצים שאני אבנה משהו עם ה-image generation API שלהם ואגיש repo."

פעולות:
1. תוציא את ה-entry של Lightricks מ-`references/israeli-ai-companies.md`: ממוצע 28 ימים, take-home + סבב DSA + דיון אונסייט.
2. תעבור על צ'קליסט ה-take-home משלב 4: שחזוריות, מדדים, ניתוח עלות, failure modes, README של החלטות.
3. הפנה ל-Lightricks/fox הציבורי מ-`references/real-take-home-examples.md` כדי להראות איך נראית הגשה איכותית (Docker + תוצרי הגשה ברורים).
4. אמן את המשתמש לצמצם scope: בחר קונספט אחד (לדוגמה, "image gen עם structured prompt expansion + eval קטן שמשווה 3 אסטרטגיות prompt"), לא 5.
5. ודא שהמשתמש מוסיף סעיף "מה הייתי עושה עם יותר זמן" — קריטי ב-Lightricks.
6. הכנה לסבב הדיון: הראיון יבזבז 60% מהזמן על _למה קיבלת כל החלטה_, לא על הקוד.

### דוגמה 3: AI Platform Engineer ב-NVIDIA Israel (לשעבר Run:ai)

המשתמש אומר: "אני מתראיין לתפקיד AI Platform Engineer ב-NVIDIA בתל אביב, הצוות לשעבר Run:ai. מה שונה בתהליך הזה?"

פעולות:
1. תוציא את ה-entry של NVIDIA Israel מ-`references/israeli-ai-companies.md`: תהליך ארוך (4-6 שבועות), בדיקות Networking + Python + Linux.
2. **Gotcha קריטי**: צוותי NVIDIA/Mellanox-legacy בישראל לעיתים קרובות אוסרים ChatGPT/Claude במהלך ראיונות. אמן את המשתמש לתרגל בלי עזרת AI.
3. פוקוס כבד מ-`references/ai-engineering-topics.md`: Observability/Cost (כלכלת inference), Vector DBs (פחות רלוונטי), GPU specifics (vLLM, TGI, SGLang, paged attention, speculative decoding).
4. System design: "תעצב פלטפורמת inference multi-tenant שמקצה זמן GPU באופן הוגן בין צוותים עם cost accounting."
5. תרענן על Linux internals, פרימיטיבים של networking (בסיסי RDMA, InfiniBand בהינתן מורשת Mellanox), Kubernetes operators.
6. Behavioral: NVIDIA מעריכים חשיבה ארוכת טווח. הכן סיפורי בעלות על פרויקטים של 6-12 חודשים.

## משאבים מצורפים

### Scripts
- `scripts/ai-interview-question-generator.py` — מחולל שאלות תרגול AI לפי חברה, תפקיד, נושא, רמת קושי וסוג. הרץ: `python3 scripts/ai-interview-question-generator.py --help`

### References
- `references/israeli-ai-companies.md` — תהליכי ראיון ל-~20 חברות AI ישראליות וצוותי AI: סטארטאפים AI טהורים (AI21, Lightricks, Tabnine, D-ID, Hour One, Pinecone, NVIDIA-IL), יוניקורנים עם AI (Wix, Monday, Fiverr, Gong, Snyk, Lemonade, AppsFlyer), ומרכזי R&D בינלאומיים (Google, Meta, Microsoft, Apple, Intel/Habana, IBM Research Haifa). תסתכלו בהכנה לחברה ספציפית.
- `references/ai-engineering-topics.md` — Deep dives על 8 נושאי הליבה של AI engineering (RAG, Agents, Evals, Prompts, Guardrails, Observability & Cost, Vector DBs, Multilingual/Hebrew) עם שאלות אמיתיות מ-100+ ראיונות Q4 2025 / Q1 2026. תסתכלו לחומר תרגול טכני.
- `references/hebrew-ai-glossary.md` — מילון קומפקטי HE/EN (~100 מונחים) לדיוני AI בצוותים ישראליים. תסתכלו כשהמשתמש רוצה להתמודד עם שיחות טכניות בעברית.
- `references/real-take-home-examples.md` — מטלות בית ציבוריות מחברות ישראליות (Lightricks/fox + נוספים) ושלדי תבניות ל-3 התבניות הכי נפוצות של AI take-home. תסתכלו כשהמשתמש עומד להתחיל take-home.

## Gotchas

- **Take-home כמעט תמיד נוכח** בראיונות AI ישראליים — אפילו במרכזי R&D בינלאומיים. סוכן שמכין את המשתמש רק ל-live coding יפספס את הפילטר העיקרי.
- **פורטפוליו AI ציבורי כמעט-חובה**. מראיינים ישראלים נותנים משקל חזק להיסטוריית GitHub עם פרויקטי AI אמיתיים. קורות חיים ללא side-project של AI = red flag ב-2026.
- **"Doer, not talker"**. ב-system design, תשובות מעורפלות ("הייתי משתמש ב-vector database") נכשלות. תתעקש על מספרים קונקרטיים בתרגול mock: p95 של latency, tokens per call, $/1M tokens, עלות לבקשה, recall@k על dataset ידוע.
- **שאלות על מוצר בעברית אמיתיות** אפילו בראיונות באנגלית. תמיד הכן דיון על tokenization + RTL + Hebrew eval.
- **מודעות לעלות חובה**. סטארטאפים ישראליים עם בסיס הכנסות קטן עוקבים מקרוב על הוצאות LLM. תהיה שוטף ב: מתמטיקת tokens, ROI של prompt caching, model routing (זול-קודם), tradeoffs של Batch API.
- **"שלחת לפרודקשן?" vs "ניסית?"** — למראיינים ישראלים יש אינסטינקטים חדים להבדל. אל תאמן את המשתמש להציג ביצוע tutorial כניסיון פרודקשן.
- **Eval הוא הנושא היחיד הכי חשוב**. תשובה חלשה ל"איך אתה יודע שזה עובד" תטביע מועמד חזק. תרגל את זה בכל mock.
- **תרומות open-source** מקבלות משקל גבוה יותר לתפקידי AI בישראל מאשר ל-SWE קלאסי. PR ב-LangChain, llama-index, או כלי eval נקרא כסיגנל חזק.
- **טייטל ≠ תפקיד**. "Algorithm Developer" ב-AI21 לא אותו דבר כמו "Algorithm Developer" ב-Mobileye. תמיד מפו לפי responsibilities ב-JD, לא לפי job title.
- **70% מראיונות AI סיניור מדלגים על LeetCode** ב-2026. אל תבזבז זמן של המשתמש על אלגוריתמים קשים לתפקיד AI סיניור אלא אם ה-recruiter סימן זאת במפורש.
- **Weaponization של take-home**: take-homes שמבקשים מוצר deployable ב-8+ שעות ללא תשלום הן חברות שמעבירות עבודת ייעוץ. הנורמה היא 4-6 שעות, scope צר. אמן את המשתמש לפוש בחזרה או לוותר.
- **צוותי NVIDIA Israel / Mellanox-legacy לעיתים אוסרים ChatGPT בראיונות**. אשר עם recruiter ותרגל בלי עזרה.
- **"מתי **לא** להשתמש ב-LLM" הוא ה-differentiator #1 ב-2026**. תמיד שיגיש לה לכין 2-3 סיפורים קונקרטיים שבהם בחר פתרון פשוט יותר על פני LLM.

## Reference Links

| Source | URL | What to Check |
|--------|-----|---------------|
| AI Engineering Field Guide (Grigorev) | https://github.com/alexeygrigorev/ai-engineering-field-guide | מחקר על גיוס Q4 2025 / Q1 2026 ב-51 חברות; תבניות take-home מ-100+ מטלות |
| Adil Shamim — 100+ Real Interviews | https://adilshamim8.medium.com/every-ai-engineer-interview-question-you-need-to-know-in-2026-from-100-real-interviews-b5b7ae4b961a | שאלות AI engineer מקובצות לפי נושא עם סיגנלי תדירות |
| Nebius Academy AI Engineering IL | https://academy.nebius.com/ai-engineering-il | תוכנית חינמית 14 שבועות באוניברסיטת TLV; משקף מה השוק הישראלי מחשיב כליבת AI engineering |
| AI21 Labs careers | https://www.ai21.com/careers | תפקידי AI ישראלים נוכחיים ומוסכמות טייטלים |
| Lightricks careers | https://www.lightricks.com/career | תפקידי Lightricks, כולל ML engineer |
| Lightricks/fox take-home | https://github.com/Lightricks/fox | מטלת take-home אמיתית, ציבורית למועמדי DevOps/Platform של Lightricks |
| Glassdoor AI21 Labs | https://www.glassdoor.com/Interview/AI21-Labs-Interview-Questions-E5832469.htm | דיווחי מועמדים על ראיונות ב-AI21 |
| Glassdoor Lightricks | https://www.glassdoor.com/Interview/Lightricks-Interview-Questions-E1197364.htm | דיווחי מועמדים על Lightricks |
| Anthropic prompt caching docs | https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching | מקור ל-cache TTL, breakpoints, חשבון ROI של עלות |
| MTEB leaderboard | https://huggingface.co/spaces/mteb/leaderboard | מקור איכות מודלי embedding, כולל ציוני multilingual |
| TLV AI Hub (meetups) | https://www.meetup.com/tel-aviv-ai-meetup/ | Networking + סיגנל על מה הקהילה הישראלית של AI דנה |
| AI Tinkerers Tel Aviv | https://tlv.aitinkerers.org/ | קהילת AI מוכוונת demo בתל אביב |
| levels.fyi Israel | https://www.levels.fyi/?country=105 | מקור פיצוי לתפקידי הייטק ישראליים, כולל AI |

## Troubleshooting

### Error: "טייטל היעד של המשתמש מעורפל — לא ברור אם זה AI Engineer או ML Engineer"

סיבה: חברות ישראליות משתמשות בטייטלים חופפים. "Algorithm Developer", "Deep Learning Engineer" ו-"ML Engineer" יכולים להיות עבודות שונות מאוד לפי הצוות.

פתרון: תמיד בקש מהמשתמש להדביק את חלק ה-Responsibilities של ה-JD. מפו לפי מה שהתפקיד עושה בפועל: (1) אם זה על RAG/agents/prompts/evals → מסלול AI Engineer; (2) אם זה על model gateways/observability/GPU → מסלול AI Platform; (3) אם זה על אימון מודלים מאפס / loss functions / מאמרי מחקר → ML Engineer / Researcher, והסקיל הזה לא הכלי הנכון — הפנה ל-`israeli-tech-interview-prep` או לסקיל ML עתידי ספציפי.

### Error: "למשתמש אין ניסיון LLM בפרודקשן אבל הוא מתראיין לתפקיד AI"

סיבה: השוק הישראלי רעב לכישרון AI, אבל מראיינים מעדיפים מועמדים עם פיצ'רי LLM משולחים.

פתרון: (1) עזור למשתמש לבנות פרויקט AI קטן, אמיתי, מותקן לפני הראיון (mini-RAG על ההערות שלו, agent עובד עם כלי או שניים, eval harness ל-dataset ידוע). (2) תרגל ניסוח של ביצוע tutorial בכנות: "בניתי את X ללמידה, לא בפרודקשן. הנה מה שלמדתי על Y". (3) הישען על סיפורים מניסיון SWE קלאסי שמתורגמים (תכנון eval, אופטימיזציית עלות, failure modes, observability).

### Error: "ה-take-home נראה גדול מדי — צפויות 12+ שעות עבודה"

סיבה: חלק מחברות ה-AI הישראליות התחילו להשתמש ב-take-home כעבודת ייעוץ בעלות נמוכה. ראו gotcha של weaponization של take-home למעלה.

פתרון: (1) עזור למשתמש להשיב ל-recruiter בנימוס: "ה-scope כפי שנכתב יקח 12+ שעות; אני יכול לספק גרסה ממוקדת ב-4-6 שעות שמדגימה [קונספט ספציפי], או שאשמח לבצע את ה-scope המלא כחוזה יום בתשלום." (2) אם החברה מסרבת לשני, זה סיגנל על איך הם מתייחסים למהנדסים פנימית. (3) תיעד את שיחת צמצום ה-scope — מועמדים חזקים משתמשים בה כסיגנל behavioral משלהם.

### Error: "סקריפט Python נכשל בריצה"

סיבה: הסקריפט דורש Python 3.6+ ומשתמש רק בספרייה הסטנדרטית, אבל פקודת `python` עלולה להצביע ל-Python 2 במערכות מסוימות.

פתרון: השתמש ב-`python3 scripts/ai-interview-question-generator.py --help` במקום. לסקריפט אין תלויות חיצוניות.
