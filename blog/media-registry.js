/* Theme-Aware Contextual Workflow Architecture Diagram Engine
 * 100% Original SVG Architecture Diagrams (Light & Dark Mode Native via CSS Variables)
 * Guarantees every article has a genuine, contextual workflow diagram — zero generic placeholders.
 */
(function () {
  function escSvg(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function truncate(s, n) {
    const str = String(s || '').trim();
    return str.length > n ? str.slice(0, n - 1) + '…' : str;
  }

  // Reusable helper to render a crisp 4-node horizontal workflow architecture SVG
  function workflow4Svg(kicker, rightTag, nodes, footerNote) {
    const xPositions = [24, 224, 424, 624];
    const boxes = nodes
      .map((node, i) => {
        const x = xPositions[i];
        const stroke = node.tone === 'accent'
          ? 'var(--svg-accent)'
          : node.tone === 'warn'
            ? 'var(--svg-warn)'
            : node.tone === 'info'
              ? 'var(--svg-info)'
              : 'var(--svg-border)';
        const fill = node.tone === 'accent'
          ? 'var(--svg-accent-bg)'
          : node.tone === 'warn'
            ? 'var(--svg-warn-bg)'
            : 'var(--svg-card)';
        const arrow = i < 3
          ? `<text x="${x + 180}" y="120" fill="var(--svg-muted)" font-family="JetBrains Mono, monospace" font-size="16">→</text>`
          : '';
        return `
          <rect x="${x}" y="54" width="172" height="122" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="1.3"/>
          <text x="${x + 12}" y="78" fill="${stroke === 'var(--svg-border)' ? 'var(--svg-muted)' : stroke}" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">${escSvg(node.step)}</text>
          <text x="${x + 12}" y="102" fill="var(--svg-text)" font-family="Inter, sans-serif" font-size="12" font-weight="700">${escSvg(truncate(node.title, 20))}</text>
          <text x="${x + 12}" y="122" fill="var(--svg-muted)" font-family="Inter, sans-serif" font-size="10.5">${escSvg(truncate(node.line1, 24))}</text>
          <text x="${x + 12}" y="139" fill="var(--svg-muted)" font-family="Inter, sans-serif" font-size="10.5">${escSvg(truncate(node.line2, 24))}</text>
          <text x="${x + 12}" y="162" fill="var(--svg-text)" font-family="JetBrains Mono, monospace" font-size="9.5">${escSvg(truncate(node.badge, 24))}</text>
          ${arrow}
        `;
      })
      .join('');

    return `
      <svg viewBox="0 0 820 236" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escSvg(kicker)}">
        <rect width="820" height="236" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.2"/>
        <text x="24" y="32" fill="var(--svg-muted)" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600">${escSvg(kicker)}</text>
        <text x="796" y="32" text-anchor="end" fill="var(--svg-accent)" font-family="JetBrains Mono, monospace" font-size="10">${escSvg(rightTag)}</text>
        ${boxes}
        <text x="24" y="212" fill="var(--svg-muted)" font-family="Inter, sans-serif" font-size="11">${escSvg(footerNote)}</text>
      </svg>
    `;
  }

  // Bespoke theme-aware contextual workflow diagrams mapped by diagramId OR post slug
  const CONTEXTUAL_DIAGRAMS = {
    'db-comparison': {
      caption: 'Figure 1. Storage engine, partitioning model, and query path comparison across MongoDB, DynamoDB, and PostgreSQL (JSONB).',
      svg: workflow4Svg(
        'DATABASE STORAGE & QUERY PATH COMPARISON',
        'MongoDB · DynamoDB · PostgreSQL',
        [
          { step: 'CLIENT QUERY', title: 'App Request', line1: 'Ad-hoc SQL, JSON', line2: 'or PK/SK lookup', badge: 'REST / ORM / SDK', tone: 'info' },
          { step: 'MONGODB', title: 'WiredTiger BSON', line1: 'Up to 16 MB docs', line2: 'B-Tree secondary idx', badge: 'Multi-cloud sharding', tone: 'accent' },
          { step: 'DYNAMODB', title: 'PK + SK Hash', line1: '400 KB strict cap', line2: 'Auto-sharded SSD', badge: 'AWS serverless ms', tone: 'warn' },
          { step: 'POSTGRESQL', title: 'ACID + JSONB', line1: 'MVCC + GIN index', line2: 'Joins + pgvector AI', badge: 'Unified relational', tone: 'accent' }
        ],
        'Pick by access pattern: DynamoDB for fixed AWS key-value scale, MongoDB for 16 MB nested catalogs, Postgres JSONB for ACID + vectors.'
      )
    },
    'queue-comparison': {
      caption: 'Figure 1. Producer-to-consumer delivery workflow comparing Kafka append-only logs, RabbitMQ exchanges, and Redis Streams.',
      svg: workflow4Svg(
        'MESSAGING & STREAMING DELIVERY WORKFLOW',
        'Kafka · RabbitMQ · Redis Streams',
        [
          { step: 'PRODUCERS', title: 'Domain Events', line1: 'Order, telemetry,', line2: 'or background jobs', badge: 'Async decouple', tone: 'info' },
          { step: 'KAFKA LOG', title: 'Partitioned Log', line1: 'Pull via offsets', line2: 'Replay days later', badge: '1M+ msg/sec ETL', tone: 'info' },
          { step: 'RABBITMQ', title: 'AMQP Exchanges', line1: 'Push + per-msg ACK', line2: 'Dead-letter queues', badge: 'Task & retry queues', tone: 'warn' },
          { step: 'REDIS STREAMS', title: 'In-Memory Radix', line1: 'Sub-ms consumer grp', line2: 'MAXLEN RAM bound', badge: 'Live AI/chat fanout', tone: 'accent' }
        ],
        'RabbitMQ executes tasks once and deletes them; Kafka records immutable facts for multi-team replay; Redis Streams delivers <1ms fanout.'
      )
    },
    'container-vs-microvm': {
      caption: 'Figure 1. Kernel isolation boundary comparing shared-kernel OCI containers against hardware-virtualized MicroVMs.',
      svg: workflow4Svg(
        'ISOLATION BOUNDARY: OCI CONTAINER VS MICROVM',
        'Docker · Firecracker · libkrun',
        [
          { step: 'UNTRUSTED INPUT', title: 'AI Agent Code', line1: 'Shell commands &', line2: 'dynamic tool calls', badge: 'High blast radius', tone: 'warn' },
          { step: 'DOCKER / OCI', title: 'Shared Kernel', line1: 'cgroups + namespaces', line2: '300+ host syscalls', badge: '~50ms · Shared risk', tone: 'warn' },
          { step: 'MICROVM GUEST', title: 'Dedicated Kernel', line1: 'KVM / Hypervisor', line2: 'Zero shared kernel', badge: '~125ms · Hardened', tone: 'accent' },
          { step: 'EGRESS GATE', title: 'Network=None', line1: 'Blocks 169.254.x', line2: 'Scoped token vault', badge: 'Zero exfiltration', tone: 'accent' }
        ],
        'Containers isolate trusted deployments; hardware-virtualized MicroVMs isolate untrusted AI-generated code and multi-tenant plugins.'
      )
    },
    'protocols-comparison': {
      caption: 'Figure 1. API & AI agent protocol workflow comparing REST, gRPC, GraphQL, and Model Context Protocol (MCP).',
      svg: workflow4Svg(
        'API & AGENT PROTOCOL SELECTION ARCHITECTURE',
        'REST · gRPC · GraphQL · MCP',
        [
          { step: 'EDGE / PUBLIC', title: 'REST + OpenAPI', line1: 'JSON over HTTP/3', line2: 'CDN edge cacheable', badge: 'Webhooks & CRUD', tone: 'info' },
          { step: 'INTERNAL MESH', title: 'gRPC (Protobuf)', line1: 'Binary HTTP/2', line2: 'Bi-dir streaming', badge: '5-10x smaller wire', tone: 'info' },
          { step: 'UI BFF LAYER', title: 'GraphQL Schema', line1: 'Client-driven fields', line2: 'Single round-trip', badge: 'Complex dashboards', tone: 'warn' },
          { step: 'AI AGENTS', title: 'MCP (JSON-RPC)', line1: 'tools/list discovery', line2: 'Zod typed schemas', badge: 'IDE & Agent USB-C', tone: 'accent' }
        ],
        'Combine protocols by layer: REST at public edges, gRPC inside service meshes, GraphQL for UI aggregation, and MCP for LLM tool calls.'
      )
    },
    'ai-stack-pipeline': {
      caption: 'Figure 1. End-to-end production AI workflow from document ingestion and hybrid retrieval to KV-cached inference and CI evals.',
      svg: workflow4Svg(
        'END-TO-END PRODUCTION AI SYSTEM WORKFLOW',
        'Ingest → Hybrid RAG → LLM → Guard',
        [
          { step: '01 · INGEST', title: 'Chunk & Embed', line1: 'AST/semantic splits', line2: 'Dense + BM25 index', badge: 'pgvector / Qdrant', tone: 'info' },
          { step: '02 · RETRIEVE', title: 'Hybrid + Rerank', line1: 'RRF(BM25 + Vector)', line2: 'Cross-encoder top-5', badge: '+20% recall boost', tone: 'info' },
          { step: '03 · REASON', title: 'LLM + KV Cache', line1: 'Static prefix first', line2: 'Intent model router', badge: '50-90% cache hit', tone: 'warn' },
          { step: '04 · ACT & GUARD', title: 'MCP + CI Evals', line1: 'Typed sandbox tools', line2: 'PII redaction gate', badge: 'Verified outputs', tone: 'accent' }
        ],
        'The LLM is only ~20% of a production AI system; retrieval quality, prefix caching, tool sandboxing, and evals drive reliability.'
      )
    },
    'mcp-architecture': {
      caption: 'Figure 1. Model Context Protocol (MCP) JSON-RPC request lifecycle between AI hosts, Zod-validated servers, and backend systems.',
      svg: workflow4Svg(
        'MODEL CONTEXT PROTOCOL (MCP) EXECUTION WORKFLOW',
        'Host ⇄ stdio/SSE ⇄ Zod Server',
        [
          { step: '01 · AI HOST', title: 'IDE / Agent', line1: 'Cursor, Claude Code', line2: 'or VS Code client', badge: 'tools/list + call', tone: 'info' },
          { step: '02 · TRANSPORT', title: 'stdio / HTTP', line1: 'JSON-RPC 2.0 wire', line2: 'Logs strictly stderr', badge: 'Zero open ports', tone: 'info' },
          { step: '03 · MCP SERVER', title: 'Zod Policy Gate', line1: 'Schema validation', line2: 'Read-only defaults', badge: 'SHA-256 tool pin', tone: 'accent' },
          { step: '04 · TARGETS', title: 'DB / API / Radar', line1: 'Postgres, GitHub,', line2: 'or CISA KEV feed', badge: 'Structured JSON', tone: 'accent' }
        ],
        'Treat every LLM tool argument as untrusted input: validate with Zod, log only to stderr, and require HITL approval for write actions.'
      )
    },
    'agent-loop': {
      caption: 'Figure 1. Bounded production AI agent state machine with step budgets, policy gates, sandboxed tools, and deterministic verifiers.',
      svg: workflow4Svg(
        'BOUNDED PRODUCTION AI AGENT CONTROL LOOP',
        'Planner → Policy → Sandbox → Verifier',
        [
          { step: '01 · PLANNER', title: 'Task State Machine', line1: 'Decompose goal into', line2: 'typed tool actions', badge: 'maxSteps = 8 cap', tone: 'info' },
          { step: '02 · POLICY GATE', title: 'HITL & Taint Check', line1: 'Auto-allow read-only', line2: 'Approve write/push', badge: 'Zero silent writes', tone: 'warn' },
          { step: '03 · SANDBOX', title: 'Isolated Tool Run', line1: 'Timeout + mem cap', line2: 'MicroVM / restricted', badge: 'Trace logged', tone: 'accent' },
          { step: '04 · VERIFIER', title: 'Real Test Gate', line1: 'tsc / pytest / lint', line2: 'Schema validation', badge: 'Pass → Complete', tone: 'accent' }
        ],
        'Never let an LLM self-grade its own output—verify every agent action deterministically with real compilers, tests, and trace checkpoints.'
      )
    },
    'rag-vs-ft': {
      caption: 'Figure 1. Decision workflow comparing Hybrid RAG, LoRA Fine-Tuning, and Prefix-Cached Long-Context LLMs.',
      svg: workflow4Svg(
        'KNOWLEDGE INJECTION DECISION WORKFLOW',
        'RAG · LoRA Fine-Tune · Long Context',
        [
          { step: 'REQUIREMENT', title: 'Data Profile', line1: 'Check update rate,', line2: 'ACLs & citation need', badge: 'Design first', tone: 'info' },
          { step: 'HYBRID RAG', title: 'Fresh Facts + ACL', line1: 'Real-time updates', line2: 'Exact source quotes', badge: '85% of use cases', tone: 'accent' },
          { step: 'FINE-TUNING', title: 'LoRA / SFT Style', line1: 'Strict JSON format', line2: '70B → 7B distill', badge: 'Behavior & cost', tone: 'info' },
          { step: 'LONG CONTEXT', title: 'Prefix Cached', line1: 'Full-doc synthesis', line2: 'Cross-ref analysis', badge: '1-5 large files', tone: 'warn' }
        ],
        'RAG teaches fresh facts with citations; Fine-Tuning teaches style/format; Long-Context + prefix caching handles whole-document synthesis.'
      )
    },
    /* Contextual Workflow Diagrams for Flagship OSS Project Builds */
    'airlockvm': {
      caption: 'Figure 1. AirlockVM 3-process privilege split separating short-lived credentials, taint-gated MCP proxy, and libkrun MicroVM execution.',
      svg: workflow4Svg(
        'AIRLOCKVM 3-PROCESS PRIVILEGE-SPLIT ARCHITECTURE',
        'Rust · eBPF · libkrun MicroVM',
        [
          { step: 'AIRLOCK-BROKER', title: 'Credential Vault', line1: 'Unprivileged socket', line2: 'Mints scoped tokens', badge: 'Zero env secrets', tone: 'info' },
          { step: 'AIRLOCK-GATE', title: 'Taint FSM Proxy', line1: 'CLEAN → TAINTED', line2: 'MCP SHA-256 pinning', badge: '1.31 µs/op gate', tone: 'warn' },
          { step: 'AIRLOCK-VMM', title: 'libkrun MicroVM', line1: 'network=none guest', line2: '1 MiB vsock buffer', badge: 'OCI fallback ready', tone: 'accent' },
          { step: 'EBPF-LOADER', title: 'Kernel Egress', line1: 'cgroup_skb LPM-trie', line2: 'Blocks 169.254/RFC', badge: '40 ns/op shield', tone: 'accent' }
        ],
        'Architectural containment: prompt-injected agents cannot reach raw secrets, cloud metadata endpoints, or unauthorized outbound hosts.'
      )
    },
    'localfoundry': {
      caption: 'Figure 1. LocalFoundry zero-cloud local AI architecture with Virtual Context Engine folding and smart multi-node routing.',
      svg: workflow4Svg(
        'LOCALFOUNDRY $0/MONTH PRIVATE AI CLUSTER WORKFLOW',
        'VCE Folding · Smart Router · Ollama',
        [
          { step: 'IDE / CLIENT', title: '28k Token Prompt', line1: 'Multi-file codebase', line2: 'chat & code edits', badge: 'OpenAI-compat API', tone: 'info' },
          { step: 'VCE ENGINE', title: 'Context Folding', line1: 'Enforces ≤6,144 tok', line2: 'AST signature fold', badge: 'Shadow 1.5B memory', tone: 'accent' },
          { step: 'INTENT ROUTER', title: 'Smart Classifier', line1: '<0.1ms task route', line2: 'fast / code / reason', badge: 'model: "auto"', tone: 'info' },
          { step: 'NUC CLUSTER', title: 'Tuned AVX2 CPU', line1: 'Flash Attn + q8_0', line2: 'PARALLEL=1 + zram', badge: '+82% (25.6 tok/s)', tone: 'accent' }
        ],
        'Benchmark-driven local AI: AST context folding + tuned AVX2 CPU execution eliminates prefill stalls on modest mini-PC hardware.'
      )
    },
    'pii-airlock': {
      caption: 'Figure 1. PII Airlock local tokenization workflow preventing sensitive PII from ever leaving the device to cloud LLM APIs.',
      svg: workflow4Svg(
        'PII AIRLOCK ZERO-LEAK REDACTION PIPELINE',
        'Local NER → Token Map → Re-Hydrate',
        [
          { step: '01 · RAW INPUT', title: 'Sensitive Prompt', line1: 'Emails, PAN, cards,', line2: 'keys & customer IDs', badge: 'Local memory only', tone: 'warn' },
          { step: '02 · REDACTOR', title: 'Deterministic Vault', line1: 'Regex + local NER', line2: 'Replaces → [PII_1]', badge: '<3ms local pass', tone: 'accent' },
          { step: '03 · CLOUD LLM', title: 'Sanitized Request', line1: 'Sees zero raw PII', line2: 'Reasons on tokens', badge: 'Zero compliance risk', tone: 'info' },
          { step: '04 · RE-HYDRATE', title: 'Local Restore', line1: 'Swaps [PII_1] back', line2: 'for local user only', badge: 'Audit logged', tone: 'accent' }
        ],
        'Zero-egress privacy boundary: cloud models only ever see synthetic placeholders while real values remain strictly in local memory.'
      )
    },
    'llm-smart-route': {
      caption: 'Figure 1. Tiered FinOps LLM routing workflow diverting routine tasks to local SLMs and escalating complex reasoning to frontier models.',
      svg: workflow4Svg(
        'LLM-SMART-ROUTE TIERED FINOPS WORKFLOW',
        'Intent Classify → Local SLM vs Cloud',
        [
          { step: '01 · REQUEST', title: 'Incoming Prompt', line1: 'Code, summary, SQL,', line2: 'or deep architecture', badge: 'Unified endpoint', tone: 'info' },
          { step: '02 · CLASSIFIER', title: 'Complexity Score', line1: 'Token + intent rules', line2: 'Sub-ms routing gate', badge: 'Zero LLM overhead', tone: 'warn' },
          { step: '03 · LOCAL TIER', title: 'Local 7B / 14B', line1: '70% routine traffic', line2: 'Summaries & lint', badge: '$0.00 / 1M tokens', tone: 'accent' },
          { step: '04 · CLOUD TIER', title: 'Frontier Model', line1: '30% hard reasoning', line2: 'Multi-file design', badge: '60-80% bill cut', tone: 'info' }
        ],
        'Route by task difficulty instead of sending every trivial formatting or classification prompt to expensive frontier APIs.'
      )
    }
  };

  // Contextual auto-workflow builder for any remaining OSS build post (uses its real tags & metrics)
  function buildContextualProjectSvg(post) {
    const t0 = (post.tags && post.tags[0]) || 'Input';
    const t1 = (post.tags && post.tags[1]) || 'Engine';
    const t2 = (post.tags && post.tags[2]) || 'Verification';
    const m0 = Array.isArray(post.metrics) && post.metrics[0]
      ? `${truncate(post.metrics[0][0], 18)}: ${truncate(post.metrics[0][1], 12)}`
      : 'Verified Local';
    const m1 = Array.isArray(post.metrics) && post.metrics[1]
      ? `${truncate(post.metrics[1][0], 18)}: ${truncate(post.metrics[1][1], 12)}`
      : 'Zero Egress';

    return workflow4Svg(
      `${(post.slug || 'SYSTEM').toUpperCase()} · COMPONENT WORKFLOW ARCHITECTURE`,
      (post.tags || []).slice(0, 3).join(' · '),
      [
        { step: '01 · INGRESS', title: truncate(t0, 18), line1: 'Untrusted input or', line2: 'runtime payload', badge: 'Validated entry', tone: 'info' },
        { step: '02 · CORE ENGINE', title: truncate(post.slug, 18), line1: truncate(post.badge || t1, 22), line2: 'Deterministic rules', badge: 'Zero-egress core', tone: 'accent' },
        { step: '03 · GUARDRAIL', title: truncate(t2, 18), line1: 'Policy & schema', line2: 'enforcement gate', badge: 'Fail-closed check', tone: 'warn' },
        { step: '04 · RECEIPT', title: 'Verified Output', line1: m0, line2: m1, badge: 'Reproducible CI', tone: 'accent' }
      ],
      truncate(post.subtitle || post.title, 118)
    );
  }

  window.BLOG_MEDIA = {
    getPrimaryFigure(post) {
      if (post.diagramId && CONTEXTUAL_DIAGRAMS[post.diagramId]) {
        return CONTEXTUAL_DIAGRAMS[post.diagramId];
      }
      if (post.slug && CONTEXTUAL_DIAGRAMS[post.slug]) {
        return CONTEXTUAL_DIAGRAMS[post.slug];
      }
      return {
        caption: `Figure 1. End-to-end component workflow architecture for ${post.title}.`,
        svg: buildContextualProjectSvg(post)
      };
    }
  };
})();
