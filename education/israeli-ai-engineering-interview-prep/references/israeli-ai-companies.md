# Israeli AI Companies — Interview Guide

Interview processes for Israeli companies hiring AI Engineers, GenAI Engineers, LLM Engineers, and Applied AI / AI Platform Engineers. Organized into three tiers.

**Last updated**: Q2 2026

**Sources**: Glassdoor IL reports, company careers pages, AI Engineering Field Guide (Grigorev, Q4 2025 / Q1 2026 research), Adil Shamim's 100+ AI interview dataset (May 2026). When candidate-reported data was available, it is cited inline.

---

## Tier 1 — Pure-play Israeli AI Companies

These companies' entire product is AI. Expect the deepest AI-engineering rigor and the highest bar on shipped LLM experience.

### AI21 Labs

- **HQ**: Tel Aviv
- **Focus**: Foundation models (Jamba — Mamba/Transformer hybrid with long context); Maestro agentic platform for enterprise tasks
- **Tech stack**: PyTorch, custom inference stack, Kubernetes, Python; their own model serving
- **Open AI/Eng roles** (as of Q2 2026): Algorithm Developer, Deep Learning Engineer, DevOps Engineer
- **Interview process** (4 stages, ~2 weeks):
  1. Recruiter / HR phone screen (30 min)
  2. Engineering manager interview (1 hr) — motivation, depth on past AI projects
  3. 2 team leaders interview (1 hr together) — technical: NLP / LLM concepts, sometimes live coding on a small task
  4. HR closing call (30 min) — comp, timeline
- **What they look for**: deep NLP foundations, shipped LLM features, ability to reason about long-context inference (because of Jamba's selling point), strong fundamentals over framework-specific knowledge
- **Tips**:
  - Title can mislead — "Algorithm Developer" can mean research, applied research, or productionization. Read the JD's Responsibilities section carefully.
  - Have a clean opinion on agents vs single-call LLM — Maestro is agent-first.
  - Be ready to discuss long-context tradeoffs (attention cost, KV cache, retrieval-vs-context-window decision making).
  - Read their public Jamba paper and Maestro launch material before the EM round.

### Lightricks

- **HQ**: Jerusalem (with TLV presence)
- **Focus**: Generative video (LTX-Video), photo apps (Photoleap), Facetune; consumer creative AI
- **Tech stack**: PyTorch, custom CV/generative models, Python, Kubernetes; mobile/edge inference
- **Interview process** (avg 27.74 days per Glassdoor):
  1. Recruiter screen (20-30 min)
  2. Technical interview #1 (60 min) — DSA-style coding + image processing / CV fundamentals (convolution, frequency-domain reasoning)
  3. **Take-home assignment** (4-6 hours, 1 week deadline) — focus on code design and architecture choices, not just correctness. Public reference: [github.com/Lightricks/fox](https://github.com/Lightricks/fox) (DevOps autoscaling assignment with KEDA + Kubernetes).
  4. Onsite / virtual day — take-home discussion + 1-2 technical rounds + culture fit
- **What they look for**: code design quality, clear reasoning for trade-offs, CV/image-processing fluency, ability to ship to consumer scale (millions of users)
- **Tips**:
  - On the take-home, the interview focuses on _why you made each decision_. Prepare a "what I'd do with more time" section.
  - For AI/CV roles, brush up on convolution, frequency-domain analysis, and basic generative model concepts (VAE, diffusion).
  - For Platform / DevOps roles, study Kubernetes autoscaling, KEDA, and resource quotas — these come up directly.

### Tabnine

- **HQ**: Tel Aviv-Yafo (founded 2013)
- **Focus**: Enterprise AI code assistant; their "Enterprise Context Engine" pulls org-specific code patterns into completion and chat
- **Tech stack**: Multiple LLMs (own + 3rd-party), TypeScript / Python, IDE plugin SDKs (15 IDEs), enterprise SSO/security
- **Leadership signal**: CTO Eran Yahav is a Professor at Technion — expect academic-flavored questions on program analysis, code embeddings, and static analysis fundamentals
- **Interview process**: 3-4 stages (recruiter → technical → take-home/system design → team fit). Reviews highlight strong engineering culture and good work-life balance.
- **What they look for**: deep understanding of code as data (ASTs, embeddings of code, retrieval over code corpora), enterprise considerations (security, on-prem deployment), product thinking around developer workflows
- **Tips**:
  - Read Eran Yahav's recent talks (Software Engineering Radio episode 666, April 2025) for context on Tabnine's enterprise-first thesis.
  - Be ready for code-retrieval system design: "How would you index a 10M-line monorepo for semantic completion?"
  - Have an opinion on agentic coding (Cursor, Claude Code, Windsurf) — Tabnine competes here.

### D-ID

- **HQ**: Tel Aviv
- **Focus**: Generative video / talking-head avatars; AI presenters
- **Tech stack**: PyTorch, computer vision pipelines, video processing, cloud inference
- **Interview process** (~1 week — faster than typical):
  1. Intro call with team lead (explains next steps)
  2. Technical round
  3. Take-home or further technical interview
  4. Final round
- **What they look for**: CV / generative video experience, real-time inference understanding, video-codec familiarity
- **Tips**: Fast process — be ready to commit quickly if offers materialize.

### Hour One

- **HQ**: Tel Aviv
- **Focus**: AI avatars / synthetic video for marketing and training
- **Tech stack**: Similar to D-ID (CV, generative video, cloud inference)
- **Interview process**: Limited public data; expect 3-4 stages typical for Israeli AI startups
- **Tips**: Smaller team than D-ID; expect generalist expectations and broader scope per engineer.

### Pinecone (Tel Aviv office)

- **HQ**: New York / SF / **Tel Aviv** / Manchester (distributed)
- **Focus**: Managed vector database; RAG infrastructure
- **Tech stack**: Rust + Go infrastructure, custom vector index implementations, distributed systems, gRPC
- **Open AI/Eng roles** in TLV: Senior/Staff Software Engineer (Search & Retrieval Infrastructure), Senior ML Engineer — RAG
- **Interview process** (avg 29.2 days per Glassdoor):
  - Multi-round with strong distributed-systems flavor for infra roles
  - For ML Engineer — RAG: deep LLM / retrieval / RAG knowledge expected, with research-and-development track record
- **Difficulty rating**: 3.06/5 (Glassdoor)
- **What they look for**: vector index internals (HNSW, IVF), distributed systems experience, RAG production know-how
- **Tips**:
  - For infra roles: study HNSW paper, recall vs latency tradeoffs, sharding strategies for vector indexes.
  - For RAG ML roles: have a strong opinion on chunking strategies, embedding model choice (with MTEB benchmark literacy), hybrid retrieval.
  - Tel Aviv office is small — expect tight team culture and high context across roles.

### NVIDIA Israel (incl. former Run:ai, Mellanox)

- **HQ**: Tel Aviv, Ra'anana, Yokneam
- **Focus**: GPU orchestration (ex-Run:ai), networking (ex-Mellanox / InfiniBand), AI inference platforms, CUDA-ecosystem tooling
- **Tech stack**: C/C++, CUDA, Python, Linux kernel, Kubernetes operators, networking primitives (RDMA, InfiniBand)
- **Interview process** (4-6 weeks, longer than most Israeli companies):
  - HR / recruiter screen
  - Technical phone screen — Networking + Python + Linux questions
  - 2-3 onsite technical rounds (deep systems, domain-specific knowledge, sometimes coding on whiteboard)
  - Team lead / hiring manager
  - Senior+ candidates may have additional final round
- **CRITICAL gotcha**: NVIDIA / Mellanox-legacy teams in Israel often prohibit ChatGPT / Claude during interviews. Confirm with recruiter and practice unaided.
- **What they look for**: deep systems knowledge (Linux internals, networking protocols), CUDA / GPU programming fluency for some teams, ability to debug at the OS/kernel level
- **Tips**:
  - For AI Platform roles touching Run:ai legacy: study Kubernetes operators, GPU scheduling (gang scheduling, fractional GPU allocation), multi-tenant fair-share algorithms.
  - For inference roles: vLLM, TGI, SGLang, PagedAttention, speculative decoding, KV-cache reuse.
  - Brush up on networking fundamentals (RDMA, InfiniBand) if interviewing with Mellanox-legacy teams.
  - Long process — keep multiple options open in parallel.

### Granica / Deci (now NVIDIA-acquired)

Mentioned for historical context — both were Israeli AI startups acquired by NVIDIA in 2024-2025. Their teams are now embedded in NVIDIA Israel. If a candidate has past experience with either, it reads as a strong AI infrastructure signal.

---

## Tier 2 — Israeli Unicorns with Strong AI Teams

These companies are not pure-AI but have meaningful AI engineering teams shipping LLM features.

### Wix

- **HQ**: Tel Aviv
- **AI focus**: AI website generation (ADI — Artificial Design Intelligence), AI Search Lab, generative content tools across the platform
- **Tech stack**: React, Node.js, Scala, Java, MongoDB, Kubernetes + AI: Python/PyTorch model pipelines, internal LLM gateway, vector search
- **Interview process** (4-5 stages, 3-4 weeks): HR screen → take-home assignment (4-6 hr) → tech interview deep dive → system design or algorithm round → hiring manager / team lead
- **What they look for**: product thinking, large-scale system fluency, ownership of features end-to-end; for AI roles: ability to ship LLM features at consumer scale (200M+ Wix users)
- **Tips**:
  - Wix has many AI features but few "pure AI" roles — most are SWE + AI hybrid. Ask the recruiter what % of the role is AI vs classical SWE.
  - Study their public AI Search Lab content for technical context.
  - Performance and cost matter heavily — Wix's economics are sensitive to per-user infra cost.

### Monday.com

- **HQ**: Tel Aviv
- **AI focus**: Monday AI (in-platform assistant), automation, real-time collaboration with AI features
- **Tech stack**: React, Ruby on Rails, Node.js, PostgreSQL, Redis, GraphQL, Kubernetes + AI integrations
- **Interview process** (4 stages, 2-3 weeks): HR → tech phone screen (45 min live coding) → onsite day (coding + system design + behavioral) → hiring manager
- **What they look for**: speed of execution, real-time systems fluency, AI features integrated into collaborative workflows
- **Tips**: Fast-paced interviews. Prepare for "design a real-time AI-assisted collaboration feature" — they care about WebSocket / event-driven patterns.

### Fiverr

- **HQ**: Tel Aviv
- **AI focus**: Neo (GenAI assistant for buyers/sellers); marketplace-specific AI matching and ranking
- **Tech stack**: React, Node.js, Python, Go, PostgreSQL, Kafka, Kubernetes + LLM integrations
- **Interview process** (3-4 stages, 2-3 weeks): HR → tech phone screen → onsite (2 technical rounds + behavioral) → hiring manager
- **What they look for**: marketplace thinking, scalability, pragmatic AI choices that fit two-sided market dynamics
- **Tips**: For Neo team specifically — design questions around conversational commerce, matching freelancers to projects via embeddings, and handling adversarial users.

### Gong

- **HQ**: Herzliya (also US presence)
- **AI focus**: Revenue intelligence; NLP on sales calls; conversation analytics with deep ML/NLP roots
- **Tech stack**: Python, React, TypeScript, AWS, NLP/ML, large-scale speech and text processing
- **Interview process** (4 stages): HR → tech screen → onsite (coding + system design + behavioral) → VP Engineering
- **What they look for**: NLP depth, large-scale text/audio processing, US-style structured interview readiness (Gong is heavily US-influenced)
- **Tips**:
  - Prepare for FAANG-style structured rounds — more formal than typical Israeli interviews.
  - NLP and conversational AI knowledge are big differentiators here.

### Snyk

- **HQ**: Tel Aviv (also London, US)
- **AI focus**: DeepCode AI (acquired from DeepCode); AI-powered vulnerability detection and auto-fixing
- **Tech stack**: TypeScript, Node.js, Go, Python, Kubernetes, AWS
- **Interview process** (4-5 stages): HR → take-home (3-4 hrs) → technical deep dive → system design → cultural values interview
- **What they look for**: developer experience thinking, security knowledge, ability to reason about code as data (ASTs, dataflow)
- **Tips**: For DeepCode AI team specifically — be ready to discuss code embeddings, AST-based features, training data quality for security-focused models.

### Lemonade

- **HQ**: Tel Aviv
- **AI focus**: AI-driven insurance underwriting, claims processing chatbots, fraud detection
- **Tech stack**: Python, React, AWS, ML pipelines, LLMs for customer-facing flows
- **Interview process**: 3-4 stages typical
- **Tips**: Insurance domain (regulatory, fraud, claims) matters. Be ready to discuss eval frameworks for chatbots handling sensitive financial decisions.

### AppsFlyer

- **HQ**: Herzliya
- **AI focus**: Mobile attribution AI, fraud detection at billions-of-events scale
- **Tech stack**: Clojure, Scala, Java, Python, Kafka, Druid, Kubernetes, ClickHouse
- **Interview process** (4 stages): HR → tech screen → onsite (2-3 rounds: coding + system design for data-heavy systems) → culture fit
- **What they look for**: data engineering at scale, stream processing, approximate algorithms (HyperLogLog, Bloom filters), functional programming appreciation
- **Tips**: Most AI work here is more ML/data-pipeline than LLM-product. Confirm with recruiter which team you're matching to.

---

## Tier 3 — Multinational AI R&D Centers in Israel

Process is mostly standardized to global parent company, with some Israeli flavor (informal, faster).

### Google Israel

- **HQ**: Tel Aviv, Haifa
- **AI focus**: Gemini contributions, Search AI, Waze ML, YouTube ML, Cloud AI
- **Interview process**: Standard Google (5-7 stages over 4-8 weeks)
  - Phone screen + 4-5 onsite rounds: coding (2-3), system design (1-2), behavioral ("Googleyness")
- **Tips**:
  - Prepare with LeetCode medium-hard — Google bar still demands DSA strength.
  - System design at Google scale (billions of users) including AI-system specifics for AI-leaning teams.
  - Have a clear opinion on Gemini, prompt engineering, and large-scale RAG.

### Meta Israel

- **HQ**: Tel Aviv
- **AI focus**: GenAI infrastructure, Reality Labs AI, AI safety / integrity
- **Interview process**: Standard Meta (4-5 stages) — 2 coding rounds, 1 system design, 1 behavioral
- **Tips**: Fast-paced coding (2 medium problems in 45 min). System design for social-graph and distributed AI infra.

### Microsoft Israel

- **HQ**: Herzliya, Tel Aviv
- **AI focus**: Copilot (Office and code), Azure AI, M365 AI features
- **Interview process** (4-5 stages): phone screen + 3-4 onsite (coding, design, behavioral)
- **Tips**: More relaxed than other FAANG. Focus on practical coding and AI system design. For Copilot-related teams, expect heavy emphasis on developer workflows and code-completion product thinking.

### NVIDIA Israel

See Tier 1 entry above — listed there because NVIDIA Israel is heavily AI infrastructure and has its own deep AI engineering culture beyond the standard NVIDIA process.

### Apple Israel

- **HQ**: Herzliya
- **AI focus**: On-device AI, Siri, Apple Intelligence, health AI, chip-level ML
- **Interview process** (5+ stages, can be very long): multiple phone screens + onsite day; very team-specific
- **Tips**: C/C++ and systems programming common requirements. On-device ML constraints (memory, latency, battery) are distinctive. Apple values secrecy — do not ask about specific projects.

### Intel Israel (Habana Labs)

- **HQ**: Haifa, Petah Tikva
- **AI focus**: Gaudi AI accelerators, AI software stack (SynapseAI), competitive alternative to NVIDIA GPUs
- **Interview process**: Standard Intel multi-round process
- **Tips**: For AI software roles — expect questions about compiler / kernel optimization for AI workloads, low-level performance tuning, accelerator architecture.

### IBM Research Haifa

- **HQ**: Haifa
- **AI focus**: AI research with applied output (foundation models, code AI, AI for industry)
- **Interview process**: Research-focused (longer, includes paper discussions and research presentation rounds)
- **Tips**: Closer to ML Research interview style. Less directly applicable to applied AI engineering, but worth knowing if the candidate's target is research-applied hybrid roles.

---

## General Tips for Israeli AI Interviews

### Communication

- **Language**: Most interviews are mixed Hebrew + English. Technical terms stay English embedded in Hebrew. Ask the interviewer's preference at the start.
- **Show me, don't tell me**: Israeli AI interviewers strongly prefer a working demo in a browser over slides or pseudo-code. Always have something runnable to show.
- **Direct pushback is positive**: If the interviewer's premise is wrong, say so respectfully. Submissiveness is a negative signal.

### Portfolio Expectations

- **Public GitHub with real AI projects is near-mandatory** for AI engineering roles in Israel. A resume without any AI side-project is a red flag in 2026.
- **Live demos beat pretty READMEs**: A deployed demo (even on Vercel or HuggingFace Spaces) of a real RAG or agent reads stronger than a long README of a non-deployed repo.

### Compensation

- Israeli AI roles trend at the top of the local salary band: senior AI engineers in 2026 typically land 55-80K NIS gross monthly + equity. Pure-play AI startups (AI21, Lightricks) offer stronger equity but with higher dilution risk.
- See `israeli-tech-interview-prep` for general compensation negotiation guidance and salary band data — this skill focuses on technical prep.

### Process Tempo

- Israeli AI startups move fast post-onsite (1-3 days to decision). NVIDIA / Apple / multinational R&D are slower (1-3 weeks).
- Running 2-3 AI interview processes in parallel is standard and expected.
