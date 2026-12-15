/* Published OSS Engineering Articles — LocalFoundry & Local AI Cloud Series */
window.BLOG_POSTS = [
  {
    slug: "localfoundry",
    date: "2026-12-15",
    readTime: "4 min read",
    badge: "Flagship · Local AI Cloud",
    title: "Your Dusty Intel NUCs Aren't E-Waste—They're a $0/Month Private AI Cloud (+82% Faster Prompt Eval)",
    summary: "How LocalFoundry tunes Intel i5-7260U NUCs to 25.62 tok/s (+82% over untuned Ollama), adds a Virtual Context Engine (<=6,144 tokens) with code folding, and powers a private multi-node Local AI Cloud.",
    tags: ["Local AI", "Ollama", "Python", "LLMOps", "Self-Hosted"],
    repoUrl: "https://github.com/yoursamitgupta/localfoundry",
    problem: "Every developer tries local LLMs the same way: install Ollama with defaults, watch CPU prefill stall for 60 seconds when Cursor sends a 30K-token prompt, and give up back to $200/month cloud APIs.",
    terminal: `=== LocalFoundry Real Measured Benchmarks (Identical Intel i5-7260U NUCs) ===
Untuned Ollama Defaults (PARALLEL=2, FP16 KV)  : 14.04 tok/s eval | 6.06 tok/s gen | Thrashing
Intel Kaby Lake Vulkan iGPU (tested & reverted): 14.29 tok/s eval | 6.14 tok/s gen | -44% prefill
LocalFoundry Tuned AVX2 CPU (FlashAttn + q8_0) : 25.62 tok/s eval (+82%) | 7.18 tok/s gen
Virtual Context Engine (vce.py)                : <= 6,144 input tokens + async 1.5B shadow memory
Smart Intent Router (<0.1ms)                   : auto-routes code / reasoning / fast across nodes`,
    metrics: [
      ["Untuned Ollama Defaults", "14.04 tok/s", "6.06 tok/s", "Slow & thrashing"],
      ["Intel Vulkan iGPU (measured & reverted)", "14.29 tok/s", "6.14 tok/s", "Slower prefill & resets"],
      ["LocalFoundry Tuned AVX2 CPU", "25.62 tok/s (+82%)", "7.18 tok/s", "Production $0/mo cloud"]
    ],
    metricHeaders: ["Setup (Intel i5-7260U)", "Prompt Eval", "Generation", "Verdict"],
    quickstart: `git clone https://github.com/yoursamitgupta/localfoundry.git
cd localfoundry && pip install -e .`,
    synergy: "This is the core $0/month Local AI Cloud backbone powering llm-smart-route fallback, pii-airlock hybrid privacy, context-slimmer coding loops, ferromote edge agents, and local-content-engine."
  },
  {
    slug: "llm-smart-route",
    date: "2026-12-15",
    readTime: "3 min read",
    badge: "FinOps · Local AI Router",
    title: "Stop Paying Frontier Prices to Format JSON: <0.2ms LLM Cost Routing & Semantic Caching",
    summary: "llm-smart-route is an OpenAI-compatible proxy that serves repeat prompts from a local trigram cache in <2ms ($0.00) and routes simple prompts straight to your LocalFoundry AI Cloud.",
    tags: ["FinOps", "Local AI", "Node.js", "LLMOps"],
    repoUrl: "https://github.com/yoursamitgupta/llm-smart-route",
    problem: "Most LLM apps treat every trivial classification or JSON-formatting prompt like a PhD thesis defense—sending it to expensive frontier models and paying full price again on every near-duplicate query.",
    terminal: `$ npm run benchmark
=== llm-smart-route Cost & Latency Benchmark ===
Total Routed Queries          : 2,000
p50 Routing + Cache Overhead  : < 0.2 ms
Cache Hit Latency             : < 2 ms ($0.00 API cost)
Repetitive Workload Hit Rate  : ~75%`,
    metrics: [
      ["Total Routed Queries", "2,000"],
      ["p50 Routing + Cache Overhead", "< 0.2 ms"],
      ["Cache Hit Rate (Repetitive Workloads)", "~75% ($0.00)"]
    ],
    metricHeaders: ["Metric", "Measured Value"],
    quickstart: `git clone https://github.com/yoursamitgupta/llm-smart-route.git
cd llm-smart-route && npm install && npm run benchmark`,
    synergy: "Acts as the FinOps front door to LocalFoundry: simple and repetitive prompts stay on your $0/month Local AI Cloud while only complex reasoning escalates to cloud APIs."
  },
  {
    slug: "pii-airlock",
    date: "2026-12-15",
    readTime: "3 min read",
    badge: "Privacy · GDPR / DPDP",
    title: "Using Cloud LLMs Under GDPR / DPDP with 0.019ms Local PII Tokenization: Inside pii-airlock",
    summary: "pii-airlock sits on 127.0.0.1 as a reversible OpenAI-compatible token vault proxy—scrubbing 250 PII entities in 0.79ms and re-hydrating responses in 0.044ms.",
    tags: ["Privacy", "GDPR", "DPDP", "Python", "AI Security"],
    repoUrl: "https://github.com/yoursamitgupta/pii-airlock",
    problem: "Organizations want frontier cloud reasoning (Claude, GPT, Gemini), but GDPR, DPDP, and HIPAA rules prohibit raw customer names, emails, SSNs, PANs, or account numbers from leaving their VPC.",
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
    metricHeaders: ["Payload Profile", "Sanitize Median", "Re-hydrate Median", "Total P95"],
    quickstart: `pip install pii-airlock
# Point any OpenAI SDK client at http://127.0.0.1:8080/v1`,
    synergy: "Pairs with LocalFoundry to create a hybrid airlock: sensitive tasks run locally, and any task escalated to cloud frontier APIs only ever transmits reversible opaque tokens."
  },
  {
    slug: "context-slimmer",
    date: "2026-12-15",
    readTime: "3 min read",
    badge: "Context Compression · MCP",
    title: "Cutting Coding-Agent Context Tokens by 79.9% in 1.64ms: AST-Aware Packing with context-slimmer",
    summary: "Stop burning 80% of your context window pasting function bodies an LLM didn't need. context-slimmer packs repos deterministically within strict token budgets (79.9% saved in 1.64ms) and ships a stdio MCP server—complementing our zero-dep CLI context-slim.",
    tags: ["Local AI", "AST", "MCP", "Node.js", "AI Coding"],
    repoUrl: "https://github.com/yoursamitgupta/context-slimmer",
    problem: "Pasting 800-line service files into Cursor, Claude Code, or a local 7B/14B Ollama model wastes tokens on boilerplate, triggers Lost-in-the-Middle hallucinations, and causes slow CPU prefill stalls.",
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
    synergy: "Essential companion for LocalFoundry: shrinking repo context by ~80% keeps prompts comfortably inside fast 4K–8K local context windows without losing a single type or function signature."
  },
  {
    slug: "ferromote",
    date: "2026-12-15",
    readTime: "4 min read",
    badge: "Rust · Edge AI Agents",
    title: "Compiling Declarative AI Agents into 312 KB Native Rust Binaries (99.8% Less RAM Than Python)",
    summary: "FerroMote compiles .agent DSL files into 312 KB zero-crate Rust binaries with 3.41 MB peak RSS (vs. 1,800 MB Python stacks), 0.15ms cold start, and 0.006ms SQLi guardrails.",
    tags: ["Rust", "AI Agents", "Edge AI", "Compilers", "Local AI"],
    repoUrl: "https://github.com/yoursamitgupta/ferromote",
    problem: "Shipping a simple declarative AI agent in Python routinely produces a 650 MB – 2.5 GB container image, consumes ~1.8 GB of RAM, takes 2.5–6 seconds to cold-start, and wastes tokens retrying malformed JSON.",
    terminal: `$ git clone https://github.com/yoursamitgupta/ferromote.git && cd ferromote && cargo run -- demo
=== FerroMote AOT Rust Agent Footprint ===
Distributable Binary Size : 312 KB (0.30 MB vs. 650 MB - 2.5 GB Python venv)
Runtime Peak RSS          : 3.41 MB (99.8% reduction vs. ~1,800 MB Python)
Cold-Start Latency        : 0.15 ms (vs. 2,500 - 6,000 ms)
System-1 SQLi Guardrail   : 0.006 ms (PII / SQLi blocked locally)
Malformed JSON Retries    : 0 (compiled GBNF grammar)`,
    metrics: [
      ["Distributable Size", "650 MB – 2.5 GB", "312 KB (0.30 MB)"],
      ["Runtime Peak RSS", "~1,800 MB", "3.41 MB (99.8% less)"],
      ["Cold-Start Latency", "2,500 – 6,000 ms", "0.15 ms"],
      ["System-1 SQLi Guardrail", "15 – 80 ms", "0.006 ms"]
    ],
    metricHeaders: ["Metric", "Typical Python Agent Stack", "FerroMote AOT Binary"],
    quickstart: `git clone https://github.com/yoursamitgupta/ferromote.git
cd ferromote && cargo run -- demo`,
    synergy: "Compiles tiny loopback-only edge agents that connect directly to your LocalFoundry Local AI Cloud with compiled GBNF grammars—zero Python, zero external crates, zero egress."
  },
  {
    slug: "tokenmeter",
    date: "2026-12-15",
    readTime: "2 min read",
    badge: "FinOps · CLI HUD",
    title: "So Your Friday Agent Experiment Doesn't Become Monday's Billing Surprise: TokenMeter CLI HUD",
    summary: "A zero-dependency local CLI spend ledger and terminal HUD tracking OpenAI, Anthropic, Gemini, DeepSeek, Groq, and local Ollama token spend in one place.",
    tags: ["FinOps", "CLI", "Node.js", "DevTools"],
    repoUrl: "https://github.com/yoursamitgupta/tokenmeter",
    problem: "When you bounce between Claude, GPT-4o, Gemini, DeepSeek, Groq, and local Ollama in the same afternoon, you have no single local place to see your daily burn rate until the invoice lands.",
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
    synergy: "Tracks cloud spend side-by-side with your $0.00 LocalFoundry Local AI Cloud sessions so you can prove exact monthly dollar savings."
  },
  {
    slug: "local-content-engine",
    date: "2026-12-15",
    readTime: "3 min read",
    badge: "Dogfooding · Local AI Cloud",
    title: "Dogfooding My Local AI Cloud: Turning Real OSS Benchmarks into Blog & LinkedIn Drafts for $0/Month",
    summary: "How local-content-engine connects to our private LocalFoundry Intel NUC cluster to turn real repository benchmark receipts and diffs into structured technical content drafts at $0/month.",
    tags: ["Local AI", "Python", "Ollama", "Build In Public"],
    repoUrl: "https://github.com/yoursamitgupta/localfoundry",
    problem: "Engineers build great open-source tools every week and then let them sit quietly because turning raw benchmarks and git diffs into blog + LinkedIn + HN drafts takes hours—and generic cloud writers hallucinate fluff.",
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
    synergy: "Runs 24/7 directly on LocalFoundry—turning verified OSS proofs into ready-to-review blog and LinkedIn drafts with zero cloud token spend."
  }
];
