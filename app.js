/* =========================================================
   AMIT GUPTA PORTFOLIO — app.js
   Interactive AI Learning Concepts + Neural Canvas + UI
   ========================================================= */

// ─── Neural Canvas Background ───────────────────────────────
(function initCanvas() {
  const canvas = document.getElementById('neuralCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, nodes = [], rafId;
  const NODE_COUNT = 55;
  const MAX_DIST = 160;

  function resize() {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  function createNodes() {
    nodes = Array.from({ length: NODE_COUNT }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 2 + 1.2,
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    // edges
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MAX_DIST) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(99,102,241,${0.4 * (1 - dist / MAX_DIST)})`;
          ctx.lineWidth = 0.6;
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }
    }
    // nodes
    nodes.forEach(n => {
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(99,102,241,0.7)';
      ctx.fill();
    });
    // move
    nodes.forEach(n => {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > W) n.vx *= -1;
      if (n.y < 0 || n.y > H) n.vy *= -1;
    });
    rafId = requestAnimationFrame(draw);
  }

  resize(); createNodes(); draw();
  window.addEventListener('resize', () => { resize(); createNodes(); });
})();

// ─── Nav scroll state & Scroll-Spy ──────────────────────────
const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"], .nav-mobile a[href^="#"]'));
const trackedSections = Array.from(document.querySelectorAll('section[id]'));

function updateActiveNav() {
  const navEl = document.getElementById('nav');
  if (navEl) navEl.classList.toggle('scrolled', scrollY > 40);

  if (trackedSections.length === 0) return;

  const scrollPos = window.scrollY + 140;
  const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;

  let activeId = '';
  if (nearBottom) {
    activeId = trackedSections[trackedSections.length - 1].id;
  } else {
    for (const sec of trackedSections) {
      if (scrollPos >= sec.offsetTop) {
        activeId = sec.id;
      }
    }
  }

  navLinks.forEach((link) => {
    const isMatch = activeId && link.getAttribute('href') === `#${activeId}`;
    link.classList.toggle('active', Boolean(isMatch));
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });
window.addEventListener('load', updateActiveNav);
updateActiveNav();

// ─── Mobile Menu ────────────────────────────────────────────
document.getElementById('menuBtn').addEventListener('click', () => {
  document.getElementById('navMobile').classList.toggle('open');
});
document.querySelectorAll('.nav-mobile a').forEach(a => {
  a.addEventListener('click', () => document.getElementById('navMobile').classList.remove('open'));
});

// ─── Counter Animation ──────────────────────────────────────
function animateCounters() {
  document.querySelectorAll('.hstat-num').forEach(el => {
    const target = +el.dataset.target;
    let current = 0;
    const step = target / 50;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current);
      if (current >= target) clearInterval(timer);
    }, 25);
  });
}
const heroObs = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) { animateCounters(); heroObs.disconnect(); }
}, { threshold: 0.3 });
const heroEl = document.querySelector('.hero');
if (heroEl) heroObs.observe(heroEl);

// ─── Fade-in on scroll ──────────────────────────────────────
const fadeObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.project-card, .stack-col, .domain-card, .lead-card, .principle-card, .note-card, .impact-card').forEach(el => {
  el.classList.add('fade-in');
  fadeObs.observe(el);
});
document.querySelectorAll('.fade-in').forEach(el => {
  const rect = el.getBoundingClientRect();
  if (rect.top < window.innerHeight && rect.bottom > 0) el.classList.add('visible');
});

// ─── Card mouse glow ────────────────────────────────────────
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width * 100).toFixed(1);
    const y = ((e.clientY - rect.top) / rect.height * 100).toFixed(1);
    card.style.setProperty('--mx', x + '%');
    card.style.setProperty('--my', y + '%');
  });
});

// ─── GitHub Star Counts (best-effort, no CORS issues via API) ──
async function fetchStars() {
  const badges = document.querySelectorAll('.stars-badge[data-repo]');
  for (const badge of badges) {
    try {
      const r = await fetch(`https://api.github.com/repos/${badge.dataset.repo}`, {
        headers: { Accept: 'application/vnd.github+json' }
      });
      if (r.ok) {
        const d = await r.json();
        badge.textContent = `★ ${d.stargazers_count}`;
      }
    } catch (_) { /* silent fail */ }
  }
}
fetchStars();

// ═══════════════════════════════════════════════════════════
// FIELD DEPLOYMENT CASE STUDIES (3 AI-ERA PILLARS)
// ═══════════════════════════════════════════════════════════

const PILLAR_LABELS = {
  guardrails: 'Pillar 1 · Agentic Runtime & Deterministic Guardrails',
  mcp: 'Pillar 2 · Enterprise Data & MCP Integrations',
  evals: 'Pillar 3 · AI Observability & Automated Evals',
};

const CASE_STUDIES = [
  {
    id: 'localfoundry',
    pillar: 'guardrails',
    featured: true,
    icon: '🏭',
    title: 'LocalFoundry (localfoundry)',
    badges: ['MIT', 'Zero-Egress', 'Mobile PWA'],
    constraint:
      'Running local LLMs on commodity Intel NUCs/mini-PCs with default settings causes 3–4 tok/s stalls, RAM swapping, and fragmented tooling across home devices.',
    architecture:
      'Hardware auto-tuner (Flash Attention, Q8_0 KV, zram, dynamic num_ctx), Virtual Context Engine (Sink pinning + middle AST code folding + async 1.5B shadow memory), Smart Intent Router + Parallel Multi-Node Map-Reduce, and a Gemini-style 5-tab Mobile PWA over Tailscale.',
    metrics: [
      { label: '+82% prefill (25.62 tok/s) · +18.5% gen on Intel i5 NUC', kind: 'measured' },
      { label: '0 MB swap · 3-node Tailscale Mesh · MIT', kind: 'measured' },
    ],
    quickstart: 'git clone https://github.com/yoursamitgupta/localfoundry && cd localfoundry && pip install -e . && localfoundry probe',
    repo: 'yoursamitgupta/localfoundry',
    repoUrl: 'https://github.com/yoursamitgupta/localfoundry',
    demoUrl: 'https://github.com/yoursamitgupta/localfoundry#60-second-quickstart',
    adrDiagram: `Mobile PWA (/ui) / IDE ──▶ localfoundry serve (:8090/v1)
                                   │
             ┌─────────────────────┼─────────────────────┐
             ▼                     ▼                     ▼
   Virtual Context Engine   Smart Intent Router   Parallel Map-Reduce
   (<=6K Budget + Folding)  (code/reason/fast)    (Dual-NUC Combine)
             └─────────────────────┬─────────────────────┘
                                   ▼
            Mac M4 (Heavy) │ NUC #2 (Fast 3B) │ NUC #1 (Coder 7B)`,
    tradeoffs:
      'Measured AVX2 CPU (25.62 tok/s) beat Kaby Lake Vulkan iGPU (14.29 tok/s) on identical i5-7260U NUCs; keeps pure Python stdlib + httpx/pyyaml with SQLite cross-device history.',
  },
  {
    id: 'mcp-shield',
    pillar: 'guardrails',
    featured: true,
    icon: '🔐',
    title: 'MCPShield (mcp-guard)',
    badges: ['Apache-2.0', 'Zero-Egress'],
    constraint:
      'MCP agents with bash_exec, fs_write, and SQL access are exposed to indirect prompt injection from untrusted issues/emails; using a second frontier LLM adds ~1,500ms latency.',
    architecture:
      'Local stdio/SSE JSON-RPC proxy combining YAML/JSON rules, PII redaction, and calibrated ONNX INT8 scoring to block unsafe calls in <50ms and emit JSONL/OTel audit logs.',
    metrics: [
      { label: '100% precision · 0.000ms p50 (4k evals)', kind: 'measured' },
      { label: '86.0 MB RSS · Apache-2.0', kind: 'measured' },
    ],
    quickstart: 'git clone https://github.com/yoursamitgupta/mcp-shield && cd mcp-shield && npm run demo',
    repo: 'yoursamitgupta/mcp-shield',
    repoUrl: 'https://github.com/yoursamitgupta/mcp-shield',
    demoUrl: 'https://github.com/yoursamitgupta/mcp-shield#60-second-quickstart--copy-paste-integrations',
    adrDiagram: `MCP Client ──(stdio / SSE)──▶ mcp-guard Proxy
                                   │
         ┌─────────────────────────┼─────────────────────────┐
         ▼                         ▼                         ▼
   PII Redactor           YAML/JSON Policy Gate       Calibrated Scorer
         └─────────────────────────┬─────────────────────────┘
                                   ▼
             { noul, score, choice } ──▶ ALLOW | -32600 BLOCK + JSONL`,
    tradeoffs:
      'Runs deterministic regex + privilege gates in <1ms before any ML tensor allocation. Zero-egress guarantee with Apache-2.0 licensing.',
  },
  {
    id: 'llm-smart-route',
    pillar: 'guardrails',
    featured: true,
    icon: '🧭',
    title: 'LLMSmartRoute (llm-smart-route)',
    badges: ['Apache-2.0', 'OpenAI Proxy'],
    constraint:
      'Teams route trivial formatting and repetitive queries straight to expensive frontier APIs, burning token budget and suffering multi-second latency tails.',
    architecture:
      'OpenAI-compatible /v1/chat/completions HTTP proxy with a local trigram semantic cache (<2ms hit) and complexity-based router (Ollama/lightweight vs frontier) with live telemetry.',
    metrics: [
      { label: '0.001ms p50 / 0.026ms p99 (2k queries)', kind: 'measured' },
      { label: '87.3 MB RSS · Apache-2.0', kind: 'measured' },
    ],
    quickstart: 'git clone https://github.com/yoursamitgupta/llm-smart-route && cd llm-smart-route && npm run demo',
    repo: 'yoursamitgupta/llm-smart-route',
    repoUrl: 'https://github.com/yoursamitgupta/llm-smart-route',
    demoUrl: 'https://github.com/yoursamitgupta/llm-smart-route#60-second-quickstart--copy-paste-integrations',
    adrDiagram: `OpenAI SDK ──▶ llm-smart-route (/v1/chat/completions)
                         │
               ┌─────────┴─────────┐
         [Cache Hit <2ms]     [Cache Miss]
               │                   │
               ▼                   ▼
         $0.00 Response    Complexity Classifier
                           ├── Simple ──▶ Local Ollama ($0)
                           └── Complex ─▶ Frontier API`,
    tradeoffs:
      'Local trigram cosine similarity avoids paying for cloud embeddings on cache lookup while remaining 100% VPC/offline compatible.',
  },
  {
    id: 'promptforge',
    pillar: 'guardrails',
    featured: false,
    icon: '🔥',
    title: 'PromptForge',
    badges: ['Chrome MV3', 'Local-First'],
    constraint:
      'Engineers and analysts lose cycles to vague prompts and multi-turn conversational drift across Claude, ChatGPT, Gemini, and Copilot without leaking proprietary context.',
    architecture:
      'Zero-telemetry Manifest V3 content-script compiler with Shadow DOM isolation that enforces role, constraints, and output-contract structure directly inside web chatboxes.',
    metrics: [
      { label: 'Chrome Manifest V3 · Shadow DOM', kind: 'measured' },
      { label: '100% local · 0 telemetry', kind: 'measured' },
    ],
    quickstart: 'git clone https://github.com/yoursamitgupta/promptforge.git && open chrome://extensions',
    repo: 'yoursamitgupta/promptforge',
    repoUrl: 'https://github.com/yoursamitgupta/promptforge',
    demoUrl: 'https://github.com/yoursamitgupta/promptforge#readme',
    adrDiagram: `Raw User Intent ──▶ MV3 Shadow DOM Overlay
                         │
                         ▼
         Intent Classifier + Constraint Templates
                         │
                         ▼
     Structured Super-Prompt ──▶ Claude / ChatGPT / Gemini / Copilot`,
    tradeoffs:
      'Chose pure client-side MV3 execution over a SaaS proxy so enterprise prompts never leave the user browser.',
  },
  {
    id: 'domheal',
    pillar: 'guardrails',
    featured: false,
    icon: '🩺',
    title: 'DomHeal',
    badges: ['Playwright', 'System-1'],
    constraint:
      'E2E suites break on Tailwind/CSS refactors; calling Vision LLMs (GPT-4o) per broken selector adds 3–5s latency and ~$38.50 per 1k heals.',
    architecture:
      'Local DOM candidate extractor + structural scorer (ARIA, innerText, data-* attributes, tag/role) that synthesizes resilient selectors and escalates to VLM only below 0.72 confidence.',
    metrics: [
      { label: '100% top-1 on 1k DOM runs (<1ms)', kind: 'measured' },
      { label: '<80ms p95 · 91.8% vs VLM', kind: 'target' },
    ],
    quickstart: 'git clone https://github.com/yoursamitgupta/domheal.git && cd domheal && npm test',
    repo: 'yoursamitgupta/domheal',
    repoUrl: 'https://github.com/yoursamitgupta/domheal',
    demoUrl: 'https://github.com/yoursamitgupta/domheal#run-tests--benchmarks',
    adrDiagram: `page.click(selector) ──[throws]──▶ DOM Candidate Extractor
                                         │
                                         ▼
                           Structural Scorer (cutoff 0.72)
                                 ├── >= 0.72 ──▶ Synthesize [data-testid] & Retry
                                 └── <  0.72 ──▶ Escalate to FALLBACK_TO_VLM`,
    tradeoffs:
      'Prioritizes deterministic accessibility/test-id attributes over brittle XPath/CSS chains so healed selectors stay readable in PR diffs.',
  },
  {
    id: 'infra-shift',
    pillar: 'mcp',
    featured: false,
    icon: '🔄',
    title: 'InfraShift (infra-shift)',
    badges: ['Apache-2.0', 'Zero-Egress CLI'],
    constraint:
      'Teams migrating off commercially restricted Docker, Terraform, or Redis licenses face manual config rewrites, rootless Podman port/socket breakages, and missing CI parity checks.',
    architecture:
      'Modular Python CLI (scan, migrate, verify, demo) translating Docker->Podman, Terraform->OpenTofu, and Redis->Valkey into .infrashift-out/ with MIGRATION_REPORT.md and parity verification.',
    metrics: [
      { label: '1.03ms p50 / 1.41ms p95 (100 repos)', kind: 'measured' },
      { label: 'Apache-2.0 · 4/4 tests passing', kind: 'measured' },
    ],
    quickstart: 'git clone https://github.com/yoursamitgupta/infra-shift && cd infra-shift && PYTHONPATH=src python3 -m infrashift.cli demo',
    repo: 'yoursamitgupta/infra-shift',
    repoUrl: 'https://github.com/yoursamitgupta/infra-shift',
    demoUrl: 'https://github.com/yoursamitgupta/infra-shift#60-second-quickstart',
    adrDiagram: `Repository ──▶ Scanner ──▶ Track Plugins (docker | terraform | redis)
                                  │
                                  ▼
              .infrashift-out/ + MIGRATION_REPORT.md ──▶ Parity Gate (verify)`,
    tradeoffs:
      'Zero external Python dependencies and non-destructive .infrashift-out/ output by default so teams can audit diffs before applying in-place.',
  },
  {
    id: 'context-slim',
    pillar: 'mcp',
    featured: true,
    icon: '⚡',
    title: 'ContextSlim',
    badges: ['AST Minifier', '0 Deps'],
    constraint:
      'Stuffing full source files into coding agents (Cursor, Claude Code, Aider) blows up context budgets, spikes API bills, and degrades retrieval accuracy.',
    architecture:
      'Zero-dependency JS/Python AST context minifier that strips function bodies while preserving signatures, types, exports, and docstrings for LLM/MCP context injection.',
    metrics: [
      { label: '87.1% token cut (1,475 → 191)', kind: 'measured' },
      { label: '0 runtime dependencies', kind: 'measured' },
    ],
    quickstart: 'git clone https://github.com/yoursamitgupta/context-slim && cd context-slim && npm test',
    repo: 'yoursamitgupta/context-slim',
    repoUrl: 'https://github.com/yoursamitgupta/context-slim',
    demoUrl: 'https://github.com/yoursamitgupta/context-slim#readme',
    adrDiagram: `Repo Source Files ──▶ JS / Python AST Parser
                            │
                            ▼
            Strip Bodies · Keep Types & Docstrings
                            │
                            ▼
          Compact Structural Map ──▶ Coding Agent / MCP Context`,
    tradeoffs:
      'Chose structural AST skeletons over lossy LLM summarization so symbol names and type contracts remain 100% exact.',
  },
  {
    id: 'finedge',
    pillar: 'mcp',
    featured: false,
    icon: '💳',
    title: 'FinEdge',
    badges: ['Edge AI', 'PII Redactor'],
    constraint:
      'Multi-region banking SMS and receipts contain sensitive account numbers, balances, and UPI VPAs that cannot be sent to cloud LLM APIs.',
    architecture:
      'Offline-first local pipeline: sub-1ms regex PII masker → multi-currency extractor (INR/USD/GBP/EUR) → local intent classifier → deterministic card-reward optimizer.',
    metrics: [
      { label: '2,000 txns sub-ms local', kind: 'measured' },
      { label: '<20ms p95 · 0 cloud calls', kind: 'target' },
    ],
    quickstart: 'git clone https://github.com/yoursamitgupta/finedge && cd finedge && npm test',
    repo: 'yoursamitgupta/finedge',
    repoUrl: 'https://github.com/yoursamitgupta/finedge',
    demoUrl: 'https://github.com/yoursamitgupta/finedge#readme',
    adrDiagram: `Raw Bank/UPI SMS ──▶ Sub-1ms PII Regex Masker
                           │  [Redacts A/C, Card, Bal, UPI VPA]
                           ▼
             Local Classifier + Card Reward Engine
                           │
                           ▼
        Encrypted Local Ledger Entry + Optimal Card ID`,
    tradeoffs:
      'PII redaction executes deterministically before any downstream classification or storage step, eliminating accidental leakage.',
  },
  {
    id: 'gitstory',
    pillar: 'mcp',
    featured: false,
    icon: '🗺️',
    title: 'GitStory',
    badges: ['Git CLI', 'Mermaid'],
    constraint:
      'Large enterprise PRs stall in review because reviewers lack a quick architectural map of which layers (API, DB, UI) changed.',
    architecture:
      'Zero-dependency git diff parser that classifies touched modules into architectural layers and emits Mermaid flowcharts plus reviewer checklists.',
    metrics: [
      { label: '4/4 unit tests passing', kind: 'measured' },
      { label: '0 external deps · local CLI', kind: 'measured' },
    ],
    quickstart: 'git clone https://github.com/yoursamitgupta/gitstory && cd gitstory && npm test',
    repo: 'yoursamitgupta/gitstory',
    repoUrl: 'https://github.com/yoursamitgupta/gitstory',
    demoUrl: 'https://github.com/yoursamitgupta/gitstory#usage',
    adrDiagram: `git diff / HEAD ──▶ Diff Layer Classifier (API / UI / DB / Logic)
                           │
                           ▼
          Mermaid Flowchart + Impacted Symbols + Checklist`,
    tradeoffs:
      'Generates deterministic Mermaid diagrams from local git diffs without requiring cloud LLM tokens in CI.',
  },
  {
    id: 'robotframework-aiguard',
    pillar: 'evals',
    featured: true,
    icon: '🤖',
    title: 'RobotFramework AIGuard',
    badges: ['Apache-2.0', 'PyPI Library'],
    constraint:
      'Robot Framework enterprise QA suites lack deterministic AI guardrails, PII redaction, and schema assertions—forcing teams to choose between brittle string checks or slow cloud LLM judges.',
    architecture:
      'PyPI Robot Framework keyword library (Assert JSON Schema Contract, Redact Sensitive Data, Assert Policy Compliance, Verify Semantic Equivalence) with <10ms deterministic checks and local Ollama fallback.',
    metrics: [
      { label: '<10ms deterministic schema & PII gate', kind: 'target' },
      { label: 'Apache-2.0 · Zero-Egress', kind: 'measured' },
    ],
    quickstart: 'git clone https://github.com/yoursamitgupta/robotframework-aiguard && cd robotframework-aiguard && python3 -m unittest discover -s tests',
    repo: 'yoursamitgupta/robotframework-aiguard',
    repoUrl: 'https://github.com/yoursamitgupta/robotframework-aiguard',
    demoUrl: 'https://github.com/yoursamitgupta/robotframework-aiguard#readme',
    adrDiagram: `Robot Test Suite ──▶ AIGuard Keywords
                         ├── Assert JSON Schema Contract (<10ms)
                         ├── Redact Sensitive Data (PII Masker)
                         ├── Assert Policy Compliance (SQL/Injection)
                         └── Verify Semantic Equivalence (Local Ollama Fallback)`,
    tradeoffs:
      'Runs deterministic schema, regex, and cosine checks locally before ever invoking a local Ollama model, keeping CI suites fast and deterministic.',
  },
  {
    id: 'ai-eval-gate',
    pillar: 'evals',
    featured: true,
    icon: '⚖️',
    title: 'AIEvalGate (ai-eval-gate)',
    badges: ['MIT', 'GitHub Action + Python'],
    constraint:
      'Pull Requests modifying prompts or RAG pipelines ship silent JSON schema and latency regressions without automated PR comments.',
    architecture:
      'Standalone GitHub Action (action.yml) + Python CLI evaluating golden-dataset.jsonl + eval-gate.yaml (schema, policy regex, p95 latency, optional Ollama judge) and posting PR regression reports.',
    metrics: [
      { label: '500 cases in 0.79ms · 0.00ms p95', kind: 'measured' },
      { label: 'MIT · Zero-Egress', kind: 'measured' },
    ],
    quickstart: 'git clone https://github.com/yoursamitgupta/ai-eval-gate && cd ai-eval-gate && PYTHONPATH=src python3 -m ai_eval_gate.cli demo',
    repo: 'yoursamitgupta/ai-eval-gate',
    repoUrl: 'https://github.com/yoursamitgupta/ai-eval-gate',
    demoUrl: 'https://github.com/yoursamitgupta/ai-eval-gate#60-second-quickstart',
    adrDiagram: `PR Trigger ──▶ ai-eval-gate (action.yml + Python CLI)
                      │
                      ▼
       golden-dataset.jsonl + eval-gate.yaml
                      │
                      ▼
     PASS / FAIL Markdown Comment on Pull Request`,
    tradeoffs:
      'Composite GitHub Action + pure-Python stdlib core keeps CI setup under 10 seconds with zero heavy dependencies.',
  },
  {
    id: 'promptspec',
    pillar: 'evals',
    featured: true,
    icon: '📋',
    title: 'PromptSpec (ai-eval-gate)',
    badges: ['MIT', 'GitHub Action'],
    constraint:
      'Prompt edits silently break JSON schemas, accuracy, and latency SLAs in production because teams rely on manual vibe-checking.',
    architecture:
      'Standalone GitHub Action (action.yml) + CLI running golden-dataset evals (JSON schema, deterministic rules, pluggable LLM-as-a-judge, p95 latency) with PR regression comments.',
    metrics: [
      { label: '500 cases in 0.88ms · 46.0 MB RSS', kind: 'measured' },
      { label: '100% schema gate · MIT', kind: 'measured' },
    ],
    quickstart: 'git clone https://github.com/yoursamitgupta/promptspec && cd promptspec && npm run demo',
    repo: 'yoursamitgupta/promptspec',
    repoUrl: 'https://github.com/yoursamitgupta/promptspec',
    demoUrl: 'https://github.com/yoursamitgupta/promptspec#60-second-quickstart--copy-paste-integrations',
    adrDiagram: `sample.spec.json ──▶ PromptSpec Runner
                           │
         ┌─────────────────┼─────────────────┐
         ▼                 ▼                 ▼
   JSON Schema        Token & Latency      Regex / Semantic
   Validation            Ceilings             Assertions`,
    tradeoffs:
      'Complements G-Eval/DeepEval semantic scoring with fast, deterministic contract assertions that never flake in CI.',
  },
  {
    id: 'toolguard',
    pillar: 'evals',
    featured: false,
    icon: '🛡️',
    title: 'ToolGuard',
    badges: ['MCP Linter', 'Static Analysis'],
    constraint:
      'Ambiguous function-calling and MCP tool schemas cause argument hallucinations, missing required bounds, and prompt-injection exposure.',
    architecture:
      'Static schema analyzer that audits MCP tool definitions for vague descriptions, unconstrained strings, missing enums, and dangerous parameter patterns.',
    metrics: [
      { label: '4/4 lint suites passing', kind: 'measured' },
      { label: 'Pre-deploy schema gate', kind: 'measured' },
    ],
    quickstart: 'git clone https://github.com/yoursamitgupta/toolguard && cd toolguard && npm test',
    repo: 'yoursamitgupta/toolguard',
    repoUrl: 'https://github.com/yoursamitgupta/toolguard',
    demoUrl: 'https://github.com/yoursamitgupta/toolguard#readme',
    adrDiagram: `MCP Tool Schemas ──▶ ToolGuard Static Rule Engine
                           │
                           ▼
          Stylish Report (Errors / Warnings / Hallucination Risks)`,
    tradeoffs:
      'Catches schema defects at build time rather than debugging erratic tool calls in production traces.',
  },
  {
    id: 'flake-gate',
    pillar: 'evals',
    featured: false,
    icon: '🚦',
    title: 'FlakeGate',
    badges: ['CI/CD Gate', 'GitHub Action'],
    constraint:
      'Blind CI retries (pytest --reruns 3) waste runner spend and delay real regression feedback while masking intermittent production bugs.',
    architecture:
      'Sub-100ms signal-fusion engine combining JUnit XML stack-trace classification, git diff file proximity, 30-day volatility, and runner CPU/memory pressure.',
    metrics: [
      { label: '100% accuracy (2k evals)', kind: 'measured' },
      { label: '-52% CI compute target', kind: 'target' },
    ],
    quickstart: 'git clone https://github.com/yoursamitgupta/flake-gate && cd flake-gate && npm test',
    repo: 'yoursamitgupta/flake-gate',
    repoUrl: 'https://github.com/yoursamitgupta/flake-gate',
    demoUrl: 'https://github.com/yoursamitgupta/flake-gate#readme',
    adrDiagram: `JUnit XML + Git Diff + 30d Volatility + Runner Pressure
                           │
                           ▼
                  FlakeGate Signal Fusion
          ┌────────────────┼────────────────┐
          ▼                ▼                ▼
   AUTO_RETRY_FLAKE  QUARANTINE_TICKET  BLOCK_REAL_REGRESSION`,
    tradeoffs:
      'Replaces opaque LLM triage with explainable weighted signals and a drop-in GitHub Action (action.yml).',
  },
  {
    id: 'tokenmeter',
    pillar: 'evals',
    featured: false,
    icon: '📊',
    title: 'TokenMeter',
    badges: ['Observability', 'Cost HUD'],
    constraint:
      'Multi-provider AI workflows (OpenAI, Anthropic, Gemini, Groq, Ollama) lack a unified local ledger for token velocity and daily budget guardrails.',
    architecture:
      'Local-first CLI & pricing ledger calculating per-request spend, token velocity, and budget alerts across cloud and local LLM providers.',
    metrics: [
      { label: '5+ providers · local ledger', kind: 'measured' },
      { label: 'Zero external telemetry', kind: 'measured' },
    ],
    quickstart: 'git clone https://github.com/yoursamitgupta/tokenmeter && cd tokenmeter && npm test',
    repo: 'yoursamitgupta/tokenmeter',
    repoUrl: 'https://github.com/yoursamitgupta/tokenmeter',
    demoUrl: 'https://github.com/yoursamitgupta/tokenmeter#readme',
    adrDiagram: `Provider Usage Events ──▶ Pricing Table + Local Ledger
                                   │
                                   ▼
                 Velocity · Daily Budget Gate · Cost HUD`,
    tradeoffs:
      'Keeps usage logs on local disk so teams get FinOps visibility without routing prompts through a third-party proxy.',
  },
  {
    id: 'playwright-heal-fast',
    pillar: 'evals',
    featured: false,
    icon: '🩹',
    title: 'PlaywrightHealFast',
    badges: ['Playwright', 'System-1'],
    constraint:
      'Cloud self-healing Playwright tools ship full DOMs to LLMs on every selector timeout, adding 2-5s latency, token cost, and PII exposure.',
    architecture:
      'Drop-in Playwright test.extend fixture capturing PII-redacted interactive DOMs and healing TimeoutError deterministically in <15ms with optional local Ollama fallback.',
    metrics: [
      { label: '0.21-1.10ms p95 heal', kind: 'measured' },
      { label: '0 network calls (System-1)', kind: 'measured' },
    ],
    quickstart: 'git clone https://github.com/yoursamitgupta/playwright-heal-fast && cd playwright-heal-fast && npm install && npm run demo',
    repo: 'yoursamitgupta/playwright-heal-fast',
    repoUrl: 'https://github.com/yoursamitgupta/playwright-heal-fast',
    demoUrl: 'https://github.com/yoursamitgupta/playwright-heal-fast#60-second-demo--benchmarks',
    adrDiagram: `TimeoutError ──▶ PII-Redacted Interactive DOM ──▶ System-1 (<15ms)
                                                        │
                     ┌──────────────────────────────────┴──────────────────────┐
                     ▼ (>= 0.78)                                               ▼ (0.50-0.77)
           Auto-Heal + Lockfile                                     Optional Local Ollama`,
    tradeoffs:
      'Prioritizes deterministic zero-egress matching before any generative fallback, writing .playwright-heal-lock.json diffs for permanent fixes.',
  },
  {
    id: 'playwright-mcp-slim',
    pillar: 'mcp',
    featured: false,
    icon: '🪶',
    title: 'PlaywrightMCPSlim',
    badges: ['Playwright MCP', 'SSRF Guard'],
    constraint:
      'Browser-use MCP agents burn massive context tokens on nested generic accessibility nodes and risk SSRF against localhost/RFC1918/metadata endpoints.',
    architecture:
      'Stdio MCP proxy & CLI wrapping @playwright/mcp to prune layout wrappers, enforce --max-depth/--root-selector, dedupe lists, and block private networks.',
    metrics: [
      { label: '66-96% tokens saved', kind: 'measured' },
      { label: 'SSRF + metadata blocked', kind: 'measured' },
    ],
    quickstart: 'git clone https://github.com/yoursamitgupta/playwright-mcp-slim && cd playwright-mcp-slim && npm install && npm run demo',
    repo: 'yoursamitgupta/playwright-mcp-slim',
    repoUrl: 'https://github.com/yoursamitgupta/playwright-mcp-slim',
    demoUrl: 'https://github.com/yoursamitgupta/playwright-mcp-slim#5-second-demo-tests--benchmarks',
    adrDiagram: `AI Agent ──▶ playwright-mcp-slim (SSRF Guard) ──▶ @playwright/mcp
    ▲                                                    │
    └──── Pruned Snapshot (-66% to -96% tokens) ◀────────┘`,
    tradeoffs:
      'Runs as a drop-in stdio proxy preserving [ref=eN] handles without modifying upstream @playwright/mcp.',
  },
];

const TRACK_META = {
  'ai-eval-gate': {
    tracks: ['sdet-quality', 'ai-fde', 'systems-lead'],
    labels: ['SDET & Quality Architecture', 'AI & FDE', 'Systems & Leadership'],
    trust: { license: 'MIT', privacy: 'Zero-Egress', security: 'SECURITY.md + SBOM' },
  },
  'robotframework-aiguard': {
    tracks: ['sdet-quality', 'ai-fde', 'systems-lead'],
    labels: ['SDET & Quality Architecture', 'AI & FDE', 'Systems & Leadership'],
    trust: { license: 'Apache-2.0', privacy: 'Zero-Egress', security: 'SECURITY.md + SBOM' },
  },
  localfoundry: {
    tracks: ['ai-fde', 'systems-lead', 'product-0to1', 'sdet-quality'],
    labels: ['AI & FDE', 'Systems & Leadership', '0-to-1 Product'],
    trust: { license: 'MIT', privacy: 'Zero-Egress / Tailscale', security: 'SECURITY.md + CI' },
  },
  'mcp-shield': {
    tracks: ['ai-fde', 'sdet-quality', 'systems-lead'],
    labels: ['AI & FDE', 'SDET & Quality Architecture', 'Systems & Leadership'],
    trust: { license: 'Apache-2.0', privacy: 'Zero-Egress', security: 'SECURITY.md + SBOM' },
  },
  'llm-smart-route': {
    tracks: ['ai-fde', 'product-0to1', 'sdet-quality', 'systems-lead'],
    labels: ['AI & FDE', 'Systems & Leadership', '0-to-1 Product'],
    trust: { license: 'Apache-2.0', privacy: 'Zero-Egress / VPC', security: 'SECURITY.md + SBOM' },
  },
  promptforge: {
    tracks: ['ai-fde', 'product-0to1'],
    labels: ['AI / FDE', '0-to-1 Product'],
    trust: { license: 'MIT', privacy: 'Local-First', security: 'SECURITY.md + SBOM' },
  },
  domheal: {
    tracks: ['sdet-quality', 'ai-fde'],
    labels: ['Quality & Evals', 'AI / FDE', 'Systems Architecture'],
    trust: { license: 'Apache-2.0', privacy: 'Zero-Egress', security: 'SECURITY.md + SBOM' },
  },
  'infra-shift': {
    tracks: ['sdet-quality', 'systems-lead', 'product-0to1'],
    labels: ['Systems & Leadership', 'SDET & Quality Architecture', '0-to-1 Product'],
    trust: { license: 'Apache-2.0', privacy: 'Zero-Egress', security: 'SECURITY.md' },
  },
  'context-slim': {
    tracks: ['ai-fde', 'product-0to1', 'systems-lead'],
    labels: ['AI / FDE', 'Systems & Leadership', '0-to-1 Product'],
    trust: { license: 'Apache-2.0', privacy: 'Zero-Egress', security: 'SECURITY.md + SBOM' },
  },
  finedge: {
    tracks: ['product-0to1', 'ai-fde'],
    labels: ['0-to-1 Product', 'AI / FDE', 'Systems Architecture'],
    trust: { license: 'Apache-2.0', privacy: 'Zero-Egress', security: 'SECURITY.md + SBOM' },
  },
  gitstory: {
    tracks: ['sdet-quality', 'product-0to1', 'systems-lead'],
    labels: ['Quality & Evals', '0-to-1 Product', 'Systems & Leadership'],
    trust: { license: 'MIT', privacy: 'Local-First', security: 'SECURITY.md + SBOM' },
  },
  promptspec: {
    tracks: ['sdet-quality', 'ai-fde', 'systems-lead'],
    labels: ['Quality & Evals', 'AI / FDE', 'Systems & Leadership'],
    trust: { license: 'MIT', privacy: 'Zero-Egress', security: 'SECURITY.md + SBOM' },
  },
  toolguard: {
    tracks: ['sdet-quality', 'ai-fde'],
    labels: ['Quality & Evals', 'AI / FDE'],
    trust: { license: 'MIT', privacy: 'Zero-Egress', security: 'SECURITY.md + SBOM' },
  },
  'flake-gate': {
    tracks: ['sdet-quality', 'ai-fde', 'systems-lead'],
    labels: ['Quality & Evals', 'Systems & Leadership'],
    trust: { license: 'MIT', privacy: 'Zero-Egress', security: 'SECURITY.md + SBOM' },
  },
  tokenmeter: {
    tracks: ['ai-fde', 'product-0to1'],
    labels: ['AI / FDE', '0-to-1 Product'],
    trust: { license: 'MIT', privacy: 'Local-First', security: 'SECURITY.md + SBOM' },
  },
};

const FLAGSHIP_IDS = new Set(['localfoundry', 'mcp-shield', 'robotframework-aiguard', 'ai-eval-gate', 'llm-smart-route']);

function renderCaseStudies(track = 'all') {
  const grid = document.getElementById('projectsGrid');
  const moreWrap = document.getElementById('moreToolsWrap');
  const moreGrid = document.getElementById('moreToolsGrid');
  if (!grid) return;

  const filtered =
    track === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => (TRACK_META[c.id]?.tracks ?? []).includes(track));

  const items = track === 'all' ? filtered.filter((c) => FLAGSHIP_IDS.has(c.id)) : filtered;
  const secondary = track === 'all' ? filtered.filter((c) => !FLAGSHIP_IDS.has(c.id)) : [];

  if (moreWrap && moreGrid) {
    moreWrap.hidden = secondary.length === 0;
    moreGrid.innerHTML = secondary
      .map(
        (c) => `
      <article class="mini-tool-card">
        <div class="mini-tool-head">
          <h4>${c.icon} ${c.title}</h4>
          <span class="trust-pill lic">${TRACK_META[c.id]?.trust?.license ?? 'MIT'}</span>
        </div>
        <p class="mini-tool-desc">${c.architecture}</p>
        <div class="mini-tool-foot">
          <button class="cbtn adr-open-btn" data-adr-id="${c.id}">ADR</button>
          <a href="${c.repoUrl}" target="_blank" rel="noopener" class="cbtn">GitHub →</a>
        </div>
      </article>`,
      )
      .join('');
    moreGrid.querySelectorAll('.adr-open-btn').forEach((btn) => {
      btn.addEventListener('click', () => openAdrModal(btn.getAttribute('data-adr-id')));
    });
  }
  grid.innerHTML = items
    .map(
      (c) => {
        const trackLabels = TRACK_META[c.id]?.labels ?? [];
        return `
      <article class="case-card ${c.featured ? 'featured' : ''}" data-id="${c.id}">
        <div class="case-header">
          <div class="case-title-wrap">
            <div class="card-icon">${c.icon}</div>
            <div>
              <h3>${c.title}</h3>
              <div class="case-pillar-label">${PILLAR_LABELS[c.pillar]}</div>
            </div>
          </div>
          <div class="card-badges">
            ${c.badges.map((b, i) => `<span class="cbadge ${i === 0 ? 'cbadge-purple' : 'cbadge-green'}">${b}</span>`).join('')}
          </div>
        </div>

        <div class="track-tags">
          ${trackLabels.map((lbl) => `<span class="track-tag">${lbl}</span>`).join('')}
        </div>

        <div class="trust-pills">
          <span class="trust-pill lic">${TRACK_META[c.id]?.trust?.license ?? 'MIT'}</span>
          <span class="trust-pill">${TRACK_META[c.id]?.trust?.privacy ?? 'Local-First'}</span>
          <span class="trust-pill">${TRACK_META[c.id]?.trust?.security ?? 'SECURITY.md'}</span>
        </div>

        <div class="case-block">
          <div class="case-label">1. The Messy Constraint</div>
          <p>${c.constraint}</p>
        </div>

        <div class="case-block">
          <div class="case-label">2. Architecture Decision</div>
          <p>${c.architecture}</p>
        </div>

        <div>
          <div class="case-label">3. Measured Impact / Target Metrics</div>
          <div class="case-metrics">
            ${c.metrics
              .map(
                (m) => `
              <span class="metric-pill">
                <span class="metric-tag ${m.kind}">${m.kind === 'measured' ? 'Measured' : 'Target Benchmark'}</span>
                ${m.label}
              </span>`,
              )
              .join('')}
          </div>
        </div>

        <div>
          <div class="case-label">4. 60-Second Quickstart</div>
          <div class="quickstart-bar">
            <code>${c.quickstart}</code>
            <button class="copy-cmd-btn" data-cmd="${c.quickstart.replace(/"/g, '&quot;')}">Copy</button>
          </div>
        </div>

        <div class="case-actions">
          <button class="cbtn cbtn-primary adr-open-btn" data-adr-id="${c.id}">Architecture / ADR</button>
          <a href="${c.repoUrl}" target="_blank" rel="noopener" class="cbtn">GitHub Repo</a>
          <a href="${c.demoUrl}" ${c.demoUrl.startsWith('#') ? '' : 'target="_blank" rel="noopener"'} class="cbtn">Live Spec</a>
          ${c.repo ? `<span class="stars-badge" data-repo="${c.repo}">★ —</span>` : ''}
        </div>
      </article>`;
      },
    )
    .join('');

  grid.querySelectorAll('.copy-cmd-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const cmd = btn.getAttribute('data-cmd') || '';
      try {
        await navigator.clipboard.writeText(cmd);
        btn.textContent = 'Copied!';
        setTimeout(() => {
          btn.textContent = 'Copy';
        }, 1500);
      } catch (_) {
        btn.textContent = 'Select & Copy';
      }
    });
  });

  grid.querySelectorAll('.adr-open-btn').forEach((btn) => {
    btn.addEventListener('click', () => openAdrModal(btn.getAttribute('data-adr-id')));
  });

  fetchStars();
}

function openAdrModal(id) {
  const item = CASE_STUDIES.find((c) => c.id === id);
  const modal = document.getElementById('adrModal');
  if (!item || !modal) return;
  document.getElementById('adrPillarTag').textContent = PILLAR_LABELS[item.pillar];
  document.getElementById('adrTitle').textContent = `${item.title} — Architecture Decision Record`;
  document.getElementById('adrBody').innerHTML = `
    <p style="color:var(--text2);font-size:0.9rem;margin-bottom:10px"><strong>Constraint:</strong> ${item.constraint}</p>
    <p style="color:var(--text2);font-size:0.9rem;margin-bottom:12px"><strong>Decision:</strong> ${item.architecture}</p>
    <div class="adr-diagram">${item.adrDiagram}</div>
    <p style="color:var(--text2);font-size:0.88rem;line-height:1.6"><strong>Engineering Trade-offs:</strong> ${item.tradeoffs}</p>
  `;
  modal.hidden = false;
}

function closeAdrModal() {
  const modal = document.getElementById('adrModal');
  if (modal) modal.hidden = true;
}

document.getElementById('adrClose')?.addEventListener('click', closeAdrModal);
document.getElementById('adrBackdrop')?.addEventListener('click', closeAdrModal);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeAdrModal();
});

document.querySelectorAll('.ptab').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.ptab').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderCaseStudies(btn.dataset.track);
  });
});

renderCaseStudies('all');

// ═══════════════════════════════════════════════════════════
// AI LEARNING SECTION
// ═══════════════════════════════════════════════════════════

const TOPICS = {
  transformer: renderTransformer,
  rag: renderRAG,
  prompt: renderPromptEng,
  agent: renderAgent,
  context: renderContext,
  quality: renderQuality,
  mentor: renderMentor,
};

// Tab switching
document.querySelectorAll('.ltab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.ltab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const topic = btn.dataset.topic;
    renderTopic(topic);
  });
});

function renderTopic(topic) {
  const stage = document.getElementById('learnStage');
  stage.innerHTML = '';
  stage.style.opacity = '0';
  TOPICS[topic]?.(stage);
  setTimeout(() => { stage.style.transition = 'opacity 0.4s'; stage.style.opacity = '1'; }, 10);
}

// Render on load
renderTopic('transformer');

// ─── TRANSFORMER ────────────────────────────────────────────
function renderTransformer(stage) {
  const steps = [
    {
      title: 'Step 1 — Tokenization',
      desc: 'Raw text is split into tokens (words or sub-words). Each token maps to an integer ID in the model\'s vocabulary.',
      html: `
        <div class="concept-insight">
          Input: <code style="color:#06b6d4">"The cat sat on mat"</code><br/>
          Tokens: <code style="color:#8b5cf6">["The", "cat", "sat", "on", "mat"]</code><br/>
          IDs: <code style="color:#10b981">[464, 3797, 3332, 319, 2603]</code><br/>
          <br/>
          <strong>Why it matters:</strong> GPT-4 uses ~100K token vocabulary. Claude uses ~50K.
          Longer words may split into 2-3 sub-tokens, raising your token bill.
        </div>`
    },
    {
      title: 'Step 2 — Embeddings',
      desc: 'Each token ID maps to a high-dimensional vector (e.g. 768-dim). Position encodings are added so the model understands word order.',
      html: `
        <div class="concept-insight">
          "cat" → <code style="color:#06b6d4">[0.23, -0.71, 0.88, … 768 dims]</code><br/>
          "feline" → <code style="color:#8b5cf6">[0.24, -0.69, 0.91, … ]</code> ← very close!<br/>
          "car" → <code style="color:#f59e0b">[0.91, 0.15, -0.44, … ]</code> ← far away<br/>
          <br/>
          <strong>Why it matters:</strong> Embedding distance captures semantic similarity.
          This is how the model "understands" meaning without hard-coded rules.
        </div>`
    },
    {
      title: 'Step 3 — Self-Attention (the magic)',
      desc: 'Each token asks: "which other tokens should I pay attention to?" Attention scores determine how much each token influences the others.',
      html: `
        <div style="margin-bottom:14px">
          <div style="font-size:0.8rem;color:var(--text3);margin-bottom:8px">
            Attention weights for the word <code style="color:#8b5cf6">"sat"</code>:
          </div>
          ${buildAttnBars([
            { token: 'The',  pct: 5,  color: '#6366f1' },
            { token: 'cat',  pct: 72, color: '#8b5cf6' },
            { token: 'sat',  pct: 10, color: '#06b6d4' },
            { token: 'on',   pct: 7,  color: '#6366f1' },
            { token: 'mat',  pct: 6,  color: '#6366f1' },
          ])}
        </div>
        <div class="concept-insight">
          <strong>"sat"</strong> attends heavily to <strong>"cat"</strong> (the subject) — this
          lets the model resolve "who sat?". Each of 12-96 attention heads captures different
          grammatical or semantic relationships simultaneously.
        </div>`
    },
    {
      title: 'Step 4 — Feed-Forward + Stack',
      desc: 'After attention, each token passes through a feed-forward network. This whole block is stacked 12–96 times in a Transformer.',
      html: `
        <div class="concept-insight">
          <strong>GPT-4:</strong> ~96 layers, 12,288-dim hidden, 96 heads<br/>
          <strong>Llama 3 8B:</strong> 32 layers, 4,096-dim hidden, 32 heads<br/>
          <strong>Gemini 1.5 Pro:</strong> MoE architecture, 1M token context<br/>
          <br/>
          Each layer refines the representation. Early layers = syntax.
          Late layers = semantics, reasoning, world knowledge.
        </div>`
    },
    {
      title: 'Step 5 — Output (Softmax)',
      desc: 'The final layer projects to vocabulary size, then softmax gives a probability distribution. The model samples the next token.',
      html: `
        <div class="concept-insight">
          Logits → Softmax → Token probabilities:<br/>
          <code style="color:#10b981">"on"</code> → 42.3% &nbsp;
          <code style="color:#06b6d4">"at"</code> → 31.1% &nbsp;
          <code style="color:#8b5cf6">"under"</code> → 18.4% &nbsp;
          <code style="color:#f59e0b">other</code> → 8.2%<br/>
          <br/>
          <strong>Temperature</strong> scales these logits before softmax.
          Low temp (0.1) = deterministic. High temp (1.5) = creative/random.
        </div>`
    },
  ];

  let step = 0;
  function render() {
    stage.innerHTML = `
      <div class="concept-transformer">
        <div>
          <div class="concept-title">${steps[step].title}</div>
          <div class="concept-sub" style="margin-top:8px">${steps[step].desc}</div>
        </div>
        <div class="tf-pipeline">
          ${makePipeline(step)}
        </div>
        ${steps[step].html}
        <div class="step-controls">
          <button class="step-btn" id="prevBtn" ${step === 0 ? 'disabled' : ''}>← Prev</button>
          <button class="step-btn" id="nextBtn" ${step === steps.length - 1 ? 'disabled' : ''}>Next →</button>
          <span class="step-indicator">${step + 1} / ${steps.length}</span>
        </div>
      </div>`;
    stage.querySelector('#prevBtn')?.addEventListener('click', () => { step--; render(); });
    stage.querySelector('#nextBtn')?.addEventListener('click', () => { step++; render(); });
  }
  render();
}

function makePipeline(activeStep) {
  const blocks = [
    { cls: 'b-input', icon: '📝', label: 'Input Tokens', desc: 'Raw text' },
    { cls: 'b-embed', icon: '🔢', label: 'Embeddings', desc: '768-dim vectors' },
    { cls: 'b-attn',  icon: '👁️', label: 'Self-Attention', desc: 'Multi-head' },
    { cls: 'b-ffn',   icon: '⚡', label: 'Feed-Forward', desc: 'MLP layers' },
    { cls: 'b-output',icon: '✨', label: 'Output Token', desc: 'Softmax' },
  ];
  return blocks.map((b, i) => `
    ${i > 0 ? '<div class="tf-arrow">→</div>' : ''}
    <div class="tf-block ${b.cls}" style="opacity:${i <= activeStep ? 1 : 0.3};transform:scale(${i === activeStep ? 1.08 : 1});">
      <div class="tf-block-inner">${b.icon}</div>
      <div class="tf-block-label">${b.label}</div>
      <div class="tf-block-desc">${b.desc}</div>
    </div>`).join('');
}

function buildAttnBars(tokens) {
  return `<div class="attn-visual">${tokens.map(t => `
    <div class="attn-row">
      <div class="attn-token">${t.token}</div>
      <div class="attn-bars">
        <div class="attn-bar" style="width:${t.pct * 2}px;max-width:280px;background:${t.color}22;border:1px solid ${t.color}44;color:${t.color}">
          ${t.pct}%
        </div>
      </div>
    </div>`).join('')}</div>`;
}

// ─── RAG ────────────────────────────────────────────────────
function renderRAG(stage) {
  const steps = [
    {
      active: 0,
      insight: `<strong>The Problem RAG solves:</strong> LLMs have a knowledge cutoff and can't
        access your private data. RAG (Retrieval-Augmented Generation) bridges this gap
        by fetching relevant documents at query time and injecting them into the prompt context.`,
    },
    {
      active: 1,
      insight: `<strong>Retrieval Step:</strong> Your query is embedded into a vector. A vector
        database (Pinecone, Weaviate, pgvector) finds the top-k most semantically similar
        document chunks using cosine similarity. Typical k=3–10.`,
    },
    {
      active: 2,
      insight: `<strong>Augmentation + Generation:</strong> Retrieved chunks are prepended to the
        prompt: <em>"Given these documents: [chunk1] [chunk2], answer: [user question]"</em>.
        The LLM generates a grounded answer, dramatically reducing hallucinations.`,
    },
  ];
  let step = 0;
  const rag = [
    { icon: '💬', title: 'User Query', desc: '"What is our refund policy?"', hl: false },
    { icon: '🔍', title: 'Retrieve', desc: 'Semantic vector search over knowledge base', hl: false },
    { icon: '🤖', title: 'LLM + Context', desc: 'Generate grounded response', hl: false },
  ];
  function render() {
    rag.forEach((r, i) => r.hl = i <= steps[step].active);
    stage.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:24px">
        <div>
          <div class="concept-title">Retrieval-Augmented Generation (RAG)</div>
          <div class="concept-sub" style="margin-top:8px">
            How LLMs access real-time, private, or domain-specific knowledge.
          </div>
        </div>
        <div class="rag-flow">
          ${rag.map((r, i) => `
            ${i > 0 ? '<div class="rag-arrow">→</div>' : ''}
            <div class="rag-step ${r.hl ? 'rag-highlight' : ''}" style="transition:all 0.4s">
              <div class="rag-step-icon">${r.icon}</div>
              <div class="rag-step-title">${r.title}</div>
              <div class="rag-step-desc">${r.desc}</div>
            </div>`).join('')}
        </div>
        <div class="concept-insight">${steps[step].insight}</div>
        <div class="step-controls">
          <button class="step-btn" id="prevBtn" ${step === 0 ? 'disabled' : ''}>← Prev</button>
          <button class="step-btn" id="nextBtn" ${step === steps.length - 1 ? 'disabled' : ''}>Next →</button>
          <span class="step-indicator">${step + 1} / ${steps.length}</span>
        </div>
      </div>`;
    stage.querySelector('#prevBtn')?.addEventListener('click', () => { step--; render(); });
    stage.querySelector('#nextBtn')?.addEventListener('click', () => { step++; render(); });
  }
  render();
}

// ─── PROMPT ENGINEERING ─────────────────────────────────────
function renderPromptEng(stage) {
  const techniques = [
    { icon: '🎭', label: 'Role Prompting', desc: 'You are a senior security engineer...' },
    { icon: '📝', label: 'Chain-of-Thought', desc: 'Think step-by-step...' },
    { icon: '🎯', label: 'Few-Shot', desc: 'Here are 3 examples: ...' },
    { icon: '🔒', label: 'Constraint Setting', desc: 'Respond ONLY in JSON...' },
    { icon: '🔁', label: 'Self-Reflection', desc: 'Review your answer for errors...' },
    { icon: '📐', label: 'Output Format', desc: 'Use this exact structure: ...' },
  ];
  stage.innerHTML = `
    <div style="display:flex;flex-direction:column;gap:24px">
      <div>
        <div class="concept-title">Prompt Engineering</div>
        <div class="concept-sub" style="margin-top:8px">
          The craft of structuring inputs to maximize LLM output quality, consistency, and predictability.
        </div>
      </div>
      <div class="prompt-compare">
        <div class="prompt-box prompt-bad">
          <div class="prompt-box-header">❌ Vague Prompt</div>
          <div class="prompt-body">Write code to handle errors</div>
        </div>
        <div class="prompt-box prompt-good">
          <div class="prompt-box-header">✅ Engineered Prompt</div>
          <div class="prompt-body">You are a senior Node.js engineer.
Write an async error handler middleware
for Express that:
- Catches all thrown errors
- Returns JSON {error, code, trace}
- Logs to stderr with timestamp
- Never exposes stack traces in prod

Constraints: TypeScript, no deps beyond
express types. Max 40 lines.</div>
        </div>
      </div>
      <div>
        <div style="font-size:0.82rem;color:var(--text3);margin-bottom:10px;font-weight:600">
          KEY TECHNIQUES — click to explore:
        </div>
        <div class="prompt-techniques">
          ${techniques.map(t => `
            <div class="pt-pill" title="${t.desc}">
              <span>${t.icon}</span>
              <span>${t.label}</span>
            </div>`).join('')}
        </div>
      </div>
      <div class="concept-insight">
        <strong>PromptForge</strong> automates all 6 techniques above. It analyzes your casual
        input, adds role context, CoT triggers, constraint headers, and output format specs — 
        turning a 5-word prompt into a 200-token precision instrument that cuts response drift by 83%.
      </div>
    </div>`;

  stage.querySelectorAll('.pt-pill').forEach((pill, i) => {
    pill.addEventListener('click', () => {
      const insight = stage.querySelector('.concept-insight');
      insight.innerHTML = `<strong>${techniques[i].icon} ${techniques[i].label}:</strong> "${techniques[i].desc}"<br/><br/>
        This technique is automatically applied by <strong>PromptForge</strong> based on your input intent.`;
      stage.querySelectorAll('.pt-pill').forEach(p => p.style.borderColor = '');
      pill.style.borderColor = 'var(--accent)';
      pill.style.color = 'var(--accent)';
    });
  });
}

// ─── AI AGENTS ──────────────────────────────────────────────
function renderAgent(stage) {
  const steps = [
    {
      active: 'perceive',
      insight: `<strong>Perceive:</strong> The agent receives observations from its environment —
        user messages, tool call results, file contents, API responses. This is the agent's
        "sensory input". Modern agents use multimodal perception (text, images, structured data).`,
    },
    {
      active: 'reason',
      insight: `<strong>Reason (LLM Core):</strong> The LLM processes observations, maintains a
        mental model of the goal, selects the next action, and generates a plan. This is where
        chain-of-thought, ReAct, and tree-of-thought prompting techniques live.`,
    },
    {
      active: 'act',
      insight: `<strong>Act (Tool Use):</strong> The agent executes: calling APIs, writing files,
        running code, searching the web, or spawning sub-agents. Tool schemas must be precise —
        this is exactly what <strong>ToolGuard</strong> enforces.`,
    },
    {
      active: 'mem',
      insight: `<strong>Memory:</strong> Agents maintain 4 memory types: (1) In-context (prompt),
        (2) External (vector DB), (3) Episodic (conversation history), (4) Procedural (learned skills).
        Context limits drive innovation in context compression — see <strong>ContextSlim</strong>.`,
    },
  ];
  let step = 0;
  const nodes = [
    { id: 'perceive', cls: 'an-perceive', icon: '👁️', label: 'Perceive', desc: 'Env. observations' },
    { id: 'reason',   cls: 'an-reason',   icon: '🧠', label: 'Reason',   desc: 'LLM plan + decide' },
    { id: 'act',      cls: 'an-act',      icon: '⚡', label: 'Act',      desc: 'Tool calls' },
    { id: 'mem',      cls: 'an-mem',      icon: '💾', label: 'Memory',   desc: 'State + history' },
  ];

  function render() {
    const active = steps[step].active;
    stage.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:24px">
        <div>
          <div class="concept-title">AI Agents — The Perceive-Reason-Act Loop</div>
          <div class="concept-sub" style="margin-top:8px">
            Autonomous agents combine LLM reasoning with tool use to complete multi-step tasks.
          </div>
        </div>
        <div class="agent-loop">
          <div class="agent-loop-row">
            ${nodes.map((n, i) => `
              ${i > 0 ? `<div class="agent-edge"><span class="agent-edge-label">${['→ passes observations', '→ selects action', '→ result stored'][i-1]}</span></div>` : ''}
              <div class="agent-node ${n.cls}" style="opacity:${n.id === active ? 1 : 0.4};transform:scale(${n.id === active ? 1.1 : 1});transition:all 0.4s">
                <div class="agent-node-icon">${n.icon}</div>
                <div class="agent-node-label">${n.label}</div>
                <div class="agent-node-desc">${n.desc}</div>
              </div>`).join('')}
          </div>
          <div class="agent-vert"></div>
          <div style="text-align:center;font-size:0.7rem;color:var(--text3)">↩ Feedback loop repeats until goal is achieved</div>
        </div>
        <div class="concept-insight">${steps[step].insight}</div>
        <div class="step-controls">
          <button class="step-btn" id="prevBtn" ${step === 0 ? 'disabled' : ''}>← Prev</button>
          <button class="step-btn" id="nextBtn" ${step === steps.length - 1 ? 'disabled' : ''}>Next →</button>
          <span class="step-indicator">${step + 1} / ${steps.length}</span>
        </div>
      </div>`;
    stage.querySelector('#prevBtn')?.addEventListener('click', () => { step--; render(); });
    stage.querySelector('#nextBtn')?.addEventListener('click', () => { step++; render(); });
  }
  render();
}

// ─── CONTEXT WINDOW ─────────────────────────────────────────
function renderContext(stage) {
  const models = [
    { name: 'GPT-3.5 Turbo',    tokens: 16000,   maxK: 16,    color: '#10b981', pct: 4  },
    { name: 'GPT-4o',           tokens: 128000,  maxK: 128,   color: '#6366f1', pct: 30 },
    { name: 'Claude 3.5 Sonnet',tokens: 200000,  maxK: 200,   color: '#8b5cf6', pct: 47 },
    { name: 'Gemini 1.5 Pro',   tokens: 1000000, maxK: 1000,  color: '#06b6d4', pct: 100},
    { name: 'Llama 3.1 405B',   tokens: 128000,  maxK: 128,   color: '#f59e0b', pct: 30 },
  ];
  const breakdown = [
    { label: 'System Prompt',      color: '#6366f1', pct: 15 },
    { label: 'Chat History',       color: '#8b5cf6', pct: 40 },
    { label: 'Retrieved Docs',     color: '#06b6d4', pct: 25 },
    { label: 'Your Message',       color: '#10b981', pct: 10 },
    { label: 'Reserved Output',    color: '#f59e0b', pct: 10 },
  ];
  stage.innerHTML = `
    <div style="display:flex;flex-direction:column;gap:24px">
      <div>
        <div class="concept-title">Context Windows — The LLM's Working Memory</div>
        <div class="concept-sub" style="margin-top:8px">
          The context window is how many tokens the model can "see" at once — your inputs + its outputs all count.
        </div>
      </div>
      <div class="ctx-visual">
        ${models.map(m => `
          <div>
            <div class="ctx-bar-label">
              <span class="model-name">${m.name}</span>
              <span class="token-count">${m.maxK}K tokens</span>
            </div>
            <div class="ctx-bar-track">
              <div class="ctx-bar-fill" style="width:${m.pct}%;background:${m.color}44;border:1px solid ${m.color}66;color:${m.color}">
                ${m.pct > 8 ? m.name.split(' ')[0] : ''}
              </div>
            </div>
          </div>`).join('')}
      </div>
      <div class="concept-insight">
        <strong>How your 128K tokens are typically spent:</strong>
        <div class="ctx-breakdown" style="margin-top:10px">
          ${breakdown.map(b => `
            <div class="ctx-breakdown-item">
              <div class="ctx-dot" style="background:${b.color}"></div>
              <span>${b.label} (~${b.pct}%)</span>
            </div>`).join('')}
        </div>
        <br/>
        <strong>ContextSlim</strong> compresses your codebase context from ~50K tokens → ~5K tokens
        using AST extraction, freeing 90% of the window for actual reasoning.
      </div>
    </div>`;
}

// ─── QUALITY GATES ──────────────────────────────────────────
function renderQuality(stage) {
  const steps = [
    {
      title: 'A quality gate is a decision, not a dashboard',
      desc: 'Green checks are worthless if nobody knows what they protect. Start from the risk, then pick the check.',
      html: `<div class="concept-insight">Ask: <strong>what would hurt a customer if this shipped broken?</strong> That answer becomes the gate. Everything else is noise you can run later.</div>`
    },
    {
      title: 'Three speeds of proof',
      desc: 'One pipeline cannot do everything. Split signal by how fast it must be.',
      html: `<div class="rag-flow">
        <div class="rag-step rag-highlight"><div class="rag-step-icon">⚡</div><div class="rag-step-title">PR (minutes)</div><div class="rag-step-desc">Lint, unit, API contracts</div></div>
        <div class="rag-arrow">→</div>
        <div class="rag-step rag-highlight"><div class="rag-step-icon">🎯</div><div class="rag-step-title">Merge</div><div class="rag-step-desc">Critical journeys + smoke</div></div>
        <div class="rag-arrow">→</div>
        <div class="rag-step rag-highlight"><div class="rag-step-icon">🔬</div><div class="rag-step-title">Cadence</div><div class="rag-step-desc">Perf, security, data jobs</div></div>
      </div>
      <div class="concept-insight" style="margin-top:16px"><strong>Rule:</strong> if a check is slow and flaky, it does not belong on every commit. Promote it when it is honest.</div>`
    },
    {
      title: 'Flakes are a leadership problem',
      desc: 'A 5% flake rate trains the team to ignore red builds. That is culture, not just CI.',
      html: `<div class="concept-insight">Quarantine loudly. Assign an owner. Celebrate deletes. I treat a deleted flake as a bigger win than a new 200-line UI script nobody trusts.</div>`
    },
  ];
  let step = 0;
  function render() {
    stage.innerHTML = `
      <div class="concept-transformer">
        <div>
          <div class="concept-title">${steps[step].title}</div>
          <div class="concept-sub" style="margin-top:8px">${steps[step].desc}</div>
        </div>
        ${steps[step].html}
        <div class="step-controls">
          <button class="step-btn" id="prevBtn" ${step === 0 ? 'disabled' : ''}>← Prev</button>
          <button class="step-btn" id="nextBtn" ${step === steps.length - 1 ? 'disabled' : ''}>Next →</button>
          <span class="step-indicator">${step + 1} / ${steps.length}</span>
        </div>
      </div>`;
    stage.querySelector('#prevBtn')?.addEventListener('click', () => { step--; render(); });
    stage.querySelector('#nextBtn')?.addEventListener('click', () => { step++; render(); });
  }
  render();
}

// ─── MENTORING ──────────────────────────────────────────────
function renderMentor(stage) {
  const steps = [
    {
      title: 'Boss vs mentor',
      desc: 'A boss needs the task done. A mentor needs the person able to do the next task without them.',
      html: `<div class="prompt-compare">
        <div class="prompt-box prompt-bad">
          <div class="prompt-box-header">Boss move</div>
          <div class="prompt-body">"Just follow my framework.
I'll review everything.
Don't merge until I say so."</div>
        </div>
        <div class="prompt-box prompt-good">
          <div class="prompt-box-header">Mentor move</div>
          <div class="prompt-body">"Here is the invariant this
test must protect. You design
the check. We'll review the
oracle together, then you own it."</div>
        </div>
      </div>`
    },
    {
      title: 'The 10-minute question ladder',
      desc: 'When someone is stuck, questions transfer skill. Answers transfer dependence.',
      html: `<div class="concept-insight">
        1. What did you expect?<br/>
        2. What did you observe?<br/>
        3. Where is the first disagreement?<br/>
        4. What would you try if I left the room?<br/><br/>
        <strong>Only then</strong> offer a hint. If you grab the keyboard first, you stole the learning.
      </div>`
    },
    {
      title: 'Make growth visible',
      desc: 'People do not grow from annual reviews. They grow from scoped trust.',
      html: `<div class="concept-insight">
        Keep a one-page map: <strong>Now</strong> (evidence) → <strong>Next</strong> (90-day skill) → <strong>Practice</strong> (a real project they own).<br/><br/>
        Then actually give them that project. Mentorship without delegated risk is just a pep talk.
      </div>`
    },
  ];
  let step = 0;
  function render() {
    stage.innerHTML = `
      <div class="concept-transformer">
        <div>
          <div class="concept-title">${steps[step].title}</div>
          <div class="concept-sub" style="margin-top:8px">${steps[step].desc}</div>
        </div>
        ${steps[step].html}
        <div class="step-controls">
          <button class="step-btn" id="prevBtn" ${step === 0 ? 'disabled' : ''}>← Prev</button>
          <button class="step-btn" id="nextBtn" ${step === steps.length - 1 ? 'disabled' : ''}>Next →</button>
          <span class="step-indicator">${step + 1} / ${steps.length}</span>
        </div>
      </div>`;
    stage.querySelector('#prevBtn')?.addEventListener('click', () => { step--; render(); });
    stage.querySelector('#nextBtn')?.addEventListener('click', () => { step++; render(); });
  }
  render();
}

// ─── Field notes accordion ──────────────────────────────────
document.querySelectorAll('.note-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.note-card');
    const open = card.classList.contains('open');
    document.querySelectorAll('.note-card').forEach(c => {
      c.classList.remove('open');
      c.querySelector('.note-toggle')?.setAttribute('aria-expanded', 'false');
      const chev = c.querySelector('.note-chevron');
      if (chev) chev.textContent = '+';
    });
    if (!open) {
      card.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
      const chev = btn.querySelector('.note-chevron');
      if (chev) chev.textContent = '−';
    }
  });
});
