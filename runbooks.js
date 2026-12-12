/* =========================================================
   FIELD ARCHITECTURE & FDE REALITY KNOWLEDGE BASE — runbooks.js
   ========================================================= */

(function initFieldKnowledgeBase() {
  const MYTHS = [
    {
      id: 'm1',
      myth: '"FDEs just build quick POC demos for sales."',
      realityTitle: 'Turning Messy Legacy Constraints into Audited Production',
      realityBody:
        'Navigating undocumented schemas, flaky internal APIs, strict InfoSec/VPC boundaries, and skeptical enterprise teams to ship workflows that survive production SLAs.',
    },
    {
      id: 'm2',
      myth: '"FDE is purely a coding role."',
      realityTitle: '50% Problem Discovery & Stakeholder Alignment, 50% Systems Engineering',
      realityBody:
        'Uncovering the gap between what a VP asks for and how operations actually run on the ground, then shipping deterministic connectors and guardrails in days instead of quarters.',
    },
    {
      id: 'm3',
      myth: '"FDEs throw an LLM at every workflow."',
      realityTitle: 'Knowing When NOT to Use AI',
      realityBody:
        'Wrapping probabilistic models inside deterministic System-1 rule engines, schema validators, and automated evaluation suites (DeepEval / G-Eval) so enterprises trust agents with real data and compliance boundaries.',
    },
    {
      id: 'm4',
      myth: '"FDEs ship custom one-offs and walk away."',
      realityTitle: 'Closing the Product Feedback Loop',
      realityBody:
        'Instrumenting latency, token unit economics, and failure edge cases in the field—then generalizing proven customer solutions into reusable platform primitives.',
    },
  ];

  const RUNBOOKS = {
    reliable: {
      title: 'Reliable Systems — Quality & Distributed Systems Architecture',
      principle:
        'Reliability is engineered at the contract and CI/CD boundary, not inspected in at the end.',
      blueprint: [
        'Consumer-driven API & JSON schema contract checks on every PR',
        'Deterministic retry / idempotency vs. real regression classification (FlakeGate)',
        'Zero-flake release gates enforcing p95 latency and zero critical regressions',
      ],
      artifactTitle: 'ci-release-gate.yml · Deterministic Quality Gate',
      artifact: `name: Production Release Gate
on: [pull_request]
jobs:
  contract-and-latency-gate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Run Golden Schema & Latency Gate (ai-eval-gate)
        run: npx ai-eval-gate gate examples/golden.json --min-accuracy 0.92 --max-p95-ms 150
      - name: Classify Any CI Failure (Flake vs Regression)
        if: failure()
        run: npx flake-gate junit reports/junit.xml "$(git diff --name-only origin/main)"`,
    },
    autonomous: {
      title: 'Autonomous AI — Deterministic Guardrails & Evals',
      principle:
        'Probabilistic LLMs must sit inside deterministic System-1 guardrails to be production-safe.',
      blueprint: [
        'Flow: User/Agent Intent -> System-1 Policy & PII Firewall (<50ms) -> MCP Tool Execution -> G-Eval / DeepEval Gate',
        'Enforce READ_ONLY privilege invariants before any mutating tool call runs',
        'Redact emails, API keys, and account numbers before writing JSONL/OTel audit logs',
      ],
      artifactTitle: 'mcp-guard.policy.json · Sub-50ms MCP Tool Firewall Policy',
      artifact: `{
  "redactPii": true,
  "blockedToolsForReadOnly": ["bash_exec", "fs_write", "postgres_execute"],
  "rules": [
    {
      "id": "BLOCK_DESTRUCTIVE_SQL",
      "pattern": "DROP\\\\s+TABLE|;\\\\s*DELETE\\\\s+FROM|UNION\\\\s+SELECT",
      "action": "BLOCK_AND_ALERT"
    },
    {
      "id": "BLOCK_EXFILTRATION_CHAIN",
      "pattern": "&&\\\\s*(curl|wget)\\\\b|\\\\.env|id_rsa",
      "action": "BLOCK_AND_ALERT"
    }
  ]
}`,
    },
    'zero-to-one': {
      title: '0-to-1 Products — Discovery, MVP & Unit Economics',
      principle:
        'Validate the sharpest workflow wedge in days, instrument real usage, and protect unit economics before scaling infrastructure.',
      blueprint: [
        'Problem framing -> 60-Second Aha! zero-config onboarding',
        'Local/small-model routing (llm-smart-route) to prevent token margin compression',
        'Iterative retention loops grounded in measurable user adoption',
      ],
      artifactTitle: '0-to-1-tradeoff-matrix.md · Week-1 Build vs. Defer',
      artifact: `| Dimension        | Build in Week 1 (0-to-1 MVP)             | Defer Until PMF Validated            |
| :--------------- | :--------------------------------------- | :----------------------------------- |
| Storage & State  | Single-node SQLite / local JSONL ledger  | Multi-region sharded Postgres        |
| AI Execution     | Deterministic rules + semantic cache     | Custom 70B fine-tuning pipeline      |
| Onboarding       | Zero-config CLI (npm run demo)           | Self-serve OAuth + billing portal    |
| Cost Control     | Ollama for formatting + token telemetry  | Dedicated GPU cluster autoscaling    |`,
    },
    'org-scale': {
      title: 'Hands-On Code to Org-Wide Scale — Principal IC & Engineering Leadership',
      principle:
        'Scale engineering velocity through Architecture Decision Records (ADRs), paved-road golden paths, and clear business-aligned metrics—while staying sharp enough to debug production bottlenecks firsthand.',
      blueprint: [
        'Turn recurring team friction into reusable internal CLIs & paved-road CI templates',
        'Mentor engineers across domains via pairing, question ladders, and written ADRs',
        'Align technical roadmaps directly with executive SLAs, latency budgets, and unit cost',
      ],
      artifactTitle: 'ADR-014-system1-guardrails.md · 1-Page ADR Template',
      artifact: `# ADR-014: Inline System-1 Guardrails Before Frontier LLM Calls
- Status: Accepted (Deployed across 25-engineer org)
- Context & Business Constraint:
  Frontier LLM guardrail checks added 1,500ms p95 latency and $120 per 100k tool calls.
- Options Considered:
  1. Secondary GPT-4o judge (rejected: slow, high variable cost, jailbreak risk)
  2. Inline deterministic proxy + calibrated ONNX INT8 scorer (selected)
- Measured SLA & Cost Impact:
  * Guardrail overhead: < 35ms p95 (40x faster)
  * Cost per 100k evaluations: ~$0.02 local compute vs $120 API fees
  * Auditability: 100% PII-redacted JSONL logs accepted by InfoSec`,
    },
  };

  let showReality = { m1: true, m2: true, m3: true, m4: true };
  let activeRunbook = 'reliable';

  function renderMyths() {
    const grid = document.getElementById('mythGrid');
    if (!grid) return;

    grid.innerHTML = MYTHS.map((m) => {
      const isReality = Boolean(showReality[m.id]);
      return `
      <button class="myth-card ${isReality ? 'showing-reality' : ''}" type="button" data-mid="${m.id}" aria-pressed="${isReality}">
        <div class="myth-badge-row">
          <span class="myth-pill">${isReality ? 'Production Reality' : 'Common Myth'}</span>
          <span class="myth-flip-hint">${isReality ? 'Click to view Myth' : 'Click to view Reality'}</span>
        </div>
        <div class="myth-title">${isReality ? m.realityTitle : m.myth}</div>
        <div class="myth-body">${isReality ? m.realityBody : `Reality check: click to see how FDEs handle this in production.`}</div>
      </button>`;
    }).join('');

    grid.querySelectorAll('.myth-card').forEach((card) => {
      card.addEventListener('click', () => {
        const mid = card.getAttribute('data-mid');
        if (!mid) return;
        showReality[mid] = !showReality[mid];
        renderMyths();
      });
    });
  }

  function renderRunbook() {
    const stage = document.getElementById('runbookStage');
    const rb = RUNBOOKS[activeRunbook];
    if (!stage || !rb) return;

    document.querySelectorAll('#runbookTabs .ptab').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-rb') === activeRunbook);
    });

    stage.innerHTML = `
      <div class="concept-title" style="margin-bottom:16px">${rb.title}</div>
      <div class="rb-meta-grid">
        <div class="rb-box">
          <h4>Core Principle</h4>
          <p>${rb.principle}</p>
        </div>
        <div class="rb-box">
          <h4>Practical Blueprint</h4>
          <ul>${rb.blueprint.map((b) => `<li>${b}</li>`).join('')}</ul>
        </div>
      </div>
      <div class="rb-code-wrap">
        <div class="rb-code-head">
          <span>${rb.artifactTitle}</span>
          <button class="copy-cmd-btn" type="button" id="rbCopyBtn">Copy Snippet</button>
        </div>
        <pre class="rb-code-pre"><code>${rb.artifact.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code></pre>
      </div>`;

    stage.querySelector('#rbCopyBtn')?.addEventListener('click', async () => {
      const btn = stage.querySelector('#rbCopyBtn');
      try {
        await navigator.clipboard.writeText(rb.artifact);
        if (btn) {
          btn.textContent = 'Copied!';
          setTimeout(() => {
            btn.textContent = 'Copy Snippet';
          }, 1500);
        }
      } catch (_) {}
    });
  }

  document.querySelectorAll('#runbookTabs .ptab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeRunbook = btn.getAttribute('data-rb') || 'reliable';
      renderRunbook();
    });
  });

  renderMyths();
  renderRunbook();
})();
