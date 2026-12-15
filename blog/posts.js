/* Published OSS Engineering Stories — First-Person Narrative + Real Measured Receipts */
window.BLOG_POSTS = [
  {
    slug: "localfoundry",
    series: "local-cloud",
    date: "2026-12-15",
    readTime: "5 min read",
    badge: "Flagship · Local AI Cloud",
    title: "Your Dusty Intel NUCs Aren't E-Waste—How I Turned Them Into a $0/Month Private AI Cloud",
    subtitle: "The honest story of trying Ollama defaults, breaking Mesa on Kaby Lake iGPU, ripping it out, and squeezing +82% faster prompt eval out of old hardware.",
    tags: ["Local AI", "Ollama", "Python", "LLMOps", "Self-Hosted"],
    repoUrl: "https://github.com/yoursamitgupta/localfoundry",
    story: [
      "Every engineer I know goes through the exact same 48-hour arc with local LLMs. Day 1: you install Ollama on an old spare box, run a quick \"hello world\" prompt, and feel like you just escaped cloud API bills forever. Day 2: you point Cursor or Continue at it, it sends a 28,000-token codebase context, your CPU hits 100% for 65 seconds straight, and you quietly switch your API key back to a $200/month cloud provider.",
      "That was me staring at two dusty Intel i5-7260U NUCs sitting on my desk. Everyone told me 7th-gen Intel CPUs were too slow for real daily coding or agent workflows. Before tossing them in a drawer, I wanted to know: is the hardware actually the bottleneck, or are default local-LLM configs just terrible for CPU-bound nodes?"
    ],
    whatFailed: [
      "First, I did what every forum thread suggests: I enabled Intel Vulkan iGPU offloading (`OLLAMA_IGPU_ENABLE=1`), assuming any GPU beats CPU. I benchmarked it on identical hardware—and immediately regretted it. Prompt prefill actually dropped 44% on longer contexts, and Mesa threw driver resets under 24/7 load.",
      "Second, default Ollama (`PARALLEL=2` with FP16 KV cache and no Flash Attention) was thrashing RAM bandwidth and choking whenever an IDE sent multi-file chat history."
    ],
    howWeSolved: [
      "I ripped out the iGPU experiment and built **LocalFoundry** around one rule: *measure, don't guess*. Switching back to tuned AVX2 CPU execution with Flash Attention, `q8_0` quantized KV cache, `PARALLEL=1`, `zram`, and `swappiness=10` jumped prompt evaluation from **14.04 tok/s to 25.62 tok/s (+82%)** on the exact same NUC.",
      "Even better, I tackled the real killer of local IDE workflows: quadratic prefill stalls. LocalFoundry's **Virtual Context Engine (`vce.py`)** enforces a smart `<= 6,144` token budget by automatically folding older Python/JS/Rust/Go code blocks down to their signatures and docstrings, while a nimble background `1.5B` worker distills evicted turns into shadow memory. Every response even stamps `x-forge-vce-saved-tokens` in the header so you can see the savings live.",
      "Finally, I added a `<0.1ms` Smart Intent Router (`model: \"auto\"`) that routes `code`, `reasoning`, and `fast` tasks across nodes—and wrapped the whole cluster in a Gemini-style 5-tab mobile PWA (`/ui`) with cross-device SQLite history."
    ],
    takeaway: "You don't need a $4,000 GPU rig to run a useful private AI cloud. Half the latency pain in local LLMs comes from untuned defaults and bloated 30K-token IDE context—not the silicon.",
    terminal: `=== LocalFoundry Real Measured Benchmarks (Identical Intel i5-7260U NUCs) ===
Untuned Ollama Defaults (PARALLEL=2, FP16 KV)  : 14.04 tok/s eval | 6.06 tok/s gen | Thrashing
Intel Kaby Lake Vulkan iGPU (tested & disabled): 14.29 tok/s eval | 6.14 tok/s gen | -44% prefill
LocalFoundry Tuned AVX2 CPU (FlashAttn + q8_0) : 25.62 tok/s eval (+82%) | 7.18 tok/s gen
Virtual Context Engine (vce.py)                : <= 6,144 input tokens + async 1.5B shadow memory
Smart Intent Router (<0.1ms)                   : auto-routes code / reasoning / fast across nodes`,
    metrics: [
      ["Untuned Ollama Defaults", "14.04 tok/s", "6.06 tok/s", "Slow & thrashing"],
      ["Intel Vulkan iGPU (tested & disabled)", "14.29 tok/s", "6.14 tok/s", "Slower prefill & driver resets"],
      ["LocalFoundry Tuned AVX2 CPU", "25.62 tok/s (+82%)", "7.18 tok/s", "Production $0/mo cloud"]
    ],
    metricHeaders: ["Setup (Intel i5-7260U)", "Prompt Eval", "Generation", "Verdict"],
    quickstart: `git clone https://github.com/yoursamitgupta/localfoundry.git
cd localfoundry && pip install -e .`,
    synergy: "LocalFoundry is the $0/month Local AI Cloud backbone behind everything else in this series—serving llm-smart-route fallback, pii-airlock private tasks, context-slimmer coding loops, ferromote edge agents, and local-content-engine."
  },
  {
    slug: "llm-smart-route",
    series: "finops",
    date: "2026-12-15",
    readTime: "4 min read",
    badge: "FinOps · Local AI Router",
    title: "We Were Paying Frontier Model Prices Just to Format JSON—So I Built a <0.2ms Router",
    subtitle: "How auditing our own API logs exposed that 60% of our prompts were trivial formatting or repeat queries, and how local trigram caching + routing cut bills immediately.",
    tags: ["FinOps", "Local AI", "Node.js", "LLMOps"],
    repoUrl: "https://github.com/yoursamitgupta/llm-smart-route",
    story: [
      "A few months ago I exported a week of our LLM API logs expecting to see deep architectural reasoning and complex code generation. Instead, I stared at hundreds of calls like: *\"Format this user list into clean JSON: Alice, Bob\"* and *\"Classify this support ticket as Billing or Bug\"*—all hitting top-tier frontier models at full price.",
      "Worse, our test suites and user dashboards were firing near-identical prompts over and over again, paying the exact same token tax every single time."
    ],
    whatFailed: [
      "Asking developers to manually pick `gpt-4o-mini` vs `claude-sonnet` vs `local-ollama` in every single service call never works. People default to the biggest model \"just to be safe,\" and three months later Finance asks why the AI line item tripled."
    ],
    howWeSolved: [
      "I built **llm-smart-route** as a drop-in OpenAI-compatible local proxy so app code doesn't have to change a single line—just point `baseURL` at localhost.",
      "Every incoming prompt first hits an in-memory **local similarity cache** (`<2ms`, `$0.00`). On repetitive workloads, that alone catches ~75% of requests before a single token is billed. Cache misses are scored in `<0.2ms` and routed automatically: simple formatting and classification go straight to our **$0/month LocalFoundry NUC cloud**, while genuinely complex reasoning escalates to cloud frontier APIs."
    ],
    takeaway: "FinOps for AI isn't about begging engineers to use worse models—it's about putting a sub-millisecond router in front of the SDK so easy prompts never leave your local network.",
    terminal: `$ npm run benchmark
=== llm-smart-route Cost & Latency Benchmark ===
Total Routed Queries          : 2,000
p50 Routing + Cache Overhead  : < 0.2 ms
Cache Hit Latency             : < 2 ms ($0.00 API cost)
Repetitive Workload Hit Rate  : ~75%`,
    metrics: [
      ["Total Routed Queries Tested", "2,000"],
      ["Median Routing + Cache Overhead", "< 0.2 ms"],
      ["Cache Hit Rate (Repetitive Workloads)", "~75% ($0.00 cost)"]
    ],
    metricHeaders: ["Metric", "Measured Value"],
    quickstart: `git clone https://github.com/yoursamitgupta/llm-smart-route.git
cd llm-smart-route && npm install && npm run benchmark`,
    synergy: "Sits directly in front of LocalFoundry: simple and cached queries stay on your $0/month Local AI Cloud while frontier cloud APIs are reserved strictly for hard problems."
  },
  {
    slug: "pii-airlock",
    series: "privacy",
    date: "2026-12-15",
    readTime: "4 min read",
    badge: "Privacy · GDPR / DPDP",
    title: "The Compliance Wall Blocking Cloud LLMs—And How We Built a 0.019ms Reversible PII Airlock",
    subtitle: "Legal said zero customer PII can leave the VPC. Product wanted Claude and GPT reasoning. Here is how a reversible token vault proxy satisfied both in under a millisecond.",
    tags: ["Privacy", "GDPR", "DPDP", "Python", "AI Security"],
    repoUrl: "https://github.com/yoursamitgupta/pii-airlock",
    story: [
      "Every regulated enterprise AI project hits the exact same meeting in week two. Engineering demos a great prototype on customer support tickets or financial records. Then Security and Legal walk in with one question: *\"Did you just send customer emails, phone numbers, PANs, and account IDs to an external API?\"*",
      "The prototype freezes on the spot. Teams are forced into a painful false choice: either give up frontier cloud reasoning completely, or spend months building custom scrubbing logic inside every microservice."
    ],
    whatFailed: [
      "Simple one-way redaction (`[REDACTED]`) breaks downstream UX—when the LLM replies *\"Please contact [REDACTED] regarding account [REDACTED]\"*, the response is useless to the user or support agent."
    ],
    howWeSolved: [
      "I built **pii-airlock** as a reversible, OpenAI-compatible token vault proxy running on `127.0.0.1`. Before any prompt leaves your VPC, `pii-airlock` replaces every detected PII entity with a deterministic opaque placeholder (e.g., `<EMAIL_1>`, `<ACCOUNT_2>`) and stores the mapping strictly in local ephemeral memory.",
      "The cloud LLM reasons over the clean, tokenized prompt—never seeing a single byte of real customer PII—and as the response streams back, `pii-airlock` transparently re-hydrates the original values in **0.001 ms to 0.044 ms**."
    ],
    takeaway: "Compliance shouldn't kill velocity. Make PII tokenization reversible at the HTTP proxy boundary so every OpenAI SDK client gets GDPR/DPDP compliance for free.",
    terminal: `$ python benchmarks/bench_latency.py
=== pii-airlock Reversible Token Vault Benchmark (Apple Silicon) ===
Small  (~160 B,   5 entities) | Sanitize: 0.019 ms | Re-hydrate: 0.001 ms | P95: 0.021 ms
Medium (~1.6 KB, 50 entities) | Sanitize: 0.163 ms | Re-hydrate: 0.010 ms | P95: 0.179 ms
Large  (~8.0 KB,250 entities) | Sanitize: 0.790 ms | Re-hydrate: 0.044 ms | P95: 0.875 ms`,
    metrics: [
      ["Small (~160 B, 5 entities)", "0.019 ms", "0.001 ms", "0.021 ms"],
      ["Medium (~1.6 KB, 50 entities)", "0.163 ms", "0.010 ms", "0.179 ms"],
      ["Large (~8.0 KB, 250 entities)", "0.790 ms", "0.044 ms", "0.875 ms"]
    ],
    metricHeaders: ["Payload Size", "Scrub Time (Median)", "Restore Time (Median)", "95th Percentile Total"],
    quickstart: `pip install pii-airlock
# Point any OpenAI SDK client at http://127.0.0.1:8080/v1`,
    synergy: "Works hand-in-hand with LocalFoundry: sensitive internal workflows run locally on your NUC cloud, and any escalation to cloud frontier models passes through pii-airlock with zero raw PII egress."
  },
  {
    slug: "context-slimmer",
    series: "edge",
    date: "2026-12-15",
    readTime: "4 min read",
    badge: "Context Compression · MCP",
    title: "Why Coding Agents Forget Your Architecture Mid-Refactor—And How AST Slimming Saved 79.9% of Tokens",
    subtitle: "Pasting full 800-line files into Cursor or local 7B models wastes tokens on boilerplate and triggers Lost-in-the-Middle bugs. Here is how we compress repos in 1.64ms.",
    tags: ["Local AI", "AST", "MCP", "Node.js", "AI Coding"],
    repoUrl: "https://github.com/yoursamitgupta/context-slimmer",
    story: [
      "Have you ever asked an AI coding assistant to refactor a module, only to watch it invent a method name that doesn't exist—even though you pasted the file? It happens because 80% of what we shove into context windows is implementation noise: loop bodies, debug logging, repetitive error checks.",
      "On cloud APIs, that noise burns money. On a local 7B or 14B model running on our LocalFoundry NUC cloud, it's even worse—sending 15,000 raw tokens triggers brutal CPU prefill stalls."
    ],
    whatFailed: [
      "Naive truncation (`slice(0, 4000)`) chops files in half mid-function, stripping exports at the bottom of the file and leaving the model half-blind."
    ],
    howWeSolved: [
      "We first built **`context-slim`**—a zero-dependency CLI minifier that strips function bodies across TS, JS, Python, and Rust while preserving every import, struct, trait, interface, and signature (**79.4% token reduction** on a real Rust CLI).",
      "Then we evolved it into **`context-slimmer`**: an AST-aware repo packer with a deterministic `--budget 4000` flag, `--diff` mode, and a built-in `stdio` MCP server for Cursor and Claude Code. On its own `src/` directory, it compressed **5,342 raw tokens down to 1,075 tokens (79.9% saved) in 1.64 ms**."
    ],
    takeaway: "To understand your architecture, an LLM needs your types, interfaces, and signatures—not 400 lines of `console.log` and loop boilerplate.",
    terminal: `$ npx context-slimmer demo
=== context-slimmer AST Compression Benchmark ===
Target      : context-slimmer/src (6 files)
Raw Tokens  : 5,342
Slim Tokens : 1,075
Saved       : 79.9%
Median Time : 1.64 ms
Sibling CLI : context-slim (zero-dep TS/JS/Python/Rust minifier, 79.4% token reduction)`,
    metrics: [
      ["context-slimmer (AST + Budget + MCP)", "5,342 -> 1,075 tokens", "79.9% saved", "1.64 ms median"],
      ["context-slim (Zero-Dep CLI)", "Full Rust CLI repo", "79.4% saved", "0 runtime deps"]
    ],
    metricHeaders: ["Tool", "Measured Target", "Token Reduction", "Speed / Footprint"],
    quickstart: `npx context-slimmer demo
npx context-slimmer pack ./src --budget 4000 --diff`,
    synergy: "Built specifically so your LocalFoundry 7B/14B models can reason across entire repositories inside snappy 4K–8K context windows."
  },
  {
    slug: "ferromote",
    series: "edge",
    date: "2026-12-15",
    readTime: "4 min read",
    badge: "Rust · Edge AI Agents",
    title: "Why Does a Simple AI Agent Need a 1.5 GB Docker Image? Compiling Agents into 312 KB Rust Binaries",
    subtitle: "How I ditched bloated Python agent stacks (1,800 MB RAM, 4s cold starts) and built a zero-crate Ahead-of-Time Rust compiler for declarative .agent files.",
    tags: ["Rust", "AI Agents", "Edge AI", "Compilers", "Local AI"],
    repoUrl: "https://github.com/yoursamitgupta/ferromote",
    story: [
      "I wanted to deploy a tiny internal triage agent onto an edge node with limited RAM. I wrote 40 lines of Python using a standard agent framework, built the container, and stared at the output: **1.4 GB image, ~1.8 GB peak RSS RAM, and a 3.5-second cold start**—just to run a prompt, validate JSON, and call two local tools.",
      "Something felt deeply broken about needing a gigabyte of Python wheels just to orchestrate a deterministic state machine around a local LLM."
    ],
    whatFailed: [
      "Trimming Python base images (`alpine`, multi-stage builds) still left hundreds of megabytes of interpreter overhead, slow startup, and runtime JSON-retry loops whenever a small local model drifted from the schema."
    ],
    howWeSolved: [
      "I built **FerroMote**: a declarative `.agent` DSL and Ahead-of-Time (AOT) Rust compiler written with **zero external crates** (pure Rust `std`).",
      "It compiles your agent specification straight into a **312 KB native binary** using just **3.41 MB of RAM (99.8% less than Python)**, a **0.15 ms cold start**, built-in strict JSON grammars (zero malformed-JSON retries), and **0.006 ms** local SQL-injection/PII guardrails."
    ],
    takeaway: "Agents are mostly deterministic glue code around inference. Compiling that glue to a 312 KB native binary makes edge AI deployments trivial.",
    terminal: `$ git clone https://github.com/yoursamitgupta/ferromote.git && cd ferromote && cargo run -- demo
=== FerroMote AOT Rust Agent Footprint ===
Distributable Binary Size : 312 KB (0.30 MB vs. 650 MB - 2.5 GB Python venv)
Runtime Peak RSS          : 3.41 MB (99.8% reduction vs. ~1,800 MB Python)
Cold-Start Latency        : 0.15 ms (vs. 2,500 - 6,000 ms)
System-1 SQLi Guardrail   : 0.006 ms (PII / SQLi blocked locally)
Malformed JSON Retries    : 0 (compiled GBNF grammar)`,
    metrics: [
      ["App Binary / Container Size", "650 MB – 2.5 GB", "312 KB (0.30 MB)"],
      ["Peak Memory Usage (RAM)", "~1,800 MB", "3.41 MB (99.8% less)"],
      ["Cold-Start Time", "2,500 – 6,000 ms", "0.15 ms"],
      ["Local SQLi / PII Guardrail", "15 – 80 ms", "0.006 ms"]
    ],
    metricHeaders: ["Metric", "Typical Python Agent Stack", "FerroMote AOT Binary"],
    quickstart: `git clone https://github.com/yoursamitgupta/ferromote.git
cd ferromote && cargo run -- demo`,
    synergy: "Compiles loopback-only edge binaries that talk straight to your LocalFoundry Local AI Cloud with zero Python, zero Docker bloat, and zero egress."
  },
  {
    slug: "tokenmeter",
    series: "finops",
    date: "2026-12-15",
    readTime: "3 min read",
    badge: "FinOps · CLI HUD",
    title: "How a Friday Afternoon Agent Loop Inspired a Zero-Dependency Terminal Spend HUD",
    subtitle: "When you bounce between Claude, GPT-4o, Gemini, DeepSeek, and local Ollama in one day, nobody shows you your combined burn rate—until Monday's invoice.",
    tags: ["FinOps", "CLI", "Node.js", "DevTools"],
    repoUrl: "https://github.com/yoursamitgupta/tokenmeter",
    story: [
      "Every AI developer has had the Monday morning billing surprise: you spend Friday afternoon testing an agent across Claude, GPT-4o, Gemini, and Groq, forget a retry loop ran 80 times, and only find out days later when four separate billing dashboards email you.",
      "I didn't want a heavy SaaS observability platform with a credit card form just to know how much I spent today."
    ],
    whatFailed: [
      "Checking 4 provider billing pages manually doesn't happen until after the money is already gone—and none of them show how much your local Ollama runs saved you."
    ],
    howWeSolved: [
      "I built **TokenMeter**—a boring, zero-dependency local CLI that prices token counts across providers before you run a call (`npx tokenmeter calc`), logs completed runs into a local ledger, and renders a live daily budget progress bar right in your terminal (`npx tokenmeter status`)."
    ],
    takeaway: "Visibility changes behavior immediately. Seeing a live daily budget bar in your terminal stops runaway loops on Friday instead of Monday.",
    terminal: `$ npx tokenmeter calc --model claude-3-5-sonnet --input 10000 --output 2000
$ npx tokenmeter set-budget 10.00
$ npx tokenmeter status
=== TokenMeter Daily Spend HUD (Local Ledger) ===
Daily Budget : $10.00 | Spent: $1.42 [###.................] 14.2%
Providers    : claude-3-5-sonnet, gpt-4o, local-ollama ($0.00)
Dependencies : 0 (100% local ledger)`,
    metrics: [
      ["Runtime Dependencies", "0 (Node.js >= 18)"],
      ["Pre-Flight Cost Preview", "npx tokenmeter calc --model ..."],
      ["Daily Budget Guard", "npx tokenmeter set-budget 10.00 + live HUD"]
    ],
    metricHeaders: ["Feature", "Implementation"],
    quickstart: `npx tokenmeter calc --model claude-3-5-sonnet --input 10000 --output 2000
npx tokenmeter set-budget 10.00
npx tokenmeter status`,
    synergy: "Tracks cloud spend side-by-side with your $0.00 LocalFoundry runs so you can see the exact monthly dollars your Local AI Cloud saves."
  },
  {
    slug: "local-content-engine",
    series: "local-cloud",
    date: "2026-12-15",
    readTime: "3 min read",
    badge: "Dogfooding · Local AI Cloud",
    title: "Dogfooding My Own Local AI Cloud to Turn Real OSS Benchmarks Into Technical Blogs for $0/Month",
    subtitle: "Why great open-source tools sit quietly at 2 stars—and how I wired my LocalFoundry NUC cluster into a local content pipeline grounded strictly in real benchmark receipts.",
    tags: ["Local AI", "Python", "Ollama", "Build In Public"],
    repoUrl: "https://github.com/yoursamitgupta/localfoundry",
    story: [
      "I realized I had built over 25 open-source tools—solving real security, testing, and FinOps problems—and almost nobody knew they existed. Why? Because after spending a weekend shipping code and benchmarks, spending another 4 hours formatting a blog post, a LinkedIn summary, and a Show HN post always got pushed to 'next week'.",
      "At the same time, I hate generic AI-written blog spam. If a post doesn't have real measured numbers, real terminal outputs, and honest lessons learned, engineers scroll right past it."
    ],
    whatFailed: [
      "Letting a small local model free-write a technical article from a 1-line title produces hallucinated benchmarks and awkward phrasing."
    ],
    howWeSolved: [
      "I wired **local-content-engine** directly to our **$0/month LocalFoundry Intel NUC cluster**, feeding it strictly ground-truth artifacts: actual `cargo bench` / `pytest` outputs, real `git diff` summaries, and verified READMEs. It drafts structured blog + LinkedIn outlines locally so I only spend 10 minutes adding personal voice and hitting publish."
    ],
    takeaway: "Dogfooding your own Local AI Cloud is the best stress test you'll ever run—and turns your benchmark receipts into consistent technical writing at $0/month.",
    terminal: `=== Local Content Engine (Powered by LocalFoundry NUC Cloud) ===
Inference Backend : Local Ollama / OpenAI-compatible LocalFoundry cluster
Monthly API Cost  : $0.00
Ground-Truth Feed : Real benchmark tables + git diffs + verified CLI outputs
Draft Outputs     : Markdown blog posts + LinkedIn blocks + Show HN titles`,
    metrics: [
      ["Real Repo Benchmarks", "Ground-truth receipts (never fabricated)", "$0/mo"],
      ["LocalFoundry NUC Cluster", "Private OpenAI-compatible inference", "$0/mo"],
      ["local-content-engine", "Automated blog + social draft pipeline", "$0/mo"]
    ],
    metricHeaders: ["Component", "Role", "Monthly Cost"],
    quickstart: `# Powered by LocalFoundry (https://github.com/yoursamitgupta/localfoundry)
python3 -m venv .venv && source .venv/bin/activate
pip install -e ".[dev]"`,
    synergy: "Runs 24/7 directly on LocalFoundry—turning verified OSS proofs into ready-to-review technical stories with zero cloud API spend."
  }
];
