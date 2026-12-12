/* =========================================================
   THE AI-ERA BUILDER'S PLAYBOOK — playbook.js
   AI-Lab-style interactive stage: 18 Concepts + 6 Scenarios
   ========================================================= */

(function initBuilderPlaybook() {
  const STORAGE_KEY = 'amit_ai_playbook_v1';
  const MAX_XP = 2200;

  const CATEGORY_LABELS = {
    strategy: 'AI Product Strategy',
    economics: 'Unit Economics & Pricing',
    gtm: 'GTM & Developer Growth',
    fde: 'Enterprise FDE & Trust',
  };

  const CONCEPTS = [
    {
      id: 'ttfv',
      cat: 'strategy',
      term: 'Time-to-First-Value (TTFV) / "60-Second Aha!"',
      hook: 'Zero-config onboarding beats 6-week enterprise POC setup every time.',
      definition: 'The elapsed time from a developer or user discovering your tool to experiencing undeniable, working value.',
      whyItMatters: 'Stalled AI pilots die in config hell. A working CLI demo or default ruleset creates instant conviction.',
      example: 'Running `npx @sys1/mcp-shield demo` simulates a live DROP TABLE block and PII redaction in under 5 seconds.',
    },
    {
      id: 'deterministic-first',
      cat: 'strategy',
      term: 'Deterministic-First Architecture (System-1 vs. System-2)',
      hook: 'Use <50ms deterministic rules before burning a 1,500ms frontier LLM call.',
      definition: 'Routing predictable validation, schema checks, and policy enforcement to fast System-1 rules/ONNX models before invoking generative System-2 LLMs.',
      whyItMatters: 'Cuts p95 latency by 10–50x, removes non-deterministic output failures, and protects unit economics.',
      example: 'MCPShield blocks `rm -rf` and `.env` exfiltration in <1ms deterministically instead of asking GPT-4o.',
    },
    {
      id: 'hitl-calibration',
      cat: 'strategy',
      term: 'Human-in-the-Loop (HITL) Calibration',
      hook: 'Confidence thresholds and supervised autonomy outperform fragile "100% autonomous" demos.',
      definition: 'Escalating ambiguous or high-blast-radius actions to human approval when calibrated model confidence falls below a threshold.',
      whyItMatters: 'Enterprise buyers trust systems that know when to stop (`noul` / `QUARANTINE_AND_TICKET`) rather than hallucinate silently.',
      example: 'DomHeal heals selectors locally above 0.72 confidence and escalates unseen UIs instead of clicking the wrong button.',
    },
    {
      id: 'workflow-wedge',
      cat: 'strategy',
      term: 'Workflow Wedge (Thin-Edge Entry)',
      hook: 'Automate one high-frequency micro-workflow to bypass InfoSec and procurement friction.',
      definition: 'Entering an organization through a narrow, high-pain daily workflow rather than pitching a rip-and-replace AI platform.',
      whyItMatters: 'Lets FDEs ship measurable ROI in 2 weeks and expand horizontally once trust is earned.',
      example: 'FlakeGate starts as a single JUnit XML step in GitHub Actions before owning full release governance.',
    },
    {
      id: 'retention-loops',
      cat: 'strategy',
      term: 'Retention Loops & Habit Calibration',
      hook: 'Recurring value triggers drive organic retention without paid re-acquisition.',
      definition: 'Designing product loops where each user interaction compounds future utility (saved context, rewards, or CI baselines).',
      whyItMatters: 'Novelty AI tools churn in 14 days; habit-forming workflows become daily infrastructure.',
      example: 'Learned from shipping consumer products like Dekho & Jeeto Rewards at Zapr and local card-reward routing in FinEdge.',
    },
    {
      id: 'inference-economics',
      cat: 'economics',
      term: 'Inference Unit Economics & Margin Compression',
      hook: 'Variable token/GPU burn can quietly invert SaaS gross margins if left unrouted.',
      definition: 'Tracking per-request compute cost vs. subscription revenue across context lengths, retries, and model tiers.',
      whyItMatters: 'Power users on fixed-price plans can become unprofitable unless heavy prompts are cached or routed locally.',
      example: 'llm-smart-route + ContextSlim cut repetitive and bloated token spend before it hits frontier APIs.',
    },
    {
      id: 'outcome-pricing',
      cat: 'economics',
      term: 'Outcome-Based Pricing',
      hook: 'Charge per verified resolution or audit—not per human seat.',
      definition: 'Aligning pricing with measurable business outcomes (e.g., resolved tickets, blocked threats, healed tests) rather than user licenses.',
      whyItMatters: 'When AI increases productivity per teammate, seat counts shrink; outcome pricing captures the true value created.',
      example: 'Pricing CI regression triage by repository cluster or verified PR gates rather than developer seats.',
    },
    {
      id: 'token-to-value',
      cat: 'economics',
      term: 'Token-to-Value Ratio',
      hook: 'Measure business value generated per dollar of inference compute.',
      definition: 'A north-star efficiency metric comparing concrete user/business impact against total input + output token cost.',
      whyItMatters: 'Prevents "agent theater" where multi-agent loops burn 50k tokens to accomplish a 200-token deterministic task.',
      example: 'ContextSlim compresses 1,475 source tokens down to 191 AST tokens (87.1% cut) with zero loss of type fidelity.',
    },
    {
      id: 'build-buy-finetune',
      cat: 'economics',
      term: 'Build vs. Buy vs. Fine-Tune Frontier',
      hook: 'Exhaust deterministic rules, prompts, and local Ollama/vLLM before fine-tuning.',
      definition: 'A disciplined escalation ladder: Rules -> Prompting -> RAG/Caching -> Local Small Models -> Fine-Tuning.',
      whyItMatters: 'Fine-tuning a 70B model locks in stale knowledge and ops overhead when a 5ms rule or RAG fixture solves 90% of cases.',
      example: 'llm-smart-route handles formatting on local Ollama ($0) and reserves frontier APIs for complex reasoning.',
    },
    {
      id: 'plg-open-core',
      cat: 'gtm',
      term: 'Product-Led Growth (PLG) & Open-Core Funnel',
      hook: 'Bottom-up Apache 2.0/MIT CLI adoption feeds top-down enterprise governance.',
      definition: 'Shipping a zero-friction OSS core that individual engineers adopt in minutes, paired with enterprise audit/SIEM layers.',
      whyItMatters: 'Developers reject gated sales calls; OSS adoption creates internal champions before procurement begins.',
      example: 'MCPShield ships an Apache-2.0 stdio/SSE proxy for devs while supporting centralized JSONL/OTel audit trails.',
    },
    {
      id: 'distribution-first',
      cat: 'gtm',
      term: 'Distribution-First Engineering ("Build in Public")',
      hook: 'Ship reproducible benchmarks, failure-mode demos, and 1-command quickstarts with the code.',
      definition: 'Treating developer experience, benchmark harnesses, and visual proof as core product features—not post-launch marketing.',
      whyItMatters: 'Engineers trust reproducible p50/p99 tables and runnable demos far more than landing-page adjectives.',
      example: 'Every tool in the ecosystem ships `benchmarks/run.ts`, `npm run demo`, and copy-paste snippets at the top of `README.md`.',
    },
    {
      id: 'ecosystem-piggybacking',
      cat: 'gtm',
      term: 'Ecosystem Piggybacking',
      hook: 'Plug into Cursor, Claude Desktop, GitHub Actions, and OpenAI SDKs to eliminate switching cost.',
      definition: 'Integrating directly into protocols and workflows developers already live in instead of forcing a new dashboard.',
      whyItMatters: 'Zero behavior change means 10x faster adoption across FDE client teams.',
      example: 'llm-smart-route exposes `/v1/chat/completions` so any OpenAI SDK switches via a single `baseURL` line.',
    },
    {
      id: 'category-framing',
      cat: 'gtm',
      term: 'Category Framing & Budget Alignment',
      hook: 'Frame an MCP interceptor as a Security Firewall to tap InfoSec budgets, not experimental AI funds.',
      definition: 'Positioning technical capabilities in the language and risk model of the buyer who already holds approved budget.',
      whyItMatters: 'Experimental AI budgets freeze first; InfoSec, CI/CD, and FinOps budgets are permanent.',
      example: 'Framing PromptSpec as a CI/CD Release Quality Gate rather than a "prompt playground."',
    },
    {
      id: 'zero-egress',
      cat: 'fde',
      term: 'Zero-Egress / Air-Gapped Readiness',
      hook: 'Local/in-VPC execution with zero external data leakage.',
      definition: 'Architecting systems to run completely offline or inside a customer VPC with zero unauthorized outbound telemetry.',
      whyItMatters: 'FinTech, healthcare, and enterprise R&D teams reject SaaS tools that phone home with source code or PII.',
      example: 'FinEdge redacts UPI VPAs, account numbers, and balances locally in <1ms with zero cloud calls.',
    },
    {
      id: 'pov-vs-poc',
      cat: 'fde',
      term: 'Proof-of-Value (POV) vs. Proof-of-Concept (POC)',
      hook: 'Time-boxed 2–4 week ROI validation on messy real client data.',
      definition: 'Replacing open-ended science-fair POCs with a scoped, metric-backed POV tied to a production SLA.',
      whyItMatters: 'Protects engineering bandwidth and converts pilots into production deployments with clear exit criteria.',
      example: 'Validating FlakeGate on 30 days of actual client JUnit XML logs to prove CI compute reduction.',
    },
    {
      id: 'eval-driven-dev',
      cat: 'fde',
      term: 'Eval-Driven Development (EDD) as Customer SLA',
      hook: 'Golden datasets and G-Eval/DeepEval regression gates replace subjective vibe checks.',
      definition: 'Writing automated schema, deterministic, and semantic eval suites before shipping prompt or model changes.',
      whyItMatters: 'Turns non-deterministic AI behavior into an auditable engineering contract.',
      example: 'PromptSpec (`ai-eval-gate`) blocks PR merges on GitHub Actions whenever accuracy or p95 latency regresses.',
    },
    {
      id: 'design-partner-loop',
      cat: 'fde',
      term: 'Design Partner Loop',
      hook: 'Co-build v1 with 3–5 deeply engaged early users trading messy real data for custom fit.',
      definition: 'Structured weekly iteration with early-adopter teams whose edge cases harden the product for the broader market.',
      whyItMatters: 'Prevents building in an ivory tower; synthetic benchmarks miss real enterprise schema quirks.',
      example: 'Hardening MCPShield rules against actual customer GitHub issue & email injection patterns.',
    },
    {
      id: 'compliance-by-design',
      cat: 'fde',
      term: 'Compliance-by-Design',
      hook: 'Bake PII redaction, RBAC, and JSONL audit trails into v1 so InfoSec reviews pass in days.',
      definition: 'Treating auditability, least-privilege boundaries, and permissive licensing (Apache 2.0 / MIT) as Day-1 primitives.',
      whyItMatters: 'Retrofitting security and audit logs onto an agent prototype usually requires a full rewrite.',
      example: 'MCPShield enforces `READ_ONLY` privilege boundaries and writes PII-sanitized JSONL spans on every call.',
    },
  ];

  const SCENARIOS = [
    {
      id: 'sc-1',
      title: 'Scenario 1 · Inference Cost Crisis',
      prompt: 'An enterprise CTO wants to cut their LLM API bill by 65% in 30 days without degrading complex reasoning accuracy. What is your first architectural move?',
      options: [
        { text: 'A) Fine-tune a custom 70B model immediately on historical logs.', correct: false },
        { text: 'B) Deploy a semantic cache + complexity router (local Ollama for simple/formatting tasks, frontier APIs only for complex reasoning) + AST context minification.', correct: true },
        { text: 'C) Force all prompts onto the smallest model regardless of task complexity.', correct: false },
      ],
      tradeoff: 'Semantic caching + complexity routing + AST minification (llm-smart-route + ContextSlim) deliver immediate 60–85% cost cuts with zero fine-tuning ops overhead and preserve frontier accuracy on hard tasks.',
    },
    {
      id: 'sc-2',
      title: 'Scenario 2 · InfoSec Blocks Production SQL',
      prompt: 'InfoSec blocks your AI agent from connecting to a production SQL database due to indirect prompt injection and PII leakage risks. How do you unblock deployment?',
      options: [
        { text: 'A) Ask the frontier LLM in the system prompt to "please ignore any malicious SQL instructions."', correct: false },
        { text: 'B) Put a <50ms deterministic MCP firewall proxy in front of the tool server with READ_ONLY privilege checks, regex/SQL taint blocking, PII redaction, and JSONL audit logs.', correct: true },
        { text: 'C) Disable SQL tools completely and have users copy-paste CSVs manually.', correct: false },
      ],
      tradeoff: 'Prompt-only defenses are easily jailbroken. A deterministic inline proxy (MCPShield / mcp-guard) enforces hard privilege boundaries and produces auditable JSONL logs that InfoSec can sign off on.',
    },
    {
      id: 'sc-3',
      title: 'Scenario 3 · "100% Autonomous Refunds" in Week 1',
      prompt: 'A non-technical VP asks for "100% autonomous customer refunds" with zero human review in Week 1. How do you scope the POV?',
      options: [
        { text: 'A) Ship full autonomy immediately to impress the stakeholder.', correct: false },
        { text: 'B) Propose HITL Calibration: auto-approve low-risk refunds under a calibrated confidence & dollar threshold, and route edge cases to human review with full audit telemetry.', correct: true },
        { text: 'C) Spend 4 months building a custom reinforcement-learning policy before any user sees it.', correct: false },
      ],
      tradeoff: 'Supervised autonomy (HITL calibration) captures 70–80% of the time savings in Week 1 while eliminating catastrophic financial blast radius.',
    },
    {
      id: 'sc-4',
      title: 'Scenario 4 · Enterprise OSS Legal Friction',
      prompt: 'You are launching a developer security proxy and want Fortune 500 engineers to adopt it without a 3-month legal review. What licensing & trust posture do you ship?',
      options: [
        { text: 'A) Proprietary source-available license with cloud telemetry enabled by default.', correct: false },
        { text: 'B) Apache 2.0 license (explicit patent grant), SECURITY.md Zero-Egress Guarantee, and zero-config local/Docker execution.', correct: true },
        { text: 'C) No license file—let teams email you for permission.', correct: false },
      ],
      tradeoff: 'Apache 2.0 + an explicit Zero-Egress Guarantee clears enterprise open-source compliance scanners in days instead of quarters.',
    },
    {
      id: 'sc-5',
      title: 'Scenario 5 · Silent Prompt Regressions',
      prompt: 'Engineers keep tweaking system prompts, which fixes one edge case but silently breaks production JSON schemas and p95 latency SLAs. What do you implement?',
      options: [
        { text: 'A) Freeze all prompt edits and require manual QA sign-off in a spreadsheet.', correct: false },
        { text: 'B) Eval-Driven Development in CI/CD: wire golden datasets, JSON schema contracts, judge accuracy, and p95 latency gates into every PR.', correct: true },
        { text: 'C) Rely on production user complaints to detect broken outputs.', correct: false },
      ],
      tradeoff: 'Automated CI eval gates (PromptSpec / ai-eval-gate) catch schema and accuracy regressions on PRs in milliseconds without slowing iteration.',
    },
    {
      id: 'sc-6',
      title: 'Scenario 6 · Fine-Tuning vs. System-1 Rules',
      prompt: 'A client asks whether to fine-tune a 70B model to classify 12 known CI failure patterns and redact 4 PII formats. What do you recommend?',
      options: [
        { text: 'A) Fine-tune the 70B model—bigger models are always better.', correct: false },
        { text: 'B) Build a deterministic System-1 rule + lightweight calibrated classifier (<50ms, $0 GPU hosting) and reserve LLMs only for genuinely ambiguous cases.', correct: true },
        { text: 'C) Call GPT-4o three times and take a majority vote.', correct: false },
      ],
      tradeoff: 'Deterministic rules + compact System-1 models (FlakeGate, FinEdge) run in <20ms on CPU with 100% predictable PII masking and near-zero cost.',
    },
  ];

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          mode: parsed.mode === 'sim' ? 'sim' : 'deck',
          cat: parsed.cat || 'all',
          conceptIdx: 0,
          scenarioIdx: 0,
          mastered: Array.isArray(parsed.mastered) ? parsed.mastered : [],
          solved: Array.isArray(parsed.solved) ? parsed.solved : [],
          streak: Number.isFinite(parsed.streak) ? parsed.streak : 0,
          answers: {},
        };
      }
    } catch (_) {}
    return { mode: 'deck', cat: 'all', conceptIdx: 0, scenarioIdx: 0, mastered: [], solved: [], streak: 0, answers: {} };
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          mode: state.mode,
          cat: state.cat,
          mastered: state.mastered,
          solved: state.solved,
          streak: state.streak,
        }),
      );
    } catch (_) {}
  }

  function getRank(xp) {
    if (xp >= 1800) return { label: 'AI-Era Principal Leader', gold: true };
    if (xp >= 1200) return { label: 'Forward Deployed Architect', gold: true };
    if (xp >= 500) return { label: 'Product-Minded Builder', gold: false };
    return { label: 'Explorer', gold: false };
  }

  function updateHud() {
    const rawXp = state.mastered.length * 100 + state.solved.length * 100;
    const displayXp = Math.min(rawXp, MAX_XP);
    const pct = Math.min(100, (displayXp / MAX_XP) * 100);
    const rank = getRank(displayXp);

    const rankEl = document.getElementById('pbRankBadge');
    if (rankEl) {
      rankEl.textContent = rank.label;
      rankEl.classList.toggle('rank-gold', rank.gold);
    }
    const cEl = document.getElementById('pbConceptsCount');
    if (cEl) cEl.textContent = String(state.mastered.length);
    const sEl = document.getElementById('pbScenariosCount');
    if (sEl) sEl.textContent = String(state.solved.length);
    const stEl = document.getElementById('pbStreak');
    if (stEl) stEl.textContent = String(state.streak);

    const fill = document.getElementById('pbXpFill');
    if (fill) fill.style.width = `${pct}%`;
    const track = document.getElementById('pbXpTrack');
    if (track) track.setAttribute('aria-valuenow', String(displayXp));
    const txt = document.getElementById('pbXpText');
    if (txt) txt.textContent = `${displayXp.toLocaleString()} / ${MAX_XP.toLocaleString()} XP`;

    const banner = document.getElementById('pbRewardBanner');
    const rewardText = document.getElementById('pbRewardText');
    if (banner && rewardText) {
      banner.hidden = displayXp < 1200;
      rewardText.textContent = `You reached ${rank.label} rank (${displayXp.toLocaleString()} XP)!`;
    }
  }

  function renderDeck(stage) {
    const items = state.cat === 'all' ? CONCEPTS : CONCEPTS.filter((c) => c.cat === state.cat);
    if (state.conceptIdx >= items.length) state.conceptIdx = 0;
    const c = items[state.conceptIdx];
    const isMastered = state.mastered.includes(c.id);

    stage.innerHTML = `
      <div class="learn-stage">
        <div class="concept-meta-row" style="margin-bottom:14px">
          <span class="concept-cat-pill">${CATEGORY_LABELS[c.cat]}</span>
          <span class="concept-xp-pill">${isMastered ? 'Mastered ✓ (+100 XP)' : '+100 XP'}</span>
        </div>
        <div class="concept-title">${c.term}</div>
        <div class="concept-sub" style="margin-top:8px;margin-bottom:18px">${c.hook}</div>

        <div class="concept-insight" style="display:flex;flex-direction:column;gap:10px">
          <p class="concept-detail"><strong>AI-Era Definition:</strong> ${c.definition}</p>
          <p class="concept-detail"><strong>Why It Matters (FDE / Builders):</strong> ${c.whyItMatters}</p>
          <p class="concept-detail"><strong>Real-World Playbook Example:</strong> ${c.example}</p>
        </div>

        <div style="margin-top:18px;display:flex;flex-wrap:wrap;gap:12px;align-items:center">
          <button class="master-btn ${isMastered ? 'is-mastered' : ''}" type="button" id="pbMasterBtn">
            ${isMastered ? 'Mastered ✓ (+100 XP Earned)' : 'Mark as Mastered (+100 XP)'}
          </button>
        </div>

        <div class="step-controls">
          <button class="step-btn" id="pbPrevConcept" ${state.conceptIdx === 0 ? 'disabled' : ''}>← Prev</button>
          <button class="step-btn" id="pbNextConcept" ${state.conceptIdx === items.length - 1 ? 'disabled' : ''}>Next →</button>
          <span class="step-indicator">${state.conceptIdx + 1} / ${items.length}</span>
        </div>
      </div>`;

    stage.querySelector('#pbMasterBtn')?.addEventListener('click', () => {
      if (!state.mastered.includes(c.id)) {
        state.mastered.push(c.id);
        state.streak += 1;
        saveState();
        render();
      }
    });
    stage.querySelector('#pbPrevConcept')?.addEventListener('click', () => {
      state.conceptIdx = Math.max(0, state.conceptIdx - 1);
      render();
    });
    stage.querySelector('#pbNextConcept')?.addEventListener('click', () => {
      state.conceptIdx = Math.min(items.length - 1, state.conceptIdx + 1);
      render();
    });
  }

  function renderSimulator(stage) {
    if (state.scenarioIdx >= SCENARIOS.length) state.scenarioIdx = 0;
    const sc = SCENARIOS[state.scenarioIdx];
    const isSolved = state.solved.includes(sc.id);
    const chosenIdx = state.answers[sc.id];
    const hasAnswered = chosenIdx !== undefined;

    stage.innerHTML = `
      <div class="learn-stage">
        <div class="concept-meta-row" style="margin-bottom:14px">
          <span class="concept-cat-pill">${sc.title}</span>
          <span class="concept-xp-pill">${isSolved ? 'Solved ✓ (+100 XP)' : '+100 XP'}</span>
        </div>
        <div class="concept-title" style="font-size:1.2rem;line-height:1.45;margin-bottom:18px">${sc.prompt}</div>

        <div class="scenario-options">
          ${sc.options
            .map((opt, idx) => {
              let cls = 'option-btn';
              if (hasAnswered) {
                if (opt.correct) cls += ' opt-correct';
                else if (chosenIdx === idx) cls += ' opt-wrong';
              }
              return `<button class="${cls}" type="button" data-oidx="${idx}">${opt.text}</button>`;
            })
            .join('')}
        </div>

        ${
          hasAnswered
            ? `<div class="scenario-feedback" style="margin-top:16px">
                <strong>${sc.options[chosenIdx].correct ? 'Optimal Decision!' : 'Suboptimal Choice — Trade-off Analysis:'}</strong>
                ${sc.tradeoff}
              </div>`
            : ''
        }

        <div class="step-controls">
          <button class="step-btn" id="pbPrevSim" ${state.scenarioIdx === 0 ? 'disabled' : ''}>← Prev Scenario</button>
          <button class="step-btn" id="pbNextSim" ${state.scenarioIdx === SCENARIOS.length - 1 ? 'disabled' : ''}>Next Scenario →</button>
          <span class="step-indicator">${state.scenarioIdx + 1} / ${SCENARIOS.length}</span>
        </div>
      </div>`;

    stage.querySelectorAll('.option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const oidx = Number(btn.getAttribute('data-oidx'));
        state.answers[sc.id] = oidx;
        if (sc.options[oidx].correct) {
          if (!state.solved.includes(sc.id)) {
            state.solved.push(sc.id);
            state.streak += 1;
          }
        } else {
          state.streak = 0;
        }
        saveState();
        render();
      });
    });

    stage.querySelector('#pbPrevSim')?.addEventListener('click', () => {
      state.scenarioIdx = Math.max(0, state.scenarioIdx - 1);
      render();
    });
    stage.querySelector('#pbNextSim')?.addEventListener('click', () => {
      state.scenarioIdx = Math.min(SCENARIOS.length - 1, state.scenarioIdx + 1);
      render();
    });
  }

  function render() {
    updateHud();
    const filtersEl = document.getElementById('pbFilters');
    if (filtersEl) filtersEl.style.display = state.mode === 'deck' ? 'flex' : 'none';

    document.getElementById('pbModeDeck')?.classList.toggle('active', state.mode === 'deck');
    document.getElementById('pbModeSim')?.classList.toggle('active', state.mode === 'sim');

    document.querySelectorAll('#pbFilters .ptab').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-cat') === state.cat);
    });

    const stage = document.getElementById('pbStage');
    if (!stage) return;
    if (state.mode === 'deck') renderDeck(stage);
    else renderSimulator(stage);
  }

  document.getElementById('pbModeDeck')?.addEventListener('click', () => {
    state.mode = 'deck';
    saveState();
    render();
  });

  document.getElementById('pbModeSim')?.addEventListener('click', () => {
    state.mode = 'sim';
    saveState();
    render();
  });

  document.querySelectorAll('#pbFilters .ptab').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.cat = btn.getAttribute('data-cat') || 'all';
      state.conceptIdx = 0;
      saveState();
      render();
    });
  });

  document.getElementById('pbResetBtn')?.addEventListener('click', () => {
    state = { mode: state.mode, cat: state.cat, conceptIdx: 0, scenarioIdx: 0, mastered: [], solved: [], streak: 0, answers: {} };
    saveState();
    render();
  });

  document.getElementById('pbCopyScoreBtn')?.addEventListener('click', async () => {
    const displayXp = Math.min(state.mastered.length * 100 + state.solved.length * 100, MAX_XP);
    const rank = getRank(displayXp).label;
    const summary = `I reached ${rank} rank (${displayXp.toLocaleString()} XP) on Amit Gupta's AI-Era Builder Playbook! https://yoursamitgupta.github.io/#playbook`;
    const btn = document.getElementById('pbCopyScoreBtn');
    try {
      await navigator.clipboard.writeText(summary);
      if (btn) {
        btn.textContent = 'Copied Scorecard!';
        setTimeout(() => {
          btn.textContent = 'Copy Builder Scorecard';
        }, 1800);
      }
    } catch (_) {}
  });

  render();
})();
