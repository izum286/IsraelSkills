# Real Take-Home Assignments — AI Engineering Roles

Public take-home assignments from Israeli companies + template skeletons for the three most common AI take-home patterns. Use this when the user is about to start a take-home, to calibrate scope and quality expectations.

---

## Public real-world examples

### Lightricks/fox — Kubernetes autoscaling

- **Repo**: [github.com/Lightricks/fox](https://github.com/Lightricks/fox)
- **Role**: DevOps / AI Platform Engineer
- **Scope**: Deploy the Fox app and configure it to autoscale using Kubernetes Event-Driven Autoscaling (KEDA), integrating a Counter service to drive the autoscaling.
- **Tested skills**:
  - Docker containerization
  - Kubernetes deployment + service configuration
  - KEDA setup and Metric API Scaler implementation
  - Infrastructure-as-code: Helm chart OR Kustomize overlay
  - API integration and autoscaling validation
- **Deliverable**: archive with Kubernetes manifests, Dockerfile, notes
- **Why it's instructive**: The assignment is tightly scoped to one concept (autoscaling logic), is reproducible (Docker + Kubernetes), and has an unambiguous success criterion (scaling responds to counter increments).
- **What a strong submission includes** beyond the bare requirements:
  - README explaining each design choice
  - A short note on tradeoffs (Helm vs Kustomize chosen, why)
  - Demonstration of error cases (counter resets, scaling-down behavior)
  - Resource quotas and limits set explicitly

### Other discoverable Israeli take-home patterns

Search GitHub for `[CompanyName] home assignment` to find candidate-submitted repos. Treat these as data points, not as endorsements — quality varies. Examples to find:

- Search `lightricks home assignment` — multiple candidate submissions for image processing / web crawler take-homes
- Search `wix home assignment` — frontend / fullstack patterns
- Search `monday.com home assignment` — boards / collaborative system patterns

When reviewing these, focus on what the candidate did well and what's missing — most public candidate submissions ship without proper evals, cost analysis, or failure-mode discussion (which is what separates strong from average).

---

## Template Skeleton #1: Mini-RAG with Quality Metrics

**Typical scope**: 4-6 hours; deliver a small RAG over 20-100 documents with measurable quality.

### Required deliverables

- Working RAG that ingests a small corpus and answers questions over it
- Clear README explaining: chunking strategy, embedding model, retrieval method, generation prompt, cost per query
- An eval set (10-50 questions with expected answers) and recall@k / answer-quality scores
- One short paragraph: "what I'd do with more time" — what the next 4 hours would address
- Dockerfile or `uv run` / `make run` for reproducibility

### Suggested project structure

```
mini-rag/
├── README.md              # decisions + metrics + cost analysis + "more time" section
├── Dockerfile             # reproducibility
├── pyproject.toml         # or requirements.txt
├── data/
│   ├── docs/              # source corpus (small, committed)
│   └── eval_set.json      # questions + expected answers
├── src/
│   ├── ingest.py          # chunking + embedding + indexing
│   ├── retrieve.py        # query → retrieve top-k chunks
│   ├── generate.py        # context + question → LLM answer
│   └── eval.py            # recall@k, answer quality vs eval_set
└── results/
    └── eval_run_001.json  # captured metrics
```

### What separates strong from average submissions

- **Strong**: pick ONE chunking strategy and defend it with the eval; show the alternative you tried and discarded; capture latency p50/p95 and cost-per-query in the README.
- **Average**: implement default chunking, run a few queries manually, submit. No metrics, no cost analysis.
- **Red flag**: implement five chunking strategies, half-finished, no eval — shows you can't scope or prioritize.

### Common gotchas

- Embedding model dimension affects both cost and storage; pick consciously
- HNSW vs flat index doesn't matter at 100-doc scale — don't over-engineer
- Lost-in-the-middle: if you stuff 20 chunks into context, the middle ones get ignored
- Always include the "cost per query" number — interviewers ask this

---

## Template Skeleton #2: Agent with Tool Use and Budget

**Typical scope**: 4-8 hours; deliver an agent that uses 2-4 tools to solve a small set of tasks.

### Required deliverables

- Working agent loop with explicit tool definitions (JSON Schema or Pydantic)
- Bounded by max steps AND max tokens AND max wall-clock
- 5-10 example tasks the agent can handle, with traces
- A short failure-mode table: cases that broke, how you handled or didn't
- README with the same structure as Skeleton #1

### Suggested project structure

```
agent-assignment/
├── README.md
├── Dockerfile
├── pyproject.toml
├── src/
│   ├── tools/
│   │   ├── search.py
│   │   ├── calculator.py
│   │   └── memo.py
│   ├── agent.py           # the loop: model call → tool → observation → repeat
│   ├── budget.py          # max_steps / max_tokens / max_wall_clock
│   └── trace.py           # capture every step for debugging
├── tasks/
│   └── examples.json      # tasks + expected outcomes
└── results/
    ├── traces/            # captured traces for each example task
    └── failure_modes.md   # things that broke
```

### What separates strong from average submissions

- **Strong**: structured tool definitions; explicit budget enforcement with graceful termination; failure modes documented honestly; trace output is easy to read and debug.
- **Average**: working agent on the happy path; no budget; stack-trace failures on unexpected tool outputs.
- **Red flag**: using a heavy framework (LangChain agents) as a black box, can't explain how the loop works.

### Common gotchas

- Tool description quality dramatically affects tool selection accuracy — write tool descriptions like prompts, not docstrings
- Tool failures (network, validation) need retry logic with backoff, but capped retries
- Idempotency: if a tool is state-changing and the agent retries, you can create duplicates
- Decide upfront if the agent halts on first answer or continues until budget exhausted

---

## Template Skeleton #3: Eval Harness Without Ground Truth

**Typical scope**: 4-6 hours; design and implement an eval pipeline for an existing AI feature, where ground truth doesn't exist.

### Required deliverables

- A working LLM-as-judge pipeline that scores outputs of an existing feature (often provided by the company, or you mock one)
- Calibration: a small human-labeled set (10-30 examples) against which you measure judge agreement
- A regression-detection script: given two model/prompt versions, output a diff and flag regressions
- README explaining: judge prompt design, why these metrics, judge biases you're aware of, what would extend this to production

### Suggested project structure

```
eval-harness/
├── README.md
├── pyproject.toml
├── src/
│   ├── judge.py           # LLM-as-judge with structured output
│   ├── calibrate.py       # human labels vs judge labels, agreement %
│   ├── regression.py      # diff scores across versions, flag regressions
│   └── report.py          # pretty output for sharing
├── data/
│   ├── outputs_v1.json    # outputs from current version
│   ├── outputs_v2.json    # outputs from new version
│   ├── human_labels.json  # small labeled calibration set
│   └── judge_runs/        # captured judge outputs (audit trail)
└── results/
    ├── calibration.json   # agreement metrics
    └── regression_v1_v2.md # which examples regressed
```

### What separates strong from average submissions

- **Strong**: judge prompt acknowledges known biases (position bias, length bias); calibration is explicit; report identifies WHICH examples regressed, not just that overall score dropped.
- **Average**: judge prompt scores 1-5 with no rubric; no calibration; output is a single number.
- **Red flag**: use GPT-4 to score everything with no rubric, no calibration, present "92% accuracy" with no context.

### Common gotchas

- LLM judges have a strong **position bias** — when comparing A vs B, the first option is preferred ~55% of the time absent calibration
- **Length bias** — LLM judges prefer longer answers, all else equal
- **Same-model bias** — a GPT-4 judge tends to prefer GPT-4-generated answers over Claude-generated ones, and vice versa
- Always run pairwise comparisons in both orderings to detect position bias
- The judge prompt is itself a prompt-engineering exercise — iterate on it

---

## Checklist: Before You Submit Any AI Take-Home

Use this as a final pass before sending your repo.

- [ ] README clearly states what you built, why, and what the tradeoffs were
- [ ] Reproducibility: someone can `docker run` or `make run` and see the same result
- [ ] Metrics with actual numbers, not "it works" or "looks good"
- [ ] Cost analysis: tokens × rate = dollars per request / per 1K requests
- [ ] Latency numbers (p50 and p95 minimum)
- [ ] An honest list of things that broke or that you didn't handle
- [ ] A "what I'd do with more time" section
- [ ] No leaked API keys, no `.env` committed
- [ ] Code is at most 80% of effort; documentation / decisions / metrics are the other 20%
- [ ] You ran the eval yourself and the results in the README match what someone running it will see
- [ ] You can explain every design decision in the follow-up interview without saying "I just used the default"

---

## When to Push Back on a Take-Home

If a take-home asks for:

- A deployable production system in 6+ hours
- Full multi-component architecture (frontend + backend + infra + AI)
- Specific company features that look more like consulting deliverables than scoped exercises
- More than 8 hours of work without compensation

You're being asked to do consulting work for free. The polite reply to recruiter:

> Thanks for the assignment. The scope as written would realistically take 12-15 hours of focused work. I can deliver a focused version in 4-6 hours that demonstrates [specific concept they care about], or I'm happy to take on the full scope as a paid 1-day contract. Let me know which works for your team.

If the company refuses both, that itself is a signal about how they treat engineers internally. Companies serious about hiring don't ask for 15-hour unpaid take-homes.
