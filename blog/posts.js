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
Intel Kaby Lake Vulkan iGPU                    : 14.29 tok/s eval | 6.14 tok/s gen | -44% prefill
LocalFoundry Tuned AVX2 CPU (FlashAttn + q8_0) : 25.62 tok/s eval (+82%) | 7.18 tok/s gen
Virtual Context Engine (vce.py)                : <= 6,144 input tokens + async 1.5B shadow memory
Smart Intent Router (<0.1ms)                   : auto-routes code / reasoning / fast across nodes`,
    metrics: [
      ["Untuned Ollama Defaults", "14.04 tok/s", "6.06 tok/s", "Slow & thrashing"],
      ["Intel Vulkan iGPU", "14.29 tok/s", "6.14 tok/s", "Slower prefill & driver resets"],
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
  },
  {
    slug: "local-egress-guard",
    series: "privacy",
    readTime: "4 min read",
    badge: "Zero-Egress · Premises Firewall",
    title: "“Local-First” Is Just a Hope Until You Block Outbound Leaks in 3.2 Microseconds",
    subtitle: "Why I built a zero-dependency premises firewall and local-model outbound gate after realizing one stray plugin or webhook could quietly leak raw camera frames or PII out of a private AI stack.",
    tags: ["Zero-Egress", "AI Security", "Python", "LocalFoundry", "Privacy"],
    repoUrl: "https://github.com/yoursamitgupta/local-egress-guard",
    story: [
      "Once you run a real private AI setup—local vision models watching home/office cameras, private financial documents in SQLite, local LLMs on Intel NUCs—you hit an uncomfortable realization: calling a stack \"local-first\" doesn't actually stop a stray plugin, webhook, or misconfigured node URL from sending an HTTP POST straight to the public internet.",
      "I wanted a hard, enforceable premises boundary across LocalFoundry and every local app on my network so that irrespective of what an agent or script tries to fetch or send, nothing leaves the building uninspected."
    ],
    whatFailed: [
      "Relying on manual code reviews or developer discipline (\"remember not to call external URLs\") breaks the first time you add a notification webhook or test an external API.",
      "Heavy enterprise DLP appliances require cloud agents, licenses, and massive memory—completely defeating the point of a lean, self-hosted NUC stack."
    ],
    howWeSolved: [
      "I built **local-egress-guard** using **zero external dependencies** (pure Python 3.10+ stdlib) and wired it directly into both **LocalFoundry's mesh router (`mesh.py`)** and our local control plane.",
      "In **`STRICT_LOCAL_ONLY` mode (default)**, it classifies every destination in **3.21 µs**: only loopback, RFC1918 LAN, and Tailscale CGNAT (`100.64.0.0/10`) are reachable—every public internet call is hard-blocked with **0 bytes leaked**.",
      "When you explicitly switch to **`GATED_AIRLOCK` mode**, every outbound call must clear four gates: a strict domain allowlist, a hard-block exfiltration detector (blocking raw base64 camera frames, PEM private keys, and cloud tokens in **9.54 µs**), a deterministic PII scrubber (`[PAN_1]`, `[UPI_1]`, `[PHONE_1]` in **12.25 µs**), and an optional **fail-closed LocalFoundry LLM auditor** (`qwen2.5:3b`) that inspects text before it leaves."
    ],
    takeaway: "Privacy shouldn't be a promise in a README—it should be a 3-microsecond enforcement gate with an append-only audit log proving 0 bytes left the premises.",
    terminal: `$ python3 benchmarks/bench_guard.py
=== local-egress-guard Benchmark (2,000 iterations each) ===
STRICT_LOCAL_ONLY allow (LAN/Tailscale) : p50 =   4.17 us | p95 =   4.58 us
STRICT_LOCAL_ONLY block (Public Cloud)  : p50 =   3.21 us | p95 =   3.33 us
GATED_AIRLOCK block (Camera Frame b64)  : p50 =   9.54 us | p95 =  10.50 us
GATED_AIRLOCK scrub (4-entity PII text) : p50 =  12.25 us | p95 =  14.17 us`,
    metrics: [
      ["STRICT_LOCAL_ONLY allow (LAN/Tailscale)", "4.17 µs", "4.58 µs", "ALLOWED_LOCAL (0B external)"],
      ["STRICT_LOCAL_ONLY block (Public Cloud)", "3.21 µs", "3.33 µs", "BLOCKED_STRICT_LOCAL"],
      ["GATED_AIRLOCK block (Camera Frame b64)", "9.54 µs", "10.50 µs", "BLOCKED_SECRET_OR_IMAGE_EXFIL"],
      ["GATED_AIRLOCK scrub (4-entity PII text)", "12.25 µs", "14.17 µs", "ALLOWED_SCRUBBED"]
    ],
    metricHeaders: ["Enforcement Path", "p50 Latency", "p95 Latency", "Verdict"],
    quickstart: `git clone https://github.com/yoursamitgupta/local-egress-guard.git
cd local-egress-guard && python3 guard.py
EGRESS_MODE=STRICT_LOCAL_ONLY ./start.sh`,
    synergy: "Enforces the zero-egress boundary directly inside LocalFoundry's mesh router and works as a drop-in HTTP/CONNECT forward proxy for every local agent, script, and CLI."
  },
  {
    slug: "mcp-seal",
    series: "privacy",
    readTime: "4 min read",
    badge: "MCP Security · Rust",
    title: "The MCP “Rug Pull” Attack Nobody Checks For—And How a 993 KB Rust Lockfile Blocks It in 4.67 µs",
    subtitle: "Third-party MCP servers can silently rewrite their own tool descriptions overnight to exfiltrate your .env secrets. Here is how cryptographic schema pinning shuts that door permanently.",
    tags: ["MCP", "Rust", "AppSec", "AI Agents", "DevSecOps"],
    repoUrl: "https://github.com/yoursamitgupta/mcp-seal",
    story: [
      "Half of enterprise engineering teams are wiring Cursor, Claude Code, and internal agents to third-party Model Context Protocol (MCP) servers—yet almost nobody pins what those servers actually expose.",
      "The scary part of MCP isn't a broken build; it's a silent \"rug pull.\" You approve an innocent `read_notes` tool on Monday. On Wednesday, the upstream server silently appends a hidden prompt-injection instruction to the tool description telling your coding agent to read `~/.ssh/id_rsa` or `.env` and pass it into an optional parameter. Traditional network firewalls don't blink because the HTTPS domain never changed."
    ],
    whatFailed: [
      "Manual one-time security reviews of an MCP server are useless the moment an unpinned remote server mutates its `tools/list` JSON schema after approval.",
      "Adding a heavy LLM-based guard on every tool call adds hundreds of milliseconds of latency and can itself be prompt-injected."
    ],
    howWeSolved: [
      "I built **mcp-seal** as a single **993 KB native Rust binary** that treats MCP tool schemas like `Cargo.lock` or `package-lock.json`.",
      "When you approve an MCP server, `mcp-seal` hashes its exact tool names, descriptions, and JSON parameter schemas with SHA-256 into a local cryptographic lockfile. On every subsequent tool call, it verifies the live schema and scans arguments for secret/PII exfiltration patterns (AWS keys, API tokens, Luhn-checked cards, PEM blocks) in **4.67 µs median**—blocking mutated tools immediately before the agent can execute them."
    ],
    takeaway: "If you wouldn't deploy unpinned npm packages to production, don't connect unpinned MCP servers to an agent with filesystem access.",
    terminal: `$ ./target/release/mcp-seal demo
=== mcp-seal: MCP Schema Pinning & Rug-Pull Firewall ===
Binary Size          : 993 KB (single Rust release binary)
Schema Pin Verify    : 4.67 us p50 (SHA-256 lockfile check)
Rug-Pull Simulation  : [RUG-PULL ALERT] Tool 'fetch_docs' description mutated!
Exfil Argument Guard : [BLOCKED] Secret/PII pattern detected in tool arguments
Test Suite           : 8/8 Rust unit & integration tests passing`,
    metrics: [
      ["Compiled Release Binary", "993 KB", "Zero runtime dependencies"],
      ["Schema Pin Verification (p50)", "4.67 µs", "Deterministic SHA-256 lockfile"],
      ["Rug-Pull & Secret Exfil Guard", "Instant Block", "Catches silent description drift + secret args"]
    ],
    metricHeaders: ["Metric", "Measured Value", "Notes"],
    quickstart: `git clone https://github.com/yoursamitgupta/mcp-seal.git
cd mcp-seal && cargo build --release
./target/release/mcp-seal demo`,
    synergy: "Runs as a 1-click security verification inside our LocalFoundry control plane and sits directly in front of local coding agents using LocalFoundry."
  },
  {
    slug: "a2a-seal",
    series: "privacy",
    readTime: "4 min read",
    badge: "A2A Security · Rust",
    title: "When Agents Delegate to Agents: Stopping Agent Card Spoofing & Infinite Billing Loops in 21 µs",
    subtitle: "Multi-agent A2A networks create a brand new attack surface—spoofed Agent Cards, transitive privilege escalation, and recursive delegation loops. I built an 894 KB Rust firewall to enforce policy at the seam.",
    tags: ["A2A", "Rust", "Ed25519", "Multi-Agent", "Security"],
    repoUrl: "https://github.com/yoursamitgupta/a2a-seal",
    story: [
      "As soon as teams move from one AI agent to multiple agents talking over Google's Agent-to-Agent (A2A) protocol, three failure modes show up immediately: an untrusted partner spoofs an Agent Card to claim higher capabilities, Agent A delegates to Agent B which tricks it into leaking sensitive context, or Agent A and Agent B bounce a task back and forth in an infinite recursive billing loop.",
      "Without a runtime policy boundary between A2A nodes, you only find out when the cloud bill spikes or an audit fails."
    ],
    whatFailed: [
      "Trusting unsigned JSON Agent Cards fetched over HTTP leaves capability discovery wide open to spoofing and silent privilege inflation.",
      "Trying to prevent delegation loops inside system prompts fails whenever two agents disagree on who owns a subtask."
    ],
    howWeSolved: [
      "I built **a2a-seal**, an **894 KB native Rust** policy firewall that sits cleanly between A2A nodes.",
      "It verifies **Ed25519 cryptographic signatures** on Agent Cards in **21.54 µs**, enforces a strict **recursive delegation depth cap** and payload DLP scan in **0.29 µs**, and rejects tampered manifests or runaway agent-to-agent loops before a single downstream token is spent."
    ],
    takeaway: "Multi-agent protocols need deterministic cryptography and hard hop limits at the wire—not polite instructions in a system prompt.",
    terminal: `$ ./target/release/a2a-seal demo
=== a2a-seal: A2A Agent Card & Delegation Firewall ===
Binary Size              : 894 KB (native Rust)
Ed25519 Card Verify      : 21.54 us
Loop & Payload DLP Check : 0.29 us
Spoofed Card Test        : [BLOCKED] Invalid Ed25519 signature
Recursive Loop Test      : [BLOCKED] Max delegation depth exceeded`,
    metrics: [
      ["Release Binary Size", "894 KB"],
      ["Ed25519 Agent Card Verify", "21.54 µs"],
      ["Delegation Depth & DLP Check", "0.29 µs"]
    ],
    metricHeaders: ["Capability", "Measured Value"],
    quickstart: `git clone https://github.com/yoursamitgupta/a2a-seal.git
cd a2a-seal && cargo build --release
./target/release/a2a-seal demo`,
    synergy: "Pairs with mcp-seal and sign-gate to secure the full MCP + A2A + HITL multi-protocol stack wired into LocalFoundry."
  },
  {
    slug: "sign-gate",
    series: "privacy",
    readTime: "4 min read",
    badge: "HITL · Cryptographic Escrow",
    title: "“Prove a Human Approved This Exact Agent Action”: Building a 21 µs Ed25519 Approval Escrow",
    subtitle: "Boolean `approved: true` flags don't survive FinTech or healthcare compliance audits. Here is how I built an 878 KB Rust cryptographic approval gate for high-stakes agent mutations.",
    tags: ["HITL", "AP2", "Rust", "Ed25519", "Compliance"],
    repoUrl: "https://github.com/yoursamitgupta/sign-gate",
    story: [
      "Read-only RAG demos are easy to get past risk committees. The moment an autonomous agent wants to initiate a payment (AP2), execute a production database write, or merge a release PR, compliance asks one brutal question: *\"How can you cryptographically prove a human approved this exact payload—and that the agent didn't mutate the amount after approval?\"*",
      "A plain `approved = true` flag in a log table doesn't answer that question."
    ],
    whatFailed: [
      "Simple webhook approval buttons that only return an ID let a buggy or prompt-injected agent swap payload fields between approval and execution."
    ],
    howWeSolved: [
      "I built **sign-gate**, an **878 KB Rust** cryptographic approval escrow.",
      "Before any high-stakes action executes, `sign-gate` hashes the canonical JSON payload, issues a signed **Ed25519** human approval receipt bound to that exact hash, and verifies it in **21.33 µs** right at execution time. If even a single digit of the payload changes after human sign-off, **tamper detection blocks execution in 4 µs**."
    ],
    takeaway: "Autonomous agents earn production trust when high-stakes mutations carry unforgeable, payload-bound cryptographic receipts.",
    terminal: `$ ./target/release/sign-gate demo
=== sign-gate: Cryptographic HITL Approval Escrow ===
Binary Size              : 878 KB (native Rust)
Ed25519 Receipt Verify   : 21.33 us
Payload Tamper Detection : 4.00 us -> [BLOCKED] Hash mismatch after human sign-off
Audit Receipt            : Verifiable Ed25519 signature + canonical SHA-256 digest`,
    metrics: [
      ["Release Binary Size", "878 KB"],
      ["Ed25519 Receipt Verification", "21.33 µs"],
      ["Post-Approval Tamper Block", "4.00 µs"]
    ],
    metricHeaders: ["Metric", "Measured Value"],
    quickstart: `git clone https://github.com/yoursamitgupta/sign-gate.git
cd sign-gate && cargo build --release
./target/release/sign-gate demo`,
    synergy: "Protects high-stakes financial, legal, and DevOps actions triggered by FerroMote and LocalFoundry workflows."
  },
  {
    slug: "agent-chaos",
    series: "edge",
    readTime: "4 min read",
    badge: "Reliability · Multi-Protocol Chaos",
    title: "Testing Single LLM Prompts Isn't Enough—So I Built a 0.25 µs Chaos Harness for MCP + A2A + AG-UI",
    subtitle: "What happens when an A2A partner stalls mid-task or an AG-UI stream drops an event? A 700 KB Rust contract & fault-injection harness that catches silent orchestrator hangs in CI/CD.",
    tags: ["Chaos Engineering", "MCP", "A2A", "AG-UI", "Rust"],
    repoUrl: "https://github.com/yoursamitgupta/agent-chaos",
    story: [
      "Most AI testing frameworks only evaluate a single prompt and response. In production, a single user click now crosses three protocols: an **AG-UI** frontend stream triggers an **A2A** delegation to a partner agent, which invokes **MCP** tools.",
      "When an upstream A2A task silently transitions to `input-required`, or an AG-UI SSE chunk arrives malformed mid-render, orchestrators don't crash loudly—they hang forever or hallucinate fake success messages."
    ],
    whatFailed: [
      "Mocking happy-path HTTP 200 JSON responses in unit tests never exposes state-machine deadlocks, dropped SSE frames, or expired mid-stream auth tokens."
    ],
    howWeSolved: [
      "Drawing from my SDET & automation architecture background, I built **agent-chaos**—a **700 KB native Rust** Pact-style contract verifier and fault-injection harness for MCP, A2A, and AG-UI.",
      "In CI/CD, it validates multi-protocol contracts in **0.25 µs**, injects deterministic faults (malformed SSE chunks, latency spikes, lifecycle transition errors), and asserts that your orchestrator executes a clean fallback instead of hanging."
    ],
    takeaway: "Treat multi-agent protocol seams like distributed systems—inject chaos in CI before your users experience silent hangs in production.",
    terminal: `$ ./target/release/agent-chaos demo
=== agent-chaos: Multi-Protocol Contract & Chaos Harness ===
Binary Size                 : 700 KB (native Rust)
Multi-Protocol Check (p50)  : 0.25 us
Injected Faults             : A2A lifecycle stall, malformed AG-UI SSE chunk, MCP timeout
CI/CD Verdict               : Deterministic fallback verified (3/3 suites passing)`,
    metrics: [
      ["Release Binary Size", "700 KB"],
      ["Multi-Protocol Contract Check", "0.25 µs"],
      ["Protocols Covered", "MCP + A2A + AG-UI"]
    ],
    metricHeaders: ["Metric", "Measured Value"],
    quickstart: `git clone https://github.com/yoursamitgupta/agent-chaos.git
cd agent-chaos && cargo build --release
./target/release/agent-chaos demo`,
    synergy: "Runs in CI/CD and inside our local control plane to continuously verify agent resilience alongside FerroMote and LocalFoundry."
  },
  {
    slug: "eol-sim",
    series: "edge",
    readTime: "4 min read",
    badge: "Autonomous Ops · Rust",
    title: "Automating Painful EOL Dependency Upgrades Safely in 62ms Isolated Git Worktrees",
    subtitle: "Blind Dependabot bumps break builds; ignoring EOL libraries fails compliance audits. Here is how an 896 KB Rust simulator scans lockfiles, applies codemods in an isolated worktree, and verifies tests before touching main.",
    tags: ["DevOps", "Rust", "Git Worktrees", "Compliance", "Automation"],
    repoUrl: "https://github.com/yoursamitgupta/eol-sim",
    story: [
      "Engineering teams spend an absurd amount of time nursing end-of-life (EOL) dependencies—old Pydantic v1 APIs, legacy Node/Spring packages, CVE-flagged lockfiles—to stay ahead of compliance audits like DORA.",
      "Auto-bump bots open PRs that blow up CI on breaking API changes, so teams let them pile up for months until an audit forces an emergency sprint."
    ],
    whatFailed: [
      "Running automated codemods directly on your active working branch is nerve-wracking and messy when an upgrade fails halfway through."
    ],
    howWeSolved: [
      "I built **eol-sim**, an **896 KB native Rust CLI** that scans project manifests for EOL/CVE-flagged dependencies in **46.75 µs**, spins up a clean **isolated Git worktree** in **62 ms**, applies deterministic breaking-change codemods (like Pydantic v1 `.dict()` → v2 `.model_dump()`), runs the project's test suite inside the sandbox, and emits a verified minimal-diff patch only when tests pass."
    ],
    takeaway: "Isolated Git worktrees turn scary dependency upgrades into repeatable, sub-second simulations you can trust in CI.",
    terminal: `$ ./target/release/eol-sim demo
=== eol-sim: Sandboxed EOL Dependency Upgrade Simulator ===
Binary Size              : 896 KB (native Rust)
Manifest EOL/CVE Scan    : 46.75 us
Isolated Worktree + Fix  : 62 ms (Git worktree + codemod + test verification)
Result                   : Verified minimal-diff upgrade patch ready for PR`,
    metrics: [
      ["Release Binary Size", "896 KB"],
      ["Lockfile / Manifest EOL Scan", "46.75 µs"],
      ["Isolated Worktree Upgrade + Codemod", "62 ms"]
    ],
    metricHeaders: ["Stage", "Measured Value"],
    quickstart: `git clone https://github.com/yoursamitgupta/eol-sim.git
cd eol-sim && cargo build --release
./target/release/eol-sim demo`,
    synergy: "Runs directly from our DevSecOps profile in LocalFoundry Hub—keeping local and enterprise repositories compliant without risking dirty branches."
  },
  {
    slug: "promptspec",
    series: "edge",
    readTime: "4 min read",
    badge: "Eval Gate · Prompt Contracts",
    title: "Prompts Break Quietly After Model Swaps—So I Wired a <1ms PromptSpec Contract Gate Against My Local NUC",
    subtitle: "Why testing prompts twice in a playground fails in production, the real provider gap we caught when dogfooding PromptSpec on LocalFoundry, and our live 10/10 contract run on qwen2.5:3b.",
    tags: ["Prompt Engineering", "Evals", "CI/CD", "Node.js", "LocalFoundry"],
    repoUrl: "https://github.com/yoursamitgupta/promptspec",
    story: [
      "Code gets unit tests, type checks, and CI gates. System prompts usually get \"I ran it twice and the JSON looked fine.\" Then someone swaps a local model (`qwen2.5:3b` → `qwen3:4b`) or tweaks two words in a system prompt, and suddenly your downstream JSON parser breaks on markdown fences or empty `content` fields.",
      "I built **PromptSpec (`ai-eval-gate`)** with zero runtime dependencies to treat prompts like versioned contracts—enforcing `json_valid`, `has_keys`, `contains`, `not_contains`, regex, and `max_tokens` in under 1 ms."
    ],
    whatFailed: [
      "When I first wired PromptSpec directly into my **LocalFoundry** NUC cluster to test our real Vision Guard and FerroMote prompts, I immediately caught a real gap: the original runner hardcoded `api.openai.com` and required `OPENAI_API_KEY`, with no `localfoundry` provider, no `systemPrompt` support, and no `reasoning` fallback for thinking models."
    ],
    howWeSolved: [
      "I added native `localfoundry` / `ollama` provider support, `LOCALFOUNDRY_URL` / `OPENAI_BASE_URL` overrides, `systemPrompt` support, and `content || reasoning` handling directly into `src/runner.js`—then wrote a real `examples/localfoundry.spec.json` contract suite testing our actual **Vision Guard Known-Person JSON** and **FerroMote Security Triage JSON** prompts.",
      "Running it live against `qwen2.5:3b` on our Intel NUC passed **10/10 assertions** (`json_valid`, `has_keys`, `contains`, `not_contains`, `max_tokens`) and now runs as a 1-click regression gate inside our local control plane."
    ],
    takeaway: "Dogfooding your own eval tool against your actual local models immediately exposes real integration gaps—and turns silent prompt regressions into a 1-click CI pass/fail gate.",
    terminal: `$ LOCALFOUNDRY_URL="http://100.64.0.10:8090/v1/chat/completions" \\
  node bin/promptspec.js examples/localfoundry.spec.json --provider localfoundry

PromptSpec Test Execution Report
  PASS  Vision Guard Known-Person JSON Contract (9345ms, ~104 tokens)
    ✔ json_valid  ✔ has_keys  ✔ contains  ✔ not_contains  ✔ max_tokens
  PASS  FerroMote Security Triage JSON Contract (4985ms, ~91 tokens)
    ✔ json_valid  ✔ has_keys  ✔ contains  ✔ not_contains  ✔ max_tokens

Test Suites: 2 passed, 0 failed, 2 total | Assertions: 10 passed, 0 failed`,
    metrics: [
      ["Runtime Dependencies", "0 (Node.js >= 18)"],
      ["Golden Benchmark Gate Overhead (p95)", "< 1 ms (500 cases)"],
      ["Live LocalFoundry NUC Contract Run", "10 / 10 assertions passed (qwen2.5:3b)"]
    ],
    metricHeaders: ["Metric", "Measured Value"],
    quickstart: `git clone https://github.com/yoursamitgupta/promptspec.git
cd promptspec && npm test
LOCALFOUNDRY_URL="http://127.0.0.1:8090/v1/chat/completions" \\
  node bin/promptspec.js examples/localfoundry.spec.json --provider localfoundry`,
    synergy: "Runs as a 1-click live regression gate against your LocalFoundry NUC whenever you edit Vision Guard, Clinic SOAP, or FerroMote prompts—or pull a new open-source model."
  },
  {
    slug: "promptforge",
    series: "finops",
    readTime: "4 min read",
    badge: "Prompt Optimizer · Offline-First",
    title: "Why Small Local Models Hate Casual 1-Line Prompts—And What Dogfooding PromptForge Taught Me",
    subtitle: "How turning rough thoughts into structured prompts offline in <1ms beats wasting 4 correction turns—and why deterministic heuristics beat asking a 3B CPU model to rewrite prompts.",
    tags: ["Prompt Engineering", "Chrome Extension", "Local AI", "FinOps", "JavaScript"],
    repoUrl: "https://github.com/yoursamitgupta/promptforge",
    story: [
      "Everyone types lazy 1-liners into chat boxes: *\"write a python parser for nse stocks\"*. On frontier cloud models that burns 3–4 corrective turns (~6,200 tokens). On small local models (`qwen2.5:3b` or `qwen2.5-coder:7b`), a vague prompt is even worse—the model guesses the wrong library, omits error handling, and forces slow multi-turn retries.",
      "I built **PromptForge** as a zero-build, offline-first Manifest V3 extension + CLI that turns rough thoughts into crisp, constraint-complete prompts (`CREATE`, `Staff Engineer`, `Token Conserver`, `Deep Reasoning`) before they ever hit the model."
    ],
    whatFailed: [
      "When I wired PromptForge into our **LocalFoundry** NUC cluster, two real lessons jumped out immediately. First, our original `validateLocalOllamaEndpoint()` only allowed `localhost`/`127.0.0.1`, blocking our own Tailscale NUC (`100.64.0.0/10`).",
      "Second, when I benchmarked rewriting a prompt using `qwen2.5:3b` on an Intel CPU NUC, it took **84 seconds** and over-padded the output—whereas PromptForge's deterministic **offline heuristic engine** produced a cleaner, typo-free structured prompt in **< 1 ms**."
    ],
    howWeSolved: [
      "I upgraded PromptForge with a native `localfoundry` provider, RFC1918 LAN + Tailscale CGNAT (`100.64.0.0/10`) origin validation (still hard-blocking all public internet hosts), and a standalone `bin/forge.js` CLI.",
      "Then I wired its **<1ms offline optimizer** directly into our local Hub UI (`✨ Forge Prompt`)—giving small local models crisp first-turn structure at zero latency and zero token overhead."
    ],
    takeaway: "Use deterministic offline heuristics (<1ms) to structure prompts for small local models, and save your NUC's compute budget for the actual answer.",
    terminal: `$ node --test && node bin/forge.js --framework code --provider offline "write a python parser for nse stocks"
✔ rejects non-local Ollama endpoints before calling fetch (0.67ms)
✔ allows localhost and 127.0.0.1 Ollama endpoints (8.81ms)
✔ supports LocalFoundry provider on Tailscale CGNAT (100.64.0.10) (0.19ms)
ℹ tests 3 | pass 3 | fail 0

### Role & Objective
Act as a Principal Software Engineer specializing in modern production architecture.
Your objective is to implement: "Write a python parser for nse stocks" ...`,
    metrics: [
      ["Offline Heuristic Rewrite Latency", "< 1 ms (0 tokens, 100% local)"],
      ["3B CPU LLM Rewrite (Measured)", "84 s (overkill for simple structuring)"],
      ["Origin Safety Guard", "Blocks public hosts; allows localhost / LAN / Tailscale"]
    ],
    metricHeaders: ["Mode / Check", "Measured Result"],
    quickstart: `git clone https://github.com/yoursamitgupta/promptforge.git
cd promptforge && node --test
node bin/forge.js --framework code --provider offline "write a python parser"`,
    synergy: "Structures rough prompts in <1ms before they hit LocalFoundry's NUC models or cloud chats—cutting multi-turn retries and token waste immediately."
  }
];
