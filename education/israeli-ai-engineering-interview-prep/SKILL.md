---
name: israeli-ai-engineering-interview-prep
description: Prepare for AI Engineer, GenAI Engineer, LLM Engineer, and Applied AI / AI Platform Engineer interviews at Israeli tech companies. Covers company-specific processes (AI21 Labs, Lightricks, Tabnine, Pinecone, NVIDIA Israel, Wix AI, Monday AI), system design for RAG and agents, typical take-home assignments, eval frameworks, cost and latency optimization, prompt injection and guardrails, and Hebrew-language considerations in LLM products. Use before interviewing for a role focused on integrating LLMs into production. Do NOT use for ML research, model training from scratch, or classical Data Science roles.
license: MIT
allowed-tools: Bash(python:*) Bash(python3:*) Read
compatibility: Requires Claude Code or compatible AI coding agent
---


# Israeli AI Engineering Interview Prep

For general (non-AI) Israeli tech interview preparation, see the companion skill `israeli-tech-interview-prep`. This skill is specifically for roles where the primary work is integrating LLMs and AI systems into production.

## Instructions

### Step 1: Understand the User's Target

Gather these details from the user. Be especially careful about role titles — see "Title conventions in Israel" below.

1. **Target company** (or company type: pure-play AI startup, AI-forward unicorn, multinational R&D)
2. **Actual role description** — not just the title. In Israel, "Algorithm Developer" at AI21 means something different than at Mobileye. Always ask the user to paste the JD or describe the day-to-day. Map their target to one of:
   - **AI / GenAI / LLM Engineer** — product-facing: RAG, agents, prompts, evals, integration
   - **Applied AI / AI Platform Engineer** — infrastructure: model gateway, observability, GPU/inference, guardrails
3. **Seniority level** (Junior, Mid, Senior, Staff, Principal)
4. **Timeline** (when is the interview?)
5. **Production LLM experience** — Have they shipped a feature using an LLM? Which models, which framework, what failure modes did they hit, what eval did they run? This separates strong candidates from "I built a tutorial RAG."
6. **Public AI portfolio** — Do they have a GitHub repo with a real RAG, agent, or eval harness? Israeli interviewers strongly weight this.
7. **Known interview stages** (if the user already has recruiter feedback)

If a specific company is named, consult `references/israeli-ai-companies.md` for company-specific interview details. If the company is not listed, match by closest comparable profile (foundation model vs applied AI vs platform infra).

#### Title conventions in Israel

The title "AI Engineer" is less common in Israel than in the US. Map the user's target to the actual work, not the label:

- **Algorithm Developer** (common at AI21 Labs, Mobileye, Check Point) — can mean either ML research or AI applications depending on team
- **Deep Learning Engineer** — usually NLP/CV-leaning with model work
- **ML Engineer (LLM)** or **Senior ML Engineer — RAG** (Pinecone-style) — applied LLM work with infra knowledge
- **Applied AI Engineer**, **GenAI Engineer** — growing titles, closest to US "AI Engineer"
- **AI Platform Engineer**, **AI Infrastructure Engineer** — for platform work at Run:ai/NVIDIA, AI21 infra, Wix AI platform

Always read the JD's "Responsibilities" section to identify which bucket the role actually sits in.

### Step 2: Map the Interview Process

Outline the typical Israeli AI-engineering pipeline. Real durations from candidate-reported data:

1. **HR phone screen** (20-30 minutes): Motivation, salary, English/Hebrew preference. Casual.
2. **Technical phone screen** (45-60 minutes): Usually a live LLM-flavored coding task on a shared editor. Less LeetCode, more "wire up a small RAG over these 20 docs," "implement retry-with-fallback for an LLM call," or "parse this JSON output and validate it."
3. **AI take-home assignment** (4-8 hours, 5-7 days to return): **Almost always present in Israeli AI interviews** — this is the main filter. Typical patterns:
   - Build a mini-RAG with documented quality metrics
   - Build an agent with tool use and a token budget
   - Build an eval harness for a fictional product feature
   - For platform roles: deploy / autoscale an inference service (see Lightricks/fox example in `references/real-take-home-examples.md`)
4. **Onsite / virtual day** (3-4 hours): AI system design round + take-home deep dive + behavioral. Often 1 round dedicated entirely to discussing _how you evaluated_ what you built.
5. **Final round** (Senior+): Hiring manager / VP / CTO. Strategic AI discussion, team fit.

**Reference timelines** from candidate data:
- AI21 Labs ≈ 2 weeks (4 stages)
- Lightricks ≈ 28 days
- Pinecone ≈ 29 days
- D-ID ≈ 1 week (faster than average)
- NVIDIA Israel / Mellanox-legacy teams ≈ 4-6 weeks (slowest, most domain-specific)

Note: Israeli AI roles often skip pure-algorithmic rounds. Per 2025-2026 hiring research, ~70% of senior-level AI interviews contain no LeetCode-style puzzle. Do not over-prepare DSA for senior roles unless the recruiter explicitly flags it.

### Step 3: Practice AI System Design

For all but pure-junior roles, AI system design is the most heavily weighted round. Walk the user through 5-7 canonical designs from `references/ai-engineering-topics.md`:

1. **Design a RAG system for customer support** (most common opening question across the industry)
2. **Design an agent that books meetings** (tool use, retries, idempotency, human-in-the-loop)
3. **Design an eval pipeline for a support bot** (no ground truth, LLM-as-judge tradeoffs, regression tests)
4. **Design a prompt caching layer** (Anthropic ephemeral cache, cost ROI, invalidation)
5. **Design a model router** (cost vs latency vs quality, fallbacks, A/B testing models)
6. **Design a Hebrew-first chatbot** (tokenizer concerns, model choice, RTL handling, evaluation without Hebrew ground truth)
7. **Design content moderation for a UGC platform** (guardrails, latency budget, model tiering, false-positive cost)

For each design, push the user to be concrete: "300ms p95 retrieval on pgvector HNSW with 2M chunks, $0.13/1M tokens with prompt cache hit, 4-step agent loop bounded at 12K tokens." Vague answers ("I'd use a vector database") fail Israeli system design rounds.

### Step 4: Practice Take-Home Assignments

Take-homes are the main filter for Israeli AI roles. Help the user practice these patterns:

1. **Mini-RAG with quality metrics** — chunking strategy, embedding choice, retrieval (top-k or hybrid), reranking optional, and a real eval (recall@k, MRR, end-to-end answer quality on a small golden set).
2. **Agent with tool use and budget** — single agent with 2-4 tools, bounded by max steps and max tokens, structured tool outputs, error handling on tool failures.
3. **Eval harness without ground truth** — LLM-as-judge pipeline, calibration against a small human-labeled set, regression detection on prompt or model changes.
4. **Platform/inference task** — for AI Platform roles: containerize a model server, configure autoscaling, expose latency/throughput metrics.

**Checklist of what separates a top take-home submission:**
- Reproducibility: Dockerfile or clear `make run` / `uv run` instructions
- Documented metrics with raw numbers (not "it works")
- Cost analysis (estimated tokens per query × current pricing)
- Explicit list of failure modes you found and how you handled or didn't handle them
- README that explains decisions, not what the code does
- Honest "what I would do with more time" section

**Take-home weaponization warning**: If a take-home asks for a deployable product, full production architecture, or 8+ hours of work without compensation, this is the company offloading consulting work onto candidates. Norm in 2026 is 4-6 hours with a tight scope on one concept. Encourage the user to politely scope down, ask for paid extension, or pass.

### Step 5: AI Engineering Deep Dives

Drill the 8 topics in `references/ai-engineering-topics.md` based on the user's role:

| Role | Heavy focus | Light focus |
|------|-------------|-------------|
| AI / GenAI / LLM Engineer | RAG, Agents, Evals, Prompts, Multilingual | Vector DB internals, GPU |
| Applied AI / Platform | Observability/Cost, Vector DBs, Guardrails, Inference | Prompt engineering depth |

Use real questions from the references file (each topic has 5-10 quoted from real interviews) as drill material.

### Step 6: Hebrew & Cultural Context for AI Roles

Consult `references/hebrew-ai-glossary.md` for the compact HE/EN glossary. Around 90% of AI discussions in Israeli teams happen in mixed Hebrew + English, with most technical terms staying in English embedded in Hebrew sentences ("בוא נעשה brainstorm על ה-evals"). Coach the user to:

1. **Match the interviewer's language** — ask at the start if they prefer Hebrew or English. Most are fine with either.
2. **Know Hebrew verbs around English nouns** — `לעשות retrieval`, `להריץ eval`, `לכייל prompt`.
3. **Show me, don't tell me** — Israeli interviewers strongly prefer a live demo in a browser over slides or pseudo-code on a whiteboard.
4. **Public GitHub** — for AI roles in Israel, the expectation of a public AI portfolio is stronger than for classical SWE roles. A resume without any AI side-project is a red flag.
5. **Hebrew-product questions** — even in an English-language interview, expect "how would you make this work in Hebrew." Be ready to discuss tokenization (Hebrew has high token-per-character ratios in most tokenizers), RTL UX, model choice (Claude, GPT-4o, Gemini, DictaLM are strong; many OSS models are weak), and evaluation without Hebrew ground truth.

### Step 7: Behavioral / Hiring-Manager Round

AI-specific behavioral questions common in 2026 Israeli interviews:

- "Tell me about the most expensive LLM mistake you've shipped to production."
- "Walk me through a decision: fine-tuning vs. prompting vs. RAG. What did you pick, and why?"
- "Describe a time you convinced your team to switch model or provider."
- "How do you measure success for an AI feature when there's no ground truth?"
- **"Tell me about a time you decided NOT to use an LLM for a problem."** — This is the single biggest differentiator in 2026. Prepare 2-3 concrete stories where you chose a simpler solution (regex, classical ML, deterministic logic) over an LLM and explain the reasoning (cost, latency, reliability, debuggability).

Israeli cultural notes still apply: directness is valued, hand-wavy answers are penalized, and pushing back on the interviewer's premise (respectfully) is a positive signal.

### Step 8: Run Mock Interview Sessions

Three formats to run with the user:

1. **Live AI coding** (45 min, real API): Present a problem like "wrap this API call with retry, structured output validation, and a token-budget check." Use real anthropic / openai SDK calls. Review the code after.
2. **AI system design** (45 min): Pick one of the 7 canonical designs from Step 3. Push for concrete numbers.
3. **Take-home review** (40 min): User shares an AI project (their own or a practice one). Conduct a deep-dive interview as if reviewing their submission — focus 60% of the time on _how they evaluated quality_, not on the architecture.

Use `scripts/ai-interview-question-generator.py` to seed problems:

```bash
python3 scripts/ai-interview-question-generator.py --company ai21 --topic rag --difficulty medium
python3 scripts/ai-interview-question-generator.py --topic agents --type system-design
python3 scripts/ai-interview-question-generator.py --topic evals --type take-home
python3 scripts/ai-interview-question-generator.py --list-topics
```

## Examples

### Example 1: LLM Engineer at AI21 Labs

User says: "I have a phone screen at AI21 Labs next week for what they're calling 'Algorithm Developer' — but the JD is about productionizing their Maestro agent platform. How do I prepare?"

Actions:
1. Confirm the role bucket — "Algorithm Developer" at AI21 in this case maps to **Applied AI / Platform**, not research (look at the JD's responsibilities section).
2. Pull AI21 entry from `references/israeli-ai-companies.md`: 4 stages over ~2 weeks, NLP focus, Jamba/Maestro context.
3. Generate questions: `python3 scripts/ai-interview-question-generator.py --company ai21 --topic agents --difficulty medium`.
4. Deep dive on Agents + Observability/Cost topics from `references/ai-engineering-topics.md`.
5. System design practice: "Design Maestro's agent orchestration layer — how do you bound cost, retry failed tools, and observe production agent behavior?"
6. Behavioral prep on the "fine-tuning vs prompting vs agent" question (AI21 will care because Maestro is agent-first).
7. Brush up on Jamba's strengths (long-context Mamba/Transformer hybrid) — show you've read their public material.

### Example 2: AI Engineer Take-Home at Lightricks

User says: "Lightricks sent me a take-home — I have 6 hours over the weekend. They want me to build something with their image generation API and submit a repo."

Actions:
1. Pull Lightricks entry from `references/israeli-ai-companies.md`: average 28 days, take-home + DSA round + onsite discussion.
2. Walk through the take-home checklist from Step 4: reproducibility, metrics, cost analysis, failure modes, decision README.
3. Reference the public Lightricks/fox example from `references/real-take-home-examples.md` to show what shipping quality looks like (Docker + clear deliverables).
4. Coach the user to scope tight: pick ONE concept (e.g., "image gen with structured prompt expansion + a small eval comparing 3 prompt strategies"), not 5.
5. Verify the user adds a "what I'd do with more time" section — this is critical at Lightricks.
6. Prep for the discussion round: the interview will spend 60% of time on _why you made each decision_, not the code itself.

### Example 3: AI Platform Engineer at NVIDIA Israel (formerly Run:ai)

User says: "I'm interviewing for AI Platform Engineer at NVIDIA in Tel Aviv, the team is ex-Run:ai. What's different about this process?"

Actions:
1. Pull NVIDIA Israel entry from `references/israeli-ai-companies.md`: long process (4-6 weeks), Networking + Python + Linux testing.
2. **Critical gotcha**: NVIDIA/Mellanox-legacy teams in Israel often prohibit ChatGPT/Claude during interviews. Coach the user to practice without AI assistance.
3. Heavy focus from `references/ai-engineering-topics.md`: Observability/Cost (inference economics), Vector DBs (less relevant), GPU specifics (vLLM, TGI, SGLang, paged attention, speculative decoding).
4. System design: "Design a multi-tenant inference platform that fairly allocates GPU time across teams with cost accounting."
5. Brush up on Linux internals, networking primitives (RDMA, InfiniBand basics given Mellanox heritage), Kubernetes operators.
6. Behavioral: NVIDIA values long-horizon thinking. Prep stories showing 6-12 month project ownership.

## Bundled Resources

### Scripts
- `scripts/ai-interview-question-generator.py` — Generate practice AI interview questions by company, role, topic, difficulty, and type. Run: `python3 scripts/ai-interview-question-generator.py --help`

### References
- `references/israeli-ai-companies.md` — Interview processes for ~20 Israeli AI companies and AI teams: pure-play AI startups (AI21, Lightricks, Tabnine, D-ID, Hour One, Pinecone, NVIDIA-IL), AI-forward unicorns (Wix, Monday, Fiverr, Gong, Snyk, Lemonade, AppsFlyer), and multinational AI R&D centers (Google, Meta, Microsoft, Apple, Intel/Habana, IBM Research Haifa). Consult when preparing for a specific company.
- `references/ai-engineering-topics.md` — Deep dives on 8 core AI engineering topics (RAG, Agents, Evals, Prompts, Guardrails, Observability & Cost, Vector DBs, Multilingual/Hebrew) with real interview questions from 100+ Q4 2025 / Q1 2026 interviews. Consult for technical drill material.
- `references/hebrew-ai-glossary.md` — Compact HE/EN glossary (~100 terms) for AI discussions in Israeli teams. Consult when the user wants to handle Hebrew-language technical conversations.
- `references/real-take-home-examples.md` — Public take-home assignments from Israeli companies (Lightricks/fox + others) and template skeletons for the 3 most common AI take-home patterns. Consult when the user is about to start a take-home.

## Gotchas

- **Take-home is almost always present** in Israeli AI interviews — even at multinational R&D centers. Agents prepping the user only for live coding will miss the main filter.
- **Public AI portfolio is near-required**. Israeli interviewers strongly weight GitHub history with real AI projects. A resume without any AI side-project is a red flag in 2026.
- **"Doer, not talker"**. On system design, hand-wavy answers ("I'd use a vector database") fail. Insist on concrete numbers in mock practice: latency p95, tokens per call, $/1M tokens, cost per request, recall@k on a known dataset.
- **Hebrew-product questions are real** even in English-language interviews. Always prep tokenization + RTL + Hebrew eval discussion.
- **Cost awareness is mandatory**. Israeli startups have small revenue bases and watch LLM spend closely. Be fluent in: token math, prompt caching ROI, model routing (cheap-first), batch API tradeoffs.
- **"Have you shipped?" vs. "have you tried?"** — Israeli interviewers have sharp instincts for the difference. Do not coach the user to present tutorial-following as production experience.
- **Eval is the most important single topic**. A weak answer to "how do you know it's working" will sink an otherwise strong candidate. Drill this in every mock.
- **Open-source contributions** are weighted higher for AI roles in Israel than for classical SWE. A PR in LangChain, llama-index, or an eval tool reads as a strong signal.
- **Title ≠ role**. "Algorithm Developer" at AI21 is not the same as "Algorithm Developer" at Mobileye. Always map by JD responsibilities, not job title.
- **70% of senior AI interviews skip LeetCode** in 2026. Do not waste user's time on hard algorithms for senior AI roles unless recruiter explicitly flags it.
- **Take-home weaponization**: take-homes that ask for deployable product in 8+ hours without pay are companies offloading consulting work. Norm is 4-6 hours, tight scope. Coach the user to push back or pass.
- **NVIDIA Israel / Mellanox-legacy teams sometimes prohibit ChatGPT in interviews**. Confirm with recruiter and practice unaided.
- **"When NOT to use an LLM" is the #1 differentiator in 2026**. Always have the user prepare 2-3 concrete stories where they chose a simpler solution over an LLM.

## Reference Links

| Source | URL | What to Check |
|--------|-----|---------------|
| AI Engineering Field Guide (Grigorev) | https://github.com/alexeygrigorev/ai-engineering-field-guide | Research into Q4 2025 / Q1 2026 hiring across 51 companies; take-home patterns from 100+ assignments |
| Adil Shamim — 100+ Real Interviews | https://adilshamim8.medium.com/every-ai-engineer-interview-question-you-need-to-know-in-2026-from-100-real-interviews-b5b7ae4b961a | Aggregated AI engineer questions by topic with frequency signals |
| Nebius Academy AI Engineering IL | https://academy.nebius.com/ai-engineering-il | Free 14-week program at TLV University; reflects what Israeli market considers core AI engineering skills |
| AI21 Labs careers | https://www.ai21.com/careers | Current Israeli AI roles and title conventions |
| Lightricks careers | https://www.lightricks.com/career | Lightricks roles, including ML engineer postings |
| Lightricks/fox take-home | https://github.com/Lightricks/fox | A public, real take-home assignment for Lightricks DevOps/Platform candidates |
| Glassdoor AI21 Labs | https://www.glassdoor.com/Interview/AI21-Labs-Interview-Questions-E5832469.htm | Candidate-reported interview experiences at AI21 |
| Glassdoor Lightricks | https://www.glassdoor.com/Interview/Lightricks-Interview-Questions-E1197364.htm | Candidate-reported Lightricks interview experiences |
| Anthropic prompt caching docs | https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching | Reference for cache TTL, breakpoints, cost ROI math |
| MTEB leaderboard | https://huggingface.co/spaces/mteb/leaderboard | Embedding model quality reference, including multilingual scores |
| TLV AI Hub (meetups) | https://www.meetup.com/tel-aviv-ai-meetup/ | Networking + signal for what Israeli AI community discusses |
| AI Tinkerers Tel Aviv | https://tlv.aitinkerers.org/ | Demo-driven AI community in Tel Aviv |
| levels.fyi Israel | https://www.levels.fyi/?country=105 | Compensation reference for Israeli tech roles, including AI |

## Troubleshooting

### Error: "The user's target role title is ambiguous — I can't tell if it's AI Engineer or ML Engineer"

Cause: Israeli companies use overlapping titles. "Algorithm Developer," "Deep Learning Engineer," and "ML Engineer" can mean very different jobs depending on team.

Solution: Always ask the user to paste the JD's Responsibilities section. Map by what the role actually does: (1) if it's about RAG/agents/prompts/evals → AI Engineer track; (2) if it's about model gateways/observability/GPU → AI Platform track; (3) if it's about training models from scratch / loss functions / research papers → ML Engineer / Researcher, and this skill is NOT the right tool — redirect to `israeli-tech-interview-prep` or a future ML-specific skill.

### Error: "The user has no production LLM experience but is interviewing for an AI role"

Cause: The Israeli market is hungry for AI talent, but interviewers strongly prefer candidates with shipped LLM features.

Solution: (1) Help the user build a small, real, deployed AI project before the interview (mini-RAG over their own notes, a working agent with one or two tools, an eval harness for a known dataset). (2) Practice articulating tutorial-following honestly: "I've built X for learning, not in production. Here's what I learned about Y." (3) Lean into stories from classical SWE experience that translate (eval design, cost optimization, failure modes, observability).

### Error: "The take-home seems too large — 12+ hours of work expected"

Cause: Some Israeli AI companies have started using take-homes as low-cost consulting work. See the take-home weaponization gotcha above.

Solution: (1) Help the user reply to the recruiter politely: "The scope as written would take 12+ hours; I can deliver a focused version in 4-6 hours that demonstrates [specific concept], or I'm happy to do the full scope as a paid 1-day contract." (2) If the company refuses both, that's a signal about how they treat engineers internally. (3) Document the scope-reduction conversation — strong candidates use it as a behavioral signal of their own.

### Error: "Python script fails to run"

Cause: The script requires Python 3.6+ and uses only the standard library, but the `python` command may point to Python 2 on some systems.

Solution: Use `python3 scripts/ai-interview-question-generator.py --help` instead. The script has no external dependencies.
