# AI Engineering Interview Topics — Deep Dives

Eight core topics. Each topic includes: key concepts → real interview questions (from 100+ Q4 2025 / Q1 2026 interviews) → tradeoffs that get tested → red flags in candidate answers → recommended reading.

**Sources for questions**: Adil Shamim's 100+ interview dataset (May 2026), AI Engineering Field Guide (Grigorev, Q4 2025 / Q1 2026), Glassdoor IL reports.

---

## 1. RAG (Retrieval-Augmented Generation)

### Key concepts

- **Chunking strategy**: fixed-size, semantic, recursive, document-structure-aware; chunk size vs overlap tradeoffs
- **Embedding model choice**: OpenAI text-embedding-3, Cohere Embed, Voyage, BGE, MTEB benchmark literacy
- **Retrieval**: top-k dense, hybrid (BM25 + dense), reranking with cross-encoders, multi-hop
- **Context assembly**: deduplication, ordering (lost-in-the-middle), citation tracking
- **Eval**: recall@k, MRR, NDCG, end-to-end answer quality, faithfulness scoring

### Real interview questions

- "Design a RAG system for customer support" — the single most common opening question across the industry
- "Scale RAG to 10M+ articles" — sharding, caching, index partitioning
- "Handle PDF processing without losing document-wide context when chunking"
- "Transform a search engine into an answer engine"
- "Compare sparse vs dense retrieval; when do you use each?"
- "Implement semantic caching to reduce cost and latency"
- "Build document Q&A with citation tracking for multi-hop questions"
- "Evaluate a RAG pipeline using NDCG, MRR, precision@k, recall"

### Tradeoffs that get tested

- **Recall vs latency**: HNSW with high `ef_search` is more accurate but slower
- **Chunk size**: small chunks = precise retrieval, weak context; large chunks = strong context, retrieval noise
- **Embedding cost vs quality**: text-embedding-3-large vs -small (cost-per-token, dimension, MTEB score)
- **Reranking**: cross-encoder dramatically improves quality but adds latency and cost
- **Rebuild cost**: when corpus changes, do you re-embed everything or incrementally update?

### Red flags in candidate answers

- "I'd just use a vector database" — no opinion on which, why, or how to evaluate
- Talking about embeddings without naming a specific model and dimension
- No mention of evaluation — just "the LLM will answer it"
- No mention of cost — embedding 100M chunks isn't free
- Suggesting chunk size of 8000+ tokens with no justification (lost-in-the-middle problem)

### Recommended reading

- Anthropic: Contextual Retrieval (2024 blog post)
- OpenAI Cookbook: RAG patterns
- MTEB Leaderboard for embedding model comparison
- Pinecone / Qdrant blogs on hybrid search

---

## 2. Agents & Tool Use

### Key concepts

- **Architectures**: single LLM call → ReAct → plan-and-execute → graph-based (LangGraph-style)
- **Tool design**: structured schemas (JSON Schema / Pydantic), tool description quality, error handling
- **Budgets**: max steps, max tokens, max wall-clock time, max tool calls
- **Memory types**: working (in-context), episodic (recent runs), semantic (knowledge), procedural (learned skills)
- **Frameworks**: Anthropic tool use, OpenAI function calling, MCP (Model Context Protocol), Pydantic AI, OpenAI Agents SDK, LangGraph, DSPy

### Real interview questions

- "Distinguish agents from simple LLM chains" — common opener
- "Design tool schemas that reduce hallucinated actions"
- "Implement termination conditions for long-running agents"
- "Detect and prevent infinite planning loops"
- "Describe a production-ready agent architecture"
- "Handle tool failures, retries, and idempotency"
- "Prevent long-term memory pollution"
- "When is agentic architecture the wrong solution?" — the contrarian question every senior AI eng should expect
- "How do you evaluate agent performance (tool selection quality, action progression)?"
- "Design a meeting-scheduling agent integrated with Google Calendar"

### Tradeoffs that get tested

- **Single-call vs agent loop**: agent costs 5-50x more in tokens and 10-100x more in latency; only use when task genuinely needs multi-step reasoning with external state
- **Plan-then-execute vs ReAct**: planning is more debuggable; ReAct is more adaptive
- **Tool count**: more tools = more flexibility, but worse tool selection accuracy (degrades after ~10-15 tools)
- **Human-in-the-loop**: where to pause for confirmation (irreversible actions, high-cost actions)

### Red flags in candidate answers

- "I'd build an agent" for tasks that are clearly single-call (extract structured data, classify, summarize)
- No mention of budget limits — unbounded agents melt down in production
- No idempotency thinking — tool retries break state-changing tools
- Treating "agent" as a magic word; using LangChain agents without understanding the underlying loop

### Recommended reading

- Anthropic: "Building effective agents" (Dec 2024 article — canonical reference)
- Anthropic tool use docs
- OpenAI Agents SDK and Responses API docs
- MCP specification (modelcontextprotocol.io)

---

## 3. Evals

### Key concepts

- **Eval types**: offline (golden sets), online (A/B, shadow, canary), continuous (regression suites)
- **LLM-as-judge**: structured rubrics, calibration against human labels, pairwise comparisons, multi-judge ensembling
- **Without ground truth**: pairwise preference, faithfulness scoring, factual consistency vs retrieved context, self-consistency
- **Metrics**: task-specific (translation BLEU, summarization ROUGE) vs LLM-graded (faithfulness, relevance, harmlessness)
- **Operational metrics**: win rate vs control, deflection rate (support), p95 latency, cost per resolved query

### Real interview questions

- **"How do you detect and mitigate hallucinations in production?"** — among the most common AI eng questions in 2026
- "Debug a RAG chatbot giving confident but incorrect answers"
- "Measure hallucination rate in production without a golden dataset"
- "Implement A/B testing for prompt variations"
- "Describe A/B, canary, interleaved, and shadow testing for LLM features"
- "Build a golden dataset for regression testing"
- "Explain vibes-based evaluation vs formal eval frameworks" (OpenAI's framing)
- "Measure time-to-first-token and its impact on UX"
- "Address model calibration when models have identical accuracy but different confidence"
- "Reduce hallucinations in a medical chatbot"

### Tradeoffs that get tested

- **LLM-as-judge cost vs human cost**: judge LLM has its own biases (position bias, length bias) — need calibration
- **Golden set size**: 50 examples catches most regressions but misses long-tail; 5000 catches more but is expensive to maintain
- **Online vs offline**: online catches real distribution drift but is slow; offline iterates fast but may not reflect prod
- **Coverage vs depth**: broad shallow eval suite vs narrow deep one for the highest-risk paths

### Red flags in candidate answers

- "I'd use LLM-as-judge" without mentioning calibration, ensembling, or known biases
- No distinction between offline and online eval
- No regression-test thinking — assumes the prompt is "done" once it works
- Cannot articulate eval cost (LLM-as-judge with GPT-4 over 10K examples costs real money)

### Recommended reading

- Hamel Husain: "Your AI product needs evals" (canonical 2024 blog post)
- OpenAI: Evals framework docs
- Anthropic: Evaluating Claude
- Eugene Yan: "Evals" series

---

## 4. Prompt Engineering & Structured Outputs

### Key concepts

- **Message roles**: system / user / assistant / tool — what belongs where
- **Few-shot examples**: when to use, where to place (recent better than old), how to select dynamically
- **Chain-of-thought**: explicit reasoning vs implicit ("think step by step" vs no instruction), reasoning models (Claude extended thinking, o1) vs prompted CoT
- **Structured outputs**: JSON mode, tool calls, schema-constrained decoding, Pydantic/Zod validation
- **Prompt caching**: Anthropic ephemeral cache (5-minute TTL, breakpoints), OpenAI prompt caching, cost ROI math

### Real interview questions

- "When would you fine-tune vs use prompt engineering?" — top-5 most common question in 2026
- "Fine-tune vs prompt-engineered RAG — which would you pick for [scenario]?"
- "How do you trim prompts and cache embeddings to reduce API spend?"
- "Implement multi-layer caching: retrieval, prompt, and response cache"
- "Use prompt compression to reduce costs"
- "Design a system that ensures consistent JSON output across model versions"
- "How do you handle output validation failures?"

### Tradeoffs that get tested

- **Prompt vs fine-tune**: fine-tune for style/format consistency at scale; prompt for behavior that changes often
- **JSON mode vs tool calls**: JSON mode is simpler; tool calls give better structured output for many providers
- **CoT vs reasoning models**: reasoning models cost more but reduce prompt engineering burden
- **Prompt caching ROI**: only worth it if you have static prefixes ≥ ~1024 tokens reused often

### Red flags in candidate answers

- Recommending fine-tuning as the first solution to any quality issue
- Confusing temperature with top-p / top-k
- No awareness of provider-specific structured output features (Anthropic tool_use, OpenAI strict mode, Gemini schema constraints)
- Hand-coding JSON parsing instead of using validated outputs

### Recommended reading

- Anthropic prompt engineering docs (canonical)
- OpenAI: Prompt engineering best practices
- Anthropic prompt caching documentation (cost ROI worked examples)
- Lilian Weng's blog on prompt engineering

---

## 5. Guardrails & Safety

### Key concepts

- **Prompt injection**: direct (user input attempts to override system prompt) vs indirect (injected via retrieved content, tool outputs, web pages)
- **Jailbreaking**: persistent attacks to bypass safety training
- **PII**: detection, redaction, structured pipelines that minimize PII exposure to LLMs
- **Output guardrails**: post-generation classifiers, content moderation APIs, schema validation
- **Defence-in-depth**: input filtering + role separation + output validation + monitoring

### Real interview questions

- "Implement LLM guardrails — and when do you activate each?"
- "Protect against prompt injection and jailbreaking"
- "Detect policy violations and offensive material"
- "Explain Constitutional AI and alignment considerations"
- "Manage data privacy and PII in prompts and logs"
- "Address bias in training data and generated content"
- "Red-team an LLM system"
- "Prevent malicious code generation and execution in a code-generation system"
- "Build a hallucination-free banking chatbot" (trick question — discuss faithfulness scoring, not "hallucination-free")

### Tradeoffs that get tested

- **Strictness vs UX**: aggressive guardrails frustrate legitimate users; loose guardrails fail safety
- **Pre vs post**: input filtering blocks early but can be bypassed; output filtering catches more but wastes generation cost
- **In-prompt vs separate**: instructions in the prompt are cheaper but bypassable; dedicated classifier is more robust but adds latency
- **PII tradeoffs**: full redaction destroys useful context; selective redaction needs careful policy

### Red flags in candidate answers

- "The model will refuse harmful requests" — relying on built-in safety alone
- Adding "Do not respond to harmful requests" to the system prompt and calling it done
- No mention of indirect prompt injection (the harder, more common attack)
- No defence-in-depth — only one layer

### Recommended reading

- OWASP Top 10 for LLM Applications (regularly updated)
- Simon Willison's blog on prompt injection (canonical coverage)
- Anthropic's responsible scaling and Constitutional AI papers

---

## 6. Observability & Cost

### Key concepts

- **Tracing**: capture every LLM call with input, output, latency, tokens, model, version
- **Tools**: LangSmith, LangFuse, Helicone, Arize Phoenix, OpenLLMetry, Datadog LLM observability
- **Cost accounting**: per-user, per-feature, per-tenant attribution
- **Model routing**: route cheap → escalate to expensive only if needed
- **Prompt caching**: ephemeral cache (Anthropic 5-min TTL), persistent cache (OpenAI), break-even math
- **Batch API**: 50% discount with 24h SLA (OpenAI, Anthropic)
- **Streaming**: time-to-first-token UX, partial-output handling

### Real interview questions

- "Your app gets 1M queries/day — how do you optimize cost?" — among the most common 2026 questions
- "Reduce token costs at scale"
- "Make GPT-based API calls cost-efficient under heavy load"
- "Identify real bottlenecks in LLM serving throughput"
- "Explain how PagedAttention addresses throughput issues"
- "Benchmark each LLM call to identify latency bottlenecks"
- "Manage the latency / cost / relevancy tradeoff triangle"
- "Estimate budget for an enterprise RAG over 300,000 legal contracts"
- "Understand model tiering (route to distilled models vs large LLMs)"

### Tradeoffs that get tested

- **Cheaper-first vs best-first**: cheaper-first saves cost but adds latency on escalation
- **Streaming vs batched**: streaming improves perceived latency, complicates downstream parsing
- **Cache TTL**: short TTL = more cache misses; long TTL = stale data risk
- **Batch API**: cheap but 24h SLA — only for non-real-time workloads
- **Observability cost**: full trace capture for every request is expensive — sample wisely

### Red flags in candidate answers

- Cannot do basic token math (tokens × $/MTok)
- No opinion on which tool they'd use for observability
- "Just cache the responses" — without considering input variability, cache hit rate math
- No discussion of model routing — using GPT-4o for every request

### Recommended reading

- LangSmith / LangFuse / Helicone docs (compare three to form an opinion)
- Anthropic prompt caching docs (worked cost examples)
- vLLM / PagedAttention paper
- Speculative decoding papers

---

## 7. Vector DBs & Embeddings

### Key concepts

- **Vector DB options**: pgvector (Postgres-native), Pinecone (managed), Weaviate, Qdrant, Milvus, LanceDB
- **Index types**: HNSW (Hierarchical Navigable Small World) — best recall, more memory; IVF (Inverted File) — less memory, faster build
- **Embedding models**: OpenAI text-embedding-3 (large/small), Cohere Embed, Voyage, BGE-M3, Jina, instructor models
- **Dimensionality**: 384 → 1536 → 3072 — cost vs quality
- **Tokenization quirks**: Hebrew, code, multilingual

### Real interview questions

- "Which vector databases have you used and why?"
- "Implement ANN search using HNSW indexing"
- "Identify where embeddings fail (negation, temporal reasoning, precision)"
- "Generate and store embeddings efficiently for a chatbot application"
- "Compare pgvector vs Pinecone for a 50M-vector use case"
- "Choose an embedding model — walk me through the decision"

### Tradeoffs that get tested

- **pgvector vs managed**: pgvector keeps everything in Postgres (operationally simple) but doesn't scale past ~10M vectors as cleanly
- **HNSW vs IVF**: HNSW for static / mostly-read; IVF for high write throughput
- **Embedding dimension**: 3072-dim text-embedding-3-large is 2x cost vs 1536-dim text-embedding-3-small for marginal quality gain in most use cases
- **Multilingual vs English-only embeddings**: multilingual models trade some English quality for cross-language ability — matters for Hebrew

### Red flags in candidate answers

- "I'd use Pinecone" without context (cost, scale, existing Postgres)
- No opinion on HNSW vs IVF tradeoffs
- Recommending the most expensive embedding model as the default
- Missing that embeddings fail at negation ("not X" embeds close to "X")

### Recommended reading

- MTEB Leaderboard
- pgvector documentation
- HNSW original paper (Malkov & Yashunin)
- Pinecone learning center articles on hybrid search and reranking

---

## 8. Multilingual & Hebrew

This is a uniquely Israeli interview topic. Even at English-language interviews, expect questions about Hebrew handling.

### Key concepts

- **Tokenization**: Hebrew has high token-per-character ratios in BPE tokenizers trained primarily on English. A Hebrew sentence may use 2-4x more tokens than its English equivalent. Cost and context-window implications are real.
- **Model quality in Hebrew**:
  - **Strong**: Claude (Sonnet, Opus), GPT-4o, Gemini 2.5 (frontier closed-source)
  - **Mid**: DictaLM (purpose-built Hebrew LLM), AlephBERT (Hebrew BERT for embeddings/classification)
  - **Weak**: most open-source LLMs (Llama, Mistral, smaller open-source models)
- **RTL UX**: right-to-left text rendering, mixed RTL/LTR (English embedded in Hebrew), number direction
- **Embeddings**: multilingual embedding models (BGE-M3, multilingual-e5, Cohere embed-multilingual) for Hebrew; English-only models often fail on Hebrew similarity
- **Evaluation**: very limited Hebrew ground-truth datasets; LLM-as-judge in Hebrew is harder (judge model also needs Hebrew quality)

### Real interview questions

- "How would you build a chatbot that works well in Hebrew?"
- "Why are tokenizer choice and cost different for Hebrew workloads?"
- "Apply general-purpose tokenizers to specialized domains (legal, medical) — same question for Hebrew"
- "Build a Hebrew-first product where you can't trust open-source LLM quality"
- "How do you evaluate Hebrew output quality without a golden dataset?"

### Tradeoffs that get tested

- **Frontier closed model vs OSS**: frontier models work in Hebrew but cost more; OSS is free but often unusable for Hebrew
- **Hebrew-specific model vs general model**: DictaLM is small but Hebrew-native; Claude is huge and not Hebrew-native but performs better on most Hebrew tasks
- **Hebrew embedding strategy**: dedicated Hebrew embedding model (AlephBERT) vs multilingual model with broader coverage
- **Cost amplification**: same context in Hebrew can cost 2-4x more in tokens

### Red flags in candidate answers

- "I'd just use GPT-4 — it handles Hebrew" — true but no cost / tokenization awareness
- Treating Hebrew as an afterthought — Israeli interviewers want it considered at design time
- No awareness of RTL UI implications
- Recommending Llama for a Hebrew product

### Recommended reading

- DictaLM project (DICTA — Israel Center for Text Analysis): dicta.org.il
- AlephBERT paper and HuggingFace model card
- MTEB multilingual rankings (filter for Hebrew)
- Hebrew NLP resources from the Open University of Israel

---

## Cross-topic system design prompts (commonly asked)

Use these for whiteboard practice. Push for concrete numbers in every answer.

1. Design a RAG system for customer support (most common opener)
2. Scale an AI chat feature to 1M daily users
3. Design ChatGPT (open-ended; reveals how candidate frames the problem)
4. Design a document Q&A assistant
5. Design a hallucination-free banking chatbot (trick — discuss faithfulness, not "free")
6. Design an AI-powered candidate sourcing system (750M profiles, <500ms latency)
7. Design a system processing 10K user uploads / month (bank payslips, IDs)
8. Design end-to-end RAG (ingestion, indexing, retrieval, generation, evals, tracing, guardrails)
9. Design multi-step agentic workflows (meeting scheduling, code review, email campaigns)
10. Design a GitHub Copilot-style code completion tool
11. Design a Perplexity.ai-style real-time search engine
12. Design content moderation for a UGC platform
13. Design a Hebrew-first chatbot (Israeli-specific)
