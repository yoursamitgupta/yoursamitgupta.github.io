/* Visual System Design, Tech-Stack Comparisons & AI Engineering Crash Course Series
 * Reader-First Architecture Guides · Inline Retina SVG Diagrams · Interactive Decision Matrix
 */
(function () {
  window.BLOG_DIAGRAMS = {
    'db-comparison': `
      <svg viewBox="0 0 820 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MongoDB vs DynamoDB vs PostgreSQL JSONB Architecture">
        <rect width="820" height="270" rx="14" fill="#0d1117" stroke="#263042" stroke-width="1.5"/>
        <text x="24" y="30" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">STORAGE &amp; QUERY PATH COMPARISON</text>

        <!-- MongoDB -->
        <rect x="24" y="48" width="244" height="196" rx="10" fill="#111827" stroke="#10b981" stroke-opacity="0.5"/>
        <text x="40" y="74" fill="#10b981" font-family="Inter, sans-serif" font-size="14" font-weight="700">MongoDB (Document)</text>
        <rect x="40" y="88" width="212" height="36" rx="6" fill="#0b1220" stroke="#1f2937"/>
        <text x="52" y="110" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="11">BSON Docs (up to 16 MB)</text>
        <rect x="40" y="134" width="212" height="36" rx="6" fill="#0b1220" stroke="#1f2937"/>
        <text x="52" y="156" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="11">WiredTiger + B-Tree Indexes</text>
        <rect x="40" y="180" width="212" height="48" rx="6" fill="#064e3b" fill-opacity="0.35" stroke="#10b981" stroke-opacity="0.4"/>
        <text x="52" y="200" fill="#6ee7b7" font-family="Inter, sans-serif" font-size="11" font-weight="600">Best for: Ad-hoc queries,</text>
        <text x="52" y="216" fill="#a7f3d0" font-family="Inter, sans-serif" font-size="11">nested catalogs &amp; multi-cloud</text>

        <!-- DynamoDB -->
        <rect x="288" y="48" width="244" height="196" rx="10" fill="#111827" stroke="#f59e0b" stroke-opacity="0.5"/>
        <text x="304" y="74" fill="#f59e0b" font-family="Inter, sans-serif" font-size="14" font-weight="700">DynamoDB (Key-Value)</text>
        <rect x="304" y="88" width="212" height="36" rx="6" fill="#0b1220" stroke="#1f2937"/>
        <text x="316" y="110" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="11">PK + SK Hash (max 400 KB)</text>
        <rect x="304" y="134" width="212" height="36" rx="6" fill="#0b1220" stroke="#1f2937"/>
        <text x="316" y="156" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="11">Auto-Sharded SSD + GSIs</text>
        <rect x="304" y="180" width="212" height="48" rx="6" fill="#78350f" fill-opacity="0.35" stroke="#f59e0b" stroke-opacity="0.4"/>
        <text x="316" y="200" fill="#fcd34d" font-family="Inter, sans-serif" font-size="11" font-weight="600">Best for: Serverless AWS,</text>
        <text x="316" y="216" fill="#fde68a" font-family="Inter, sans-serif" font-size="11">single-digit ms at huge scale</text>

        <!-- PostgreSQL JSONB -->
        <rect x="552" y="48" width="244" height="196" rx="10" fill="#111827" stroke="#06b6d4" stroke-opacity="0.5"/>
        <text x="568" y="74" fill="#06b6d4" font-family="Inter, sans-serif" font-size="14" font-weight="700">PostgreSQL + JSONB</text>
        <rect x="568" y="88" width="212" height="36" rx="6" fill="#0b1220" stroke="#1f2937"/>
        <text x="580" y="110" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="11">ACID Tables + Binary JSONB</text>
        <rect x="568" y="134" width="212" height="36" rx="6" fill="#0b1220" stroke="#1f2937"/>
        <text x="580" y="156" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="11">MVCC + GIN + pgvector</text>
        <rect x="568" y="180" width="212" height="48" rx="6" fill="#164e63" fill-opacity="0.35" stroke="#06b6d4" stroke-opacity="0.4"/>
        <text x="580" y="200" fill="#67e8f9" font-family="Inter, sans-serif" font-size="11" font-weight="600">Best for: Joins + JSON +</text>
        <text x="580" y="216" fill="#a5f3fc" font-family="Inter, sans-serif" font-size="11">AI vectors in one database</text>
      </svg>
    `,
    'queue-comparison': `
      <svg viewBox="0 0 820 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kafka vs RabbitMQ vs Redis Streams Architecture">
        <rect width="820" height="260" rx="14" fill="#0d1117" stroke="#263042" stroke-width="1.5"/>
        <text x="24" y="30" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">MESSAGING &amp; STREAMING DELIVERY TOPOLOGY</text>

        <rect x="24" y="48" width="244" height="186" rx="10" fill="#111827" stroke="#06b6d4" stroke-opacity="0.5"/>
        <text x="40" y="74" fill="#06b6d4" font-family="Inter, sans-serif" font-size="14" font-weight="700">Apache Kafka</text>
        <text x="40" y="98" fill="#cbd5e1" font-family="JetBrains Mono, monospace" font-size="11">Append-Only Partition Log</text>
        <text x="40" y="122" fill="#94a3b8" font-family="Inter, sans-serif" font-size="11">• Pull-based consumer offsets</text>
        <text x="40" y="142" fill="#94a3b8" font-family="Inter, sans-serif" font-size="11">• Replay events days later</text>
        <text x="40" y="162" fill="#94a3b8" font-family="Inter, sans-serif" font-size="11">• 1M+ msg/sec throughput</text>
        <text x="40" y="206" fill="#67e8f9" font-family="JetBrains Mono, monospace" font-size="11">Use: Event sourcing &amp; ETL</text>

        <rect x="288" y="48" width="244" height="186" rx="10" fill="#111827" stroke="#f59e0b" stroke-opacity="0.5"/>
        <text x="304" y="74" fill="#f59e0b" font-family="Inter, sans-serif" font-size="14" font-weight="700">RabbitMQ</text>
        <text x="304" y="98" fill="#cbd5e1" font-family="JetBrains Mono, monospace" font-size="11">Smart Broker + Exchanges</text>
        <text x="304" y="122" fill="#94a3b8" font-family="Inter, sans-serif" font-size="11">• Push-based AMQP routing</text>
        <text x="304" y="142" fill="#94a3b8" font-family="Inter, sans-serif" font-size="11">• Per-message ACK &amp; DLQ</text>
        <text x="304" y="162" fill="#94a3b8" font-family="Inter, sans-serif" font-size="11">• Complex topic/header rules</text>
        <text x="304" y="206" fill="#fcd34d" font-family="JetBrains Mono, monospace" font-size="11">Use: Background job queues</text>

        <rect x="552" y="48" width="244" height="186" rx="10" fill="#111827" stroke="#10b981" stroke-opacity="0.5"/>
        <text x="568" y="74" fill="#10b981" font-family="Inter, sans-serif" font-size="14" font-weight="700">Redis Streams</text>
        <text x="568" y="98" fill="#cbd5e1" font-family="JetBrains Mono, monospace" font-size="11">In-Memory Radix Stream</text>
        <text x="568" y="122" fill="#94a3b8" font-family="Inter, sans-serif" font-size="11">• Sub-millisecond latency</text>
        <text x="568" y="142" fill="#94a3b8" font-family="Inter, sans-serif" font-size="11">• Lightweight consumer groups</text>
        <text x="568" y="162" fill="#94a3b8" font-family="Inter, sans-serif" font-size="11">• Bounded by RAM budget</text>
        <text x="568" y="206" fill="#6ee7b7" font-family="JetBrains Mono, monospace" font-size="11">Use: Real-time AI/chat feeds</text>
      </svg>
    `,
    'container-vs-microvm': `
      <svg viewBox="0 0 820 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Docker Containers vs MicroVMs Isolation Boundary">
        <rect width="820" height="260" rx="14" fill="#0d1117" stroke="#263042" stroke-width="1.5"/>
        <text x="24" y="30" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">ISOLATION BOUNDARY: SHARED KERNEL VS HARDWARE VIRTUALIZATION</text>

        <!-- Docker -->
        <rect x="24" y="48" width="372" height="190" rx="10" fill="#111827" stroke="#f59e0b" stroke-opacity="0.5"/>
        <text x="42" y="74" fill="#f59e0b" font-family="Inter, sans-serif" font-size="14" font-weight="700">Docker / OCI Container (Shared Host Kernel)</text>
        <rect x="42" y="88" width="160" height="44" rx="6" fill="#1e293b" stroke="#334155"/>
        <text x="64" y="114" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="11">App A (cgroups)</text>
        <rect x="216" y="88" width="160" height="44" rx="6" fill="#1e293b" stroke="#334155"/>
        <text x="238" y="114" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="11">App B (namespaces)</text>
        <rect x="42" y="144" width="334" height="36" rx="6" fill="#7c2d12" fill-opacity="0.45" stroke="#f59e0b"/>
        <text x="92" y="166" fill="#fde68a" font-family="JetBrains Mono, monospace" font-size="11">SHARED LINUX HOST KERNEL (300+ syscalls)</text>
        <text x="42" y="210" fill="#94a3b8" font-family="Inter, sans-serif" font-size="11">Fast (~50ms), tiny overhead — weak for untrusted AI code</text>

        <!-- MicroVM -->
        <rect x="424" y="48" width="372" height="190" rx="10" fill="#111827" stroke="#10b981" stroke-opacity="0.5"/>
        <text x="442" y="74" fill="#10b981" font-family="Inter, sans-serif" font-size="14" font-weight="700">MicroVM (Firecracker / libkrun)</text>
        <rect x="442" y="88" width="160" height="44" rx="6" fill="#064e3b" fill-opacity="0.35" stroke="#10b981"/>
        <text x="454" y="108" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="10">Untrusted Agent</text>
        <text x="454" y="123" fill="#6ee7b7" font-family="JetBrains Mono, monospace" font-size="10">+ Guest Kernel A</text>
        <rect x="616" y="88" width="160" height="44" rx="6" fill="#064e3b" fill-opacity="0.35" stroke="#10b981"/>
        <text x="628" y="108" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="10">Sandbox Task B</text>
        <text x="628" y="123" fill="#6ee7b7" font-family="JetBrains Mono, monospace" font-size="10">+ Guest Kernel B</text>
        <rect x="442" y="144" width="334" height="36" rx="6" fill="#0f172a" stroke="#10b981"/>
        <text x="488" y="166" fill="#6ee7b7" font-family="JetBrains Mono, monospace" font-size="11">KVM / Hypervisor Hardware Boundary</text>
        <text x="442" y="210" fill="#94a3b8" font-family="Inter, sans-serif" font-size="11">~125ms boot, hardware isolation — built for AI sandboxes</text>
      </svg>
    `,
    'protocols-comparison': `
      <svg viewBox="0 0 820 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="REST vs gRPC vs GraphQL vs MCP">
        <rect width="820" height="250" rx="14" fill="#0d1117" stroke="#263042" stroke-width="1.5"/>
        <text x="24" y="30" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">API &amp; AGENT PROTOCOL LANDSCAPE</text>
        <rect x="24" y="48" width="182" height="176" rx="10" fill="#111827" stroke="#94a3b8" stroke-opacity="0.4"/>
        <text x="40" y="74" fill="#f8fafc" font-family="Inter, sans-serif" font-size="14" font-weight="700">REST (HTTP)</text>
        <text x="40" y="100" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="11">JSON / HTTP 1.1-3</text>
        <text x="40" y="126" fill="#cbd5e1" font-family="Inter, sans-serif" font-size="11">Universal caching,</text>
        <text x="40" y="144" fill="#cbd5e1" font-family="Inter, sans-serif" font-size="11">public APIs &amp; CRUD</text>

        <rect x="220" y="48" width="182" height="176" rx="10" fill="#111827" stroke="#06b6d4" stroke-opacity="0.5"/>
        <text x="236" y="74" fill="#06b6d4" font-family="Inter, sans-serif" font-size="14" font-weight="700">gRPC</text>
        <text x="236" y="100" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="11">Protobuf / HTTP/2</text>
        <text x="236" y="126" fill="#cbd5e1" font-family="Inter, sans-serif" font-size="11">Low-latency internal</text>
        <text x="236" y="144" fill="#cbd5e1" font-family="Inter, sans-serif" font-size="11">microservices &amp; streams</text>

        <rect x="416" y="48" width="182" height="176" rx="10" fill="#111827" stroke="#f59e0b" stroke-opacity="0.5"/>
        <text x="432" y="74" fill="#f59e0b" font-family="Inter, sans-serif" font-size="14" font-weight="700">GraphQL</text>
        <text x="432" y="100" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="11">Typed Graph Query</text>
        <text x="432" y="126" fill="#cbd5e1" font-family="Inter, sans-serif" font-size="11">Client-driven fields,</text>
        <text x="432" y="144" fill="#cbd5e1" font-family="Inter, sans-serif" font-size="11">complex UI BFF layer</text>

        <rect x="612" y="48" width="184" height="176" rx="10" fill="#111827" stroke="#10b981" stroke-opacity="0.6"/>
        <text x="628" y="74" fill="#10b981" font-family="Inter, sans-serif" font-size="14" font-weight="700">MCP (AI Tools)</text>
        <text x="628" y="100" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="11">JSON-RPC stdio/SSE</text>
        <text x="628" y="126" fill="#cbd5e1" font-family="Inter, sans-serif" font-size="11">Dynamic tool discovery</text>
        <text x="628" y="144" fill="#cbd5e1" font-family="Inter, sans-serif" font-size="11">for LLMs &amp; IDEs</text>
      </svg>
    `,
    'ai-stack-pipeline': `
      <svg viewBox="0 0 820 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Modern AI System Components Pipeline">
        <rect width="820" height="250" rx="14" fill="#0d1117" stroke="#263042" stroke-width="1.5"/>
        <text x="24" y="30" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">END-TO-END PRODUCTION AI SYSTEM ANATOMY</text>

        <rect x="24" y="64" width="132" height="110" rx="10" fill="#111827" stroke="#06b6d4"/>
        <text x="38" y="92" fill="#06b6d4" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">1. INGEST</text>
        <text x="38" y="114" fill="#e2e8f0" font-family="Inter, sans-serif" font-size="11">Chunking +</text>
        <text x="38" y="132" fill="#e2e8f0" font-family="Inter, sans-serif" font-size="11">Embeddings</text>
        <text x="38" y="156" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">bge / text-3</text>

        <text x="164" y="124" fill="#64748b" font-family="JetBrains Mono, monospace" font-size="16">→</text>

        <rect x="186" y="64" width="136" height="110" rx="10" fill="#111827" stroke="#06b6d4"/>
        <text x="200" y="92" fill="#06b6d4" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">2. RETRIEVE</text>
        <text x="200" y="114" fill="#e2e8f0" font-family="Inter, sans-serif" font-size="11">Hybrid Vector</text>
        <text x="200" y="132" fill="#e2e8f0" font-family="Inter, sans-serif" font-size="11">+ BM25 + Rerank</text>
        <text x="200" y="156" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">pgvector / Qdrant</text>

        <text x="330" y="124" fill="#64748b" font-family="JetBrains Mono, monospace" font-size="16">→</text>

        <rect x="352" y="64" width="136" height="110" rx="10" fill="#111827" stroke="#f59e0b"/>
        <text x="366" y="92" fill="#f59e0b" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">3. REASON</text>
        <text x="366" y="114" fill="#e2e8f0" font-family="Inter, sans-serif" font-size="11">LLM Inference</text>
        <text x="366" y="132" fill="#e2e8f0" font-family="Inter, sans-serif" font-size="11">+ KV Cache</text>
        <text x="366" y="156" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">Router / SLM</text>

        <text x="496" y="124" fill="#64748b" font-family="JetBrains Mono, monospace" font-size="16">→</text>

        <rect x="518" y="64" width="132" height="110" rx="10" fill="#111827" stroke="#10b981"/>
        <text x="532" y="92" fill="#10b981" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">4. ACT (MCP)</text>
        <text x="532" y="114" fill="#e2e8f0" font-family="Inter, sans-serif" font-size="11">Typed Tool Calls</text>
        <text x="532" y="132" fill="#e2e8f0" font-family="Inter, sans-serif" font-size="11">+ Sandbox</text>
        <text x="532" y="156" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">JSON-RPC</text>

        <text x="658" y="124" fill="#64748b" font-family="JetBrains Mono, monospace" font-size="16">→</text>

        <rect x="680" y="64" width="116" height="110" rx="10" fill="#111827" stroke="#ef4444"/>
        <text x="694" y="92" fill="#ef4444" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">5. GUARD</text>
        <text x="694" y="114" fill="#e2e8f0" font-family="Inter, sans-serif" font-size="11">PII Redact +</text>
        <text x="694" y="132" fill="#e2e8f0" font-family="Inter, sans-serif" font-size="11">Eval Gates</text>
        <text x="694" y="156" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">CI + Telemetry</text>

        <text x="24" y="216" fill="#94a3b8" font-family="Inter, sans-serif" font-size="11">Every reliable AI product is a systems engineering pipeline—the model itself is only ~20% of the architecture.</text>
      </svg>
    `,
    'mcp-architecture': `
      <svg viewBox="0 0 820 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Model Context Protocol MCP Architecture">
        <rect width="820" height="240" rx="14" fill="#0d1117" stroke="#263042" stroke-width="1.5"/>
        <text x="24" y="30" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">MODEL CONTEXT PROTOCOL (MCP) REQUEST LIFECYCLE</text>

        <rect x="24" y="58" width="210" height="142" rx="10" fill="#111827" stroke="#06b6d4"/>
        <text x="40" y="84" fill="#06b6d4" font-family="Inter, sans-serif" font-size="14" font-weight="700">AI Host (IDE / Agent)</text>
        <text x="40" y="108" fill="#cbd5e1" font-family="Inter, sans-serif" font-size="11">Cursor · Claude · VS Code</text>
        <text x="40" y="134" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">1. tools/list</text>
        <text x="40" y="154" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">2. tools/call (JSON)</text>
        <text x="40" y="174" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">3. Render structured result</text>

        <text x="246" y="128" fill="#10b981" font-family="JetBrains Mono, monospace" font-size="12">⇄ stdio/SSE ⇄</text>

        <rect x="352" y="58" width="210" height="142" rx="10" fill="#111827" stroke="#10b981"/>
        <text x="368" y="84" fill="#10b981" font-family="Inter, sans-serif" font-size="14" font-weight="700">Your MCP Server</text>
        <text x="368" y="108" fill="#cbd5e1" font-family="Inter, sans-serif" font-size="11">Zod Schema Validation</text>
        <text x="368" y="134" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">• Allowlist inputs</text>
        <text x="368" y="154" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">• Pin tool hashes</text>
        <text x="368" y="174" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">• Read-only by default</text>

        <text x="574" y="128" fill="#64748b" font-family="JetBrains Mono, monospace" font-size="12">→ API/DB →</text>

        <rect x="656" y="58" width="140" height="142" rx="10" fill="#111827" stroke="#f59e0b"/>
        <text x="672" y="84" fill="#f59e0b" font-family="Inter, sans-serif" font-size="14" font-weight="700">Systems</text>
        <text x="672" y="112" fill="#cbd5e1" font-family="Inter, sans-serif" font-size="11">• PostgreSQL</text>
        <text x="672" y="134" fill="#cbd5e1" font-family="Inter, sans-serif" font-size="11">• GitHub / Jira</text>
        <text x="672" y="156" fill="#cbd5e1" font-family="Inter, sans-serif" font-size="11">• CVE Radar</text>
        <text x="672" y="178" fill="#cbd5e1" font-family="Inter, sans-serif" font-size="11">• Internal Docs</text>
      </svg>
    `,
    'agent-loop': `
      <svg viewBox="0 0 820 245" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Production AI Agent Control Loop">
        <rect width="820" height="245" rx="14" fill="#0d1117" stroke="#263042" stroke-width="1.5"/>
        <text x="24" y="30" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">BOUNDED PRODUCTION AI AGENT ARCHITECTURE (STATE MACHINE)</text>

        <rect x="24" y="60" width="166" height="106" rx="10" fill="#111827" stroke="#06b6d4"/>
        <text x="40" y="86" fill="#06b6d4" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">PLANNER</text>
        <text x="40" y="110" fill="#e2e8f0" font-family="Inter, sans-serif" font-size="11">Decompose goal</text>
        <text x="40" y="128" fill="#94a3b8" font-family="Inter, sans-serif" font-size="11">into typed steps</text>
        <text x="40" y="150" fill="#67e8f9" font-family="JetBrains Mono, monospace" font-size="10">max_steps = 8</text>

        <text x="198" y="118" fill="#64748b" font-family="JetBrains Mono, monospace" font-size="16">→</text>

        <rect x="220" y="60" width="174" height="106" rx="10" fill="#111827" stroke="#f59e0b"/>
        <text x="236" y="86" fill="#f59e0b" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">POLICY GATE</text>
        <text x="236" y="110" fill="#e2e8f0" font-family="Inter, sans-serif" font-size="11">Check permissions</text>
        <text x="236" y="128" fill="#94a3b8" font-family="Inter, sans-serif" font-size="11">&amp; require HITL on</text>
        <text x="236" y="150" fill="#fcd34d" font-family="JetBrains Mono, monospace" font-size="10">write / delete / pay</text>

        <text x="402" y="118" fill="#64748b" font-family="JetBrains Mono, monospace" font-size="16">→</text>

        <rect x="424" y="60" width="174" height="106" rx="10" fill="#111827" stroke="#10b981"/>
        <text x="440" y="86" fill="#10b981" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">SANDBOX TOOL</text>
        <text x="440" y="110" fill="#e2e8f0" font-family="Inter, sans-serif" font-size="11">Execute MCP tool</text>
        <text x="440" y="128" fill="#94a3b8" font-family="Inter, sans-serif" font-size="11">with timeout &amp; cap</text>
        <text x="440" y="150" fill="#6ee7b7" font-family="JetBrains Mono, monospace" font-size="10">isolated runtime</text>

        <text x="606" y="118" fill="#64748b" font-family="JetBrains Mono, monospace" font-size="16">→</text>

        <rect x="628" y="60" width="168" height="106" rx="10" fill="#111827" stroke="#ef4444"/>
        <text x="644" y="86" fill="#ef4444" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">VERIFIER</text>
        <text x="644" y="110" fill="#e2e8f0" font-family="Inter, sans-serif" font-size="11">Run tests / schema</text>
        <text x="644" y="128" fill="#94a3b8" font-family="Inter, sans-serif" font-size="11">check &amp; log trace</text>
        <text x="644" y="150" fill="#fca5a5" font-family="JetBrains Mono, monospace" font-size="10">pass → finish</text>

        <rect x="24" y="186" width="772" height="36" rx="8" fill="#0b1220" stroke="#1f2937"/>
        <text x="42" y="209" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="11">SHARED MEMORY: Working Context (≤8k tokens) + Episodic Trace Log + Deterministic Checkpoint Store</text>
      </svg>
    `,
    'rag-vs-ft': `
      <svg viewBox="0 0 820 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="RAG vs Fine-Tuning vs Long-Context Decision Matrix">
        <rect width="820" height="240" rx="14" fill="#0d1117" stroke="#263042" stroke-width="1.5"/>
        <text x="24" y="30" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">CHOOSING YOUR KNOWLEDGE INJECTION STRATEGY</text>

        <rect x="24" y="52" width="244" height="162" rx="10" fill="#111827" stroke="#06b6d4"/>
        <text x="40" y="80" fill="#06b6d4" font-family="Inter, sans-serif" font-size="14" font-weight="700">1. RAG (Retrieval)</text>
        <text x="40" y="106" fill="#cbd5e1" font-family="Inter, sans-serif" font-size="11">• Knowledge changes hourly</text>
        <text x="40" y="126" fill="#cbd5e1" font-family="Inter, sans-serif" font-size="11">• Must cite exact sources</text>
        <text x="40" y="146" fill="#cbd5e1" font-family="Inter, sans-serif" font-size="11">• Per-user ACL permissions</text>
        <text x="40" y="188" fill="#67e8f9" font-family="JetBrains Mono, monospace" font-size="11">Cost: Low · Setup: Days</text>

        <rect x="288" y="52" width="244" height="162" rx="10" fill="#111827" stroke="#10b981"/>
        <text x="304" y="80" fill="#10b981" font-family="Inter, sans-serif" font-size="14" font-weight="700">2. Fine-Tuning (LoRA/SFT)</text>
        <text x="304" y="106" fill="#cbd5e1" font-family="Inter, sans-serif" font-size="11">• Strict tone / JSON format</text>
        <text x="304" y="126" fill="#cbd5e1" font-family="Inter, sans-serif" font-size="11">• Domain-specific reasoning</text>
        <text x="304" y="146" fill="#cbd5e1" font-family="Inter, sans-serif" font-size="11">• Distill 70B → fast 7B model</text>
        <text x="304" y="188" fill="#6ee7b7" font-family="JetBrains Mono, monospace" font-size="11">Cost: Med · Setup: Weeks</text>

        <rect x="552" y="52" width="244" height="162" rx="10" fill="#111827" stroke="#f59e0b"/>
        <text x="568" y="80" fill="#f59e0b" font-family="Inter, sans-serif" font-size="14" font-weight="700">3. Long-Context + Cache</text>
        <text x="568" y="106" fill="#cbd5e1" font-family="Inter, sans-serif" font-size="11">• Whole-repo / PDF synthesis</text>
        <text x="568" y="126" fill="#cbd5e1" font-family="Inter, sans-serif" font-size="11">• Cross-document reasoning</text>
        <text x="568" y="146" fill="#cbd5e1" font-family="Inter, sans-serif" font-size="11">• Pair with prefix caching</text>
        <text x="568" y="188" fill="#fcd34d" font-family="JetBrains Mono, monospace" font-size="11">Cost: High/req · Setup: Hours</text>
      </svg>
    `
  };

  const VISUAL_POSTS = [
    /* ===================== STACK COMPARISONS (A vs B) ===================== */
    {
      slug: 'mongodb-vs-dynamodb-vs-postgres',
      series: 'comparisons',
      date: '2026-12-22',
      readTime: '7 min read',
      badge: 'Stack Comparison · Databases',
      diagramId: 'db-comparison',
      title: 'MongoDB vs. DynamoDB vs. PostgreSQL (JSONB): Storage Engines, Partitioning & Cost Traps',
      subtitle: 'A component-level engineering breakdown of document stores, serverless key-value tables, and relational JSONB—so teams pick the right database before migrations hurt.',
      tags: ['Databases', 'System Design', 'MongoDB', 'DynamoDB', 'PostgreSQL'],
      repoUrl: 'https://github.com/yoursamitgupta',
      story: [
        'Choosing between **MongoDB**, **Amazon DynamoDB**, and **PostgreSQL (with JSONB)** is one of the highest-leverage architectural decisions a team makes. On paper, all three store JSON payloads. Under production traffic, their storage engines, query planners, and billing curves behave like completely different machines.',
        'Teams frequently pick DynamoDB for "infinite scale" only to discover they need ad-hoc analytics queries six months later—or pick MongoDB for schema flexibility only to hit working-set RAM walls when secondary indexes outgrow instance memory.'
      ],
      whatFailed: [
        'Using **DynamoDB** without pre-designing every access pattern leads to full-table `Scan` operations, ballooning Read Capacity Units (RCUs) and blowing past the **400 KB item size cap**.',
        'Using **MongoDB** for deeply relational financial ledgers creates painful application-level joins and oversized B-Tree indexes that thrash WiredTiger cache.',
        'Assuming **PostgreSQL** cannot handle semi-structured data ignores modern `JSONB` + `GIN` indexing and `pgvector` for AI embeddings.'
      ],
      howWeSolved: [
        '**MongoDB (WiredTiger):** Best when documents are rich, hierarchical aggregates (product catalogs, CMS trees, event payloads up to **16 MB**) and teams need multi-cloud portability plus flexible ad-hoc filtering.',
        '**DynamoDB (Partition + Sort Key):** Best for **AWS-native serverless** workloads (Lambda, high-throughput session/cart/IoT lookups) where access patterns are fixed upfront and single-digit millisecond p99 latency with zero DBA overhead matters most.',
        '**PostgreSQL + JSONB:** The default workhorse for 80% of SaaS and FinTech systems—combining strict **ACID transactions**, relational joins, indexed `JSONB` columns, and `pgvector` without running two separate databases.'
      ],
      decisionChecklist: [
        { need: 'Fixed key-value lookups on AWS Lambda + scale-to-zero', pick: 'DynamoDB (On-Demand)' },
        { need: 'Evolving nested JSON catalogs > 400 KB + multi-cloud', pick: 'MongoDB Atlas' },
        { need: 'ACID joins + flexible JSON attributes + AI vector search', pick: 'PostgreSQL + JSONB + pgvector' }
      ],
      takeaway: 'Start with PostgreSQL + JSONB unless you have a concrete requirement for DynamoDB serverless scale-to-zero on AWS or MongoDB multi-cloud document sharding.',
      terminal: `-- PostgreSQL JSONB with GIN index (fast ad-hoc queries + ACID joins)
CREATE TABLE events (
  id BIGSERIAL PRIMARY KEY,
  tenant_id UUID NOT NULL,
  payload JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);
CREATE INDEX idx_events_payload_gin ON events USING GIN (payload jsonb_path_ops);

-- Query nested JSON key in < 2ms
SELECT id, payload->>'merchant' FROM events
WHERE payload @> '{"category": "TRAVEL"}';`,
      metricHeaders: ['Dimension', 'MongoDB', 'DynamoDB', 'PostgreSQL (JSONB)'],
      metrics: [
        ['Max Item / Row Size', '16 MB (BSON)', '400 KB strict cap', '1 GB (TOAST compressed)'],
        ['Ad-Hoc Queries', 'Full query + aggregation', 'Limited (PK/SK + GSIs)', 'Full SQL + JSONB + Joins'],
        ['Scaling Model', 'Replica sets + Sharding', 'Serverless auto-sharding', 'Vertical + Read Replicas / Citus'],
        ['Cloud Lock-In', 'Low (Atlas / Self-host)', 'High (AWS-only)', 'Zero (Any cloud / local)'],
        ['AI Vector Search', 'Atlas Vector Search', 'External (OpenSearch)', 'Native pgvector extension']
      ],
      quickstart: `# Spin up PostgreSQL 17 + pgvector locally in 10 seconds
docker run -d --name pg-jsonb -e POSTGRES_PASSWORD=dev -p 5432:5432 pgvector/pgvector:pg17`,
      synergy: 'Use PostgreSQL + JSONB as your primary system of record, pair with Redis for hot caching, and offload high-volume AWS serverless lookups to DynamoDB only when access patterns are locked.'
    },
    {
      slug: 'kafka-vs-rabbitmq-vs-redis-streams',
      series: 'comparisons',
      date: '2026-12-22',
      readTime: '6 min read',
      badge: 'Stack Comparison · Messaging',
      diagramId: 'queue-comparison',
      title: 'Kafka vs. RabbitMQ vs. Redis Streams: Logs, Brokers, Backpressure & Ordering',
      subtitle: 'Why treating Kafka like a task queue causes operational pain—and how to choose between append-only event logs, smart AMQP brokers, and in-memory streams.',
      tags: ['System Design', 'Kafka', 'RabbitMQ', 'Redis', 'Distributed Systems'],
      repoUrl: 'https://github.com/yoursamitgupta',
      story: [
        'Distributed systems rely on asynchronous messaging to decouple services, absorb traffic spikes, and prevent cascading failures. Yet engineering teams routinely conflate **event streaming logs** (Kafka) with **work/task queues** (RabbitMQ).',
        'Understanding one architectural distinction—**pull-based durable log with replay** vs. **push-based broker that deletes messages after ACK**—immediately clarifies which tool fits your workload.'
      ],
      whatFailed: [
        'Deploying a 3-broker **Kafka** cluster just to send 200 background emails per minute adds massive ZooKeeper/KRaft operational overhead and lacks per-message retry/delay queues out of the box.',
        'Using **RabbitMQ** for analytics event replay fails because messages are removed once acknowledged by consumers.',
        'Storing unbounded multi-day audit logs in **Redis Streams** exhausts RAM and triggers OOM evictions.'
      ],
      howWeSolved: [
        '**Apache Kafka:** Choose when multiple independent downstream consumers (search indexer, billing, ML feature pipeline, audit log) need to read the **same immutable event stream** at different speeds and replay history.',
        '**RabbitMQ:** Choose for **complex routing and background job queues** (email dispatch, PDF rendering, payment retries) where per-message ACK, Dead-Letter Exchanges (DLX), and priority queues matter.',
        '**Redis Streams:** Choose when you already run Redis and need **sub-millisecond real-time fan-out** (live chat, AI token streaming, lightweight microservice events) within a bounded memory window (`MAXLEN`).'
      ],
      decisionChecklist: [
        { need: 'Multi-consumer event replay, CDC & 100k+ events/sec', pick: 'Apache Kafka (or Redpanda)' },
        { need: 'Background job retries, DLQ & topic/header routing', pick: 'RabbitMQ' },
        { need: 'Sub-ms real-time AI/chat stream with minimal ops', pick: 'Redis Streams (XADD / XREADGROUP)' }
      ],
      takeaway: 'Use RabbitMQ for tasks you execute once and delete; use Kafka for facts you record once and replay across many teams.',
      terminal: `# Redis Streams producer + consumer group (bounded to 10k events)
XADD ai:events MAXLEN ~ 10000 * type "cve_alert" severity "critical"
XGROUP CREATE ai:events triage-workers 0 MKSTREAM
XREADGROUP GROUP triage-workers worker-1 COUNT 10 STREAMS ai:events >`,
      metricHeaders: ['Capability', 'Apache Kafka', 'RabbitMQ', 'Redis Streams'],
      metrics: [
        ['Architecture', 'Append-only partitioned log', 'Smart broker + exchanges', 'In-memory radix tree log'],
        ['Event Replay', 'Yes (days to forever)', 'No (deleted on ACK)', 'Yes (while in RAM cap)'],
        ['Typical Latency', '5–15 ms', '1–5 ms', '< 1 ms'],
        ['Ordering Guarantee', 'Strict per partition key', 'Single-consumer queue', 'Strict per stream key'],
        ['Ops Footprint', 'Medium–High', 'Low–Medium', 'Very Low']
      ],
      quickstart: `# Test Redis Streams locally with zero cluster setup
docker run -d --name redis-stream -p 6379:6379 redis:7-alpine`,
      synergy: 'Many production architectures pair Kafka for durable cross-service domain events with Redis Streams or RabbitMQ for low-latency worker queues.'
    },
    {
      slug: 'docker-vs-microvms',
      series: 'comparisons',
      date: '2026-12-22',
      readTime: '6 min read',
      badge: 'Stack Comparison · Security & Infra',
      diagramId: 'container-vs-microvm',
      title: 'Docker Containers vs. MicroVMs (Firecracker & libkrun): Kernel Isolation for AI Agents',
      subtitle: 'Why Linux namespaces and cgroups are not a true security boundary for untrusted AI-generated code—and how lightweight MicroVMs close the gap in ~125ms.',
      tags: ['Docker', 'MicroVM', 'Firecracker', 'Security', 'AI Agents'],
      repoUrl: 'https://github.com/yoursamitgupta',
      story: [
        'For trusted first-party microservices, **Docker/OCI containers** are unbeatable: fast startup, tiny memory footprint, and universal tooling. However, AI coding agents, plugin sandboxes, and multi-tenant serverless functions execute **untrusted code**.',
        'Every Docker container on a host shares the **exact same Linux kernel**. A single kernel privilege-escalation vulnerability (`Dirty Pipe`, `io_uring`, `netfilter`) lets a compromised container escape to the host and read sibling secrets.'
      ],
      whatFailed: [
        'Running autonomous AI code-execution tools inside `docker run` with mounted host sockets (`/var/run/docker.sock`) or unrestricted outbound egress enables trivial container escape and SSRF to `169.254.169.254`.',
        'Assuming `--read-only` alone stops kernel syscall exploits.'
      ],
      howWeSolved: [
        '**Docker / OCI Containers:** Ideal for trusted application services, CI builds, and local dev where speed and density dominate. Always harden with non-root users, `--cap-drop=ALL`, `seccomp`, and read-only root filesystems.',
        '**MicroVMs (AWS Firecracker, Cloud Hypervisor, libkrun):** Give every untrusted workload its own **minimal guest Linux kernel** isolated by hardware virtualization (KVM / Apple Hypervisor.framework), booting in ~125 ms with <5 MiB memory overhead.'
      ],
      decisionChecklist: [
        { need: 'Trusted internal APIs & microservices on Kubernetes', pick: 'Hardened OCI Containers (Docker / containerd)' },
        { need: 'Running untrusted AI-generated code or multi-tenant plugins', pick: 'MicroVMs (Firecracker / libkrun / Kata)' }
      ],
      takeaway: 'Containers isolate deployments; MicroVMs isolate untrusted code. For AI agents executing shell commands, always prefer hardware-virtualized MicroVMs with network-none or strict egress proxies.',
      terminal: `# Minimum hardening flags when you must use Docker containers
docker run --rm --read-only \\
  --cap-drop=ALL \\
  --security-opt=no-new-privileges:true \\
  --network=none \\
  --memory=512m --cpus=1 \\
  --user 1000:1000 my-sandbox-image`,
      metricHeaders: ['Dimension', 'Docker / OCI Container', 'MicroVM (Firecracker / libkrun)'],
      metrics: [
        ['Isolation Layer', 'Shared host Linux kernel', 'Dedicated guest kernel + KVM'],
        ['Cold Boot Time', '~30–80 ms', '~125–250 ms'],
        ['Memory Overhead', '~2–5 MB', '~5–15 MB'],
        ['Untrusted AI Code', 'Risky (shared syscall surface)', 'Production-grade boundary']
      ],
      quickstart: `# Inspect your host KVM readiness for MicroVMs on Linux
ls -l /dev/kvm && uname -r`,
      synergy: 'Pair MicroVM execution boundaries with zero-egress network policies and short-lived scoped tokens so even a prompt-injected agent cannot exfiltrate credentials.'
    },
    {
      slug: 'rest-vs-grpc-vs-graphql-vs-mcp',
      series: 'comparisons',
      date: '2026-12-22',
      readTime: '6 min read',
      badge: 'Stack Comparison · APIs & Protocols',
      diagramId: 'protocols-comparison',
      title: 'REST vs. gRPC vs. GraphQL vs. MCP: Choosing the Right Protocol for APIs & AI Agents',
      subtitle: 'How HTTP/JSON, binary Protobuf, typed graph queries, and Model Context Protocol (MCP) fit together in modern distributed systems.',
      tags: ['REST', 'gRPC', 'GraphQL', 'MCP', 'API Design'],
      repoUrl: 'https://github.com/yoursamitgupta',
      story: [
        'Modern engineering teams no longer pick a single API protocol for everything. Public web clients, internal microservices, mobile dashboards, and LLM coding agents have fundamentally different wire and discovery requirements.',
        'The arrival of **MCP (Model Context Protocol)** added a fourth standard: a JSON-RPC interface built specifically so AI models can dynamically discover tools, inspect input schemas, and invoke capabilities safely.'
      ],
      whatFailed: [
        'Exposing raw internal **gRPC** directly to browsers without gRPC-Web proxies complicates debugging and CDN caching.',
        'Handing an AI agent 40 ad-hoc **REST** endpoints in a system prompt wastes thousands of context tokens and breaks whenever a query parameter changes.'
      ],
      howWeSolved: [
        '**REST:** Default for public APIs, webhooks, and CDN-cacheable resources.',
        '**gRPC:** Best for internal service-to-service calls needing strict `.proto` contracts, bi-directional streaming, and 5–10× smaller payloads.',
        '**GraphQL:** Best as a Backend-for-Frontend (BFF) when web/mobile clients aggregate deeply nested data from multiple services in one round trip.',
        '**MCP:** Best for exposing **typed tools, resources, and prompts** to AI hosts (Cursor, Claude Code, VS Code, custom agents) with standardized discovery.'
      ],
      decisionChecklist: [
        { need: 'Public developer API + HTTP caching', pick: 'REST + OpenAPI 3.1' },
        { need: 'High-throughput internal microservices', pick: 'gRPC (Protobuf over HTTP/2)' },
        { need: 'Flexible UI data fetching across many models', pick: 'GraphQL BFF' },
        { need: 'Plugging databases/tools into AI coding agents', pick: 'MCP (JSON-RPC over stdio / Streamable HTTP)' }
      ],
      takeaway: 'Use REST at the edge, gRPC between services, GraphQL for complex UI aggregation, and MCP to connect AI agents to tools.',
      terminal: `// Minimal MCP tool schema (JSON-RPC tools/list response)
{
  "name": "check_cve_exposure",
  "description": "Checks a package version against CISA KEV advisories",
  "inputSchema": {
    "type": "object",
    "properties": { "package": { "type": "string" }, "version": { "type": "string" } },
    "required": ["package"]
  }
}`,
      metricHeaders: ['Protocol', 'Wire Format', 'Primary Strength', 'Watch-Out'],
      metrics: [
        ['REST', 'JSON / HTTP', 'Universal caching & tooling', 'Over/under-fetching'],
        ['gRPC', 'Binary Protobuf', 'Low latency & streaming', 'Not human-readable on wire'],
        ['GraphQL', 'JSON over HTTP', 'Exact client-driven fields', 'N+1 query & caching complexity'],
        ['MCP', 'JSON-RPC 2.0', 'Standard AI tool discovery', 'Must pin schemas against injection']
      ],
      quickstart: `# Validate an OpenAPI or MCP JSON schema locally
npx --yes @modelcontextprotocol/inspector`,
      synergy: 'Expose your existing REST or gRPC services to AI assistants by wrapping a thin, read-only MCP server with strict Zod validation around them.'
    },

    /* ===================== AI ENGINEERING CRASH COURSE ===================== */
    {
      slug: 'ai-components-crash-course',
      series: 'ai-crash-course',
      date: '2026-12-22',
      readTime: '8 min read',
      badge: 'AI Crash Course · Part 1',
      diagramId: 'ai-stack-pipeline',
      title: 'The Modern AI Stack Crash Course: Tokens, Embeddings, Vector DBs, Rerankers & KV Cache',
      subtitle: 'A no-fluff systems guide to every core component inside a production AI application—how each piece works, where latency hides, and how to keep costs predictable.',
      tags: ['AI Crash Course', 'LLM', 'Embeddings', 'Vector DB', 'KV Cache'],
      repoUrl: 'https://github.com/yoursamitgupta',
      story: [
        'Most tutorials make AI look like a single `fetch("/v1/chat/completions")` call. In production, the LLM is only ~20% of the system. The other 80% is **chunking, embeddings, hybrid retrieval, reranking, KV-cache management, tool sandboxing, and automated evals**.',
        'This crash course breaks down each building block from first principles so any backend or frontend engineer can architect reliable AI systems.'
      ],
      whatFailed: [
        'Naive fixed-size character chunking splits code functions and legal clauses mid-sentence, causing retrieval to miss critical context.',
        'Relying on pure vector cosine similarity alone misses exact identifiers like `CVE-2026-4102`, SKU numbers, or error codes—where **BM25 keyword search** still wins.',
        'Sending uncached 30k-token system prompts on every turn explodes TTFT (Time-To-First-Token) and cloud API bills.'
      ],
      howWeSolved: [
        '**1. Tokenizer & Context Window:** LLMs read sub-word integers (tokens, ~4 chars/token in English). Keep prompts structured and trim stale history to avoid "lost-in-the-middle" degradation.',
        '**2. Embeddings + Hybrid Search:** Convert text into dense vectors (`bge-small`, `text-embedding-3`) stored in `pgvector` or Qdrant, and combine with **BM25 lexical search** via Reciprocal Rank Fusion (RRF).',
        '**3. Cross-Encoder Reranker:** Retrieve top 30 candidates cheaply, then score the top 5 with a fast cross-encoder reranker—typically boosting answer accuracy by 15–25%.',
        '**4. KV Cache & Prefix Caching:** Transformer attention caches Key/Value tensors for static prompt prefixes. Put static instructions & schemas **first** and dynamic user text **last** to hit 50–90% prefix cache discounts.'
      ],
      decisionChecklist: [
        { need: 'Exact CVE / SKU / function-name lookup', pick: 'Hybrid Search (BM25 + Vector + RRF)' },
        { need: 'Lower LLM latency & 50%+ token cost savings', pick: 'Prefix Caching + Intent Router (Small → Frontier)' },
        { need: 'Prevent silent regressions after prompt edits', pick: 'Deterministic Golden-Set Eval Gate in CI' }
      ],
      takeaway: 'Great AI engineering is classic distributed-systems discipline: hybrid retrieval beats pure vectors, reranking beats bigger prompts, and prefix caching beats throwing GPUs at latency.',
      terminal: `# Hybrid Retrieval Formula (Reciprocal Rank Fusion)
RRF_score(doc) = 1 / (60 + rank_bm25(doc)) + 1 / (60 + rank_vector(doc))

# Prompt Ordering for Maximum KV / Prefix Cache Hit Rate:
[1. Static System Role & Rules]       <-- Cached across all requests!
[2. Static Tool / JSON Schemas]       <-- Cached across all requests!
[3. Dynamic Retrieved Chunks + Query] <-- Only this part recomputed`,
      metricHeaders: ['AI Component', 'Primary Role', 'Typical Latency', 'Common Mistake'],
      metrics: [
        ['Embedding Model', 'Text → semantic vector', '5–25 ms', 'Ignoring exact keyword search'],
        ['Vector + BM25 DB', 'Retrieve top-K chunks', '10–40 ms', 'Oversized unindexed tables'],
        ['Reranker', 'Precision-sort top 5', '30–80 ms', 'Skipping rerank on noisy docs'],
        ['LLM + KV Cache', 'Reasoning & synthesis', '300 ms–4 s', 'Putting timestamps at prompt start (breaks cache!)'],
        ['Guardrails / Evals', 'Safety & regression gate', '5–50 ms', 'Shipping prompts without CI tests']
      ],
      quickstart: `# Run a local embedding + LLM stack for $0 using Ollama
ollama pull nomic-embed-text && ollama pull qwen2.5-coder:7b`,
      synergy: 'Master these 5 components first—they form the foundation for every RAG pipeline, MCP server, and autonomous agent.'
    },
    {
      slug: 'build-mcp-server-guide',
      series: 'ai-crash-course',
      date: '2026-12-22',
      readTime: '7 min read',
      badge: 'AI Crash Course · Part 2 (MCP)',
      diagramId: 'mcp-architecture',
      title: 'How to Build a Production MCP Server From Scratch (TypeScript, Zod & Security Guardrails)',
      subtitle: 'Step-by-step blueprint for exposing your internal APIs, databases, or security feeds to Cursor, Claude Code, and VS Code using Model Context Protocol.',
      tags: ['AI Crash Course', 'MCP', 'TypeScript', 'Zod', 'Security'],
      repoUrl: 'https://github.com/yoursamitgupta',
      story: [
        '**Model Context Protocol (MCP)** is the USB-C port for AI applications. Instead of writing custom glue code for every IDE or agent framework, you build **one MCP server** that exposes typed `Tools` (actions), `Resources` (read-only data), and `Prompts` (reusable workflows).',
        'Building a toy MCP server takes 20 lines of TypeScript; building a **production-safe** MCP server requires strict input validation, read-only defaults, timeout caps, and schema pinning against tool-description prompt injection.'
      ],
      whatFailed: [
        'Passing raw LLM string arguments straight into `exec()` or SQL queries creates instant Remote Code Execution (RCE) and SQL injection via indirect prompt injection.',
        'Logging `console.log()` to `stdout` in a `stdio` MCP server corrupts the JSON-RPC stream—always log diagnostics to `stderr` (`console.error`).'
      ],
      howWeSolved: [
        '**1. Define Strict Zod Schemas:** Validate every parameter type, regex pattern, and max length before touching any database or API.',
        '**2. Read-Only First:** Separate read-only lookup tools (`check_cve`, `query_metrics`) from mutating tools; require explicit human confirmation for any write/delete action.',
        '**3. Transport Choice:** Use `stdio` for local developer IDE tools (zero open ports!) and Streamable HTTP + OAuth/Bearer tokens for shared team servers.',
        '**4. Test With MCP Inspector:** Verify tool discovery, invalid-input rejection, and structured JSON output before wiring into Cursor or VS Code.'
      ],
      decisionChecklist: [
        { need: 'Personal / local IDE tool (Cursor, Claude Code)', pick: 'stdio transport (zero network ports)' },
        { need: 'Shared team enterprise tool with RBAC', pick: 'Streamable HTTP + OAuth2 + Audit Logs' }
      ],
      takeaway: 'Treat every MCP tool call as untrusted external user input: validate with Zod, log only to stderr, keep tools read-only by default, and enforce strict timeouts.',
      terminal: `// Production-safe MCP Server (TypeScript + @modelcontextprotocol/sdk + Zod)
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({ name: "tech-intel-mcp", version: "1.0.0" });

server.tool(
  "lookup_cve",
  "Look up a CVE ID against public CISA KEV advisories (read-only)",
  { cveId: z.string().regex(/^CVE-\\d{4}-\\d{4,7}$/) },
  async ({ cveId }) => {
    const res = await fetch("https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json");
    const data = await res.json();
    const hit = (data.vulnerabilities || []).find((v: any) => v.cveID === cveId);
    return { content: [{ type: "text", text: JSON.stringify(hit ?? { status: "not_in_kev" }) }] };
  }
);

await server.connect(new StdioServerTransport());`,
      metricHeaders: ['MCP Primitive', 'Direction', 'Best Use Case', 'Security Rule'],
      metrics: [
        ['Tools', 'Model invokes', 'API queries, linters, CVE lookups', 'Strict Zod + allowlists'],
        ['Resources', 'Host/App reads', 'Schemas, docs, config snapshots', 'Strip secrets/PII first'],
        ['Prompts', 'User triggers', 'Standardized PR review templates', 'Version-control templates']
      ],
      quickstart: `# Scaffold and test your MCP server with official Inspector
npm init -y && npm i @modelcontextprotocol/sdk zod
npx @modelcontextprotocol/inspector node dist/index.js`,
      synergy: 'Pair your MCP server with a static JSON intelligence feed (like VigiIQ radar.json) to give your IDE instant, zero-latency security and tech awareness.'
    },
    {
      slug: 'build-ai-agent-architecture',
      series: 'ai-crash-course',
      date: '2026-12-22',
      readTime: '8 min read',
      badge: 'AI Crash Course · Part 3 (Agents)',
      diagramId: 'agent-loop',
      title: 'How to Build Reliable AI Agents: ReAct Loops, Memory, Policy Gates & Deterministic Verifiers',
      subtitle: 'Why naive while-true agent loops burn tokens and hallucinate—and how to engineer bounded, verifiable, production-grade AI agents.',
      tags: ['AI Crash Course', 'AI Agents', 'Tool Calling', 'Guardrails', 'Evals'],
      repoUrl: 'https://github.com/yoursamitgupta',
      story: [
        'An **AI Agent** is not magic—it is a **control loop** where an LLM observes state, selects a typed tool, executes it, inspects the result, and repeats until a **verifiable completion condition** is met.',
        'The difference between a fragile weekend demo and a production agent is **bounded execution**: hard step limits, explicit state transitions, human-in-the-loop (HITL) approval gates for destructive actions, and deterministic verification (tests, linters, schema validators).'
      ],
      whatFailed: [
        'Unbounded `while (!done)` loops get stuck retrying the same failing command 30 times, burning $10+ in tokens in minutes.',
        'Allowing an agent to self-grade its own output ("Did I fix the bug? Yes!") hides silent failures instead of running actual unit tests or typechecks.'
      ],
      howWeSolved: [
        '**1. Explicit State Machine + Step Budget:** Cap iterations (`maxSteps = 8`), token budgets, and per-tool timeouts. Abort cleanly with a structured partial report if the budget is hit.',
        '**2. Tiered Policy Gate:** Auto-approve read-only tools (`read_file`, `search`, `test`); require explicit user approval before mutating external state (`git push`, `send_email`, `drop_table`, payments).',
        '**3. 3-Layer Memory:** Short-term working context (pruned/summarized to stay under budget), structured task checklist, and persistent trace logs for replay & debugging.',
        '**4. Deterministic Verifier:** Never trust LLM confidence alone—verify every code or data change against `tsc`, `pytest`, `JSON Schema`, or SQL constraints.'
      ],
      decisionChecklist: [
        { need: 'Predictable multi-step workflow (ETL, triage)', pick: 'Deterministic Pipeline + LLM at 1–2 steps' },
        { need: 'Open-ended debugging or research', pick: 'Bounded ReAct Agent + Policy Gate + Test Verifier' }
      ],
      takeaway: 'Use a simple deterministic workflow whenever steps are known upfront; use an autonomous agent only when branching is unpredictable—and always bound it with step caps, policy gates, and real tests.',
      terminal: `// Minimal Bounded Agent Loop (TypeScript)
async function runBoundedAgent(goal: string, maxSteps = 8) {
  const trace: Array<{ step: number; tool: string; ok: boolean }> = [];
  for (let step = 1; step <= maxSteps; step++) {
    const action = await planNextStep(goal, trace);
    if (action.type === "FINISH") {
      const verified = await runDeterministicVerifier(action.output);
      if (verified.ok) return { status: "DONE", output: action.output, trace };
      trace.push({ step, tool: "verifier", ok: false });
      continue;
    }
    if (action.requiresApproval && !(await requestHumanApproval(action))) {
      return { status: "BLOCKED_BY_POLICY", trace };
    }
    const result = await executeSandboxedTool(action.tool, action.args);
    trace.push({ step, tool: action.tool, ok: result.ok });
  }
  return { status: "STEP_BUDGET_EXCEEDED", trace };
}`,
      metricHeaders: ['Agent Pattern', 'Reliability', 'Cost Predictability', 'When to Use'],
      metrics: [
        ['Single Prompt + Schema', 'Very High', 'Very High', 'Classification, extraction, summaries'],
        ['Router + Fixed Workflow', 'High', 'High', 'Support triage, doc pipelines, CI gates'],
        ['Bounded ReAct Agent', 'Medium–High', 'Medium', 'Coding, debugging, multi-source research'],
        ['Unbounded Multi-Agent', 'Low', 'Low', 'Avoid in production without strict caps']
      ],
      quickstart: `# Always start with a golden evaluation dataset before tuning your agent
# Track 3 metrics: Task Pass Rate (%), P95 Latency (s), Cost per Task ($)`,
      synergy: 'Combine MCP servers (for clean typed tools), MicroVMs (for safe execution), and deterministic unit tests (for verification) to ship agents teams actually trust.'
    },
    {
      slug: 'rag-vs-finetuning-vs-long-context',
      series: 'ai-crash-course',
      date: '2026-12-22',
      readTime: '6 min read',
      badge: 'AI Crash Course · Part 4',
      diagramId: 'rag-vs-ft',
      title: 'RAG vs. Fine-Tuning vs. Long-Context LLMs: Latency, Cost per 1M Tokens & Accuracy Trade-Offs',
      subtitle: 'Stop fine-tuning models to memorize changing facts—here is the engineering decision framework for choosing retrieval, LoRA fine-tuning, or cached long context.',
      tags: ['AI Crash Course', 'RAG', 'Fine-Tuning', 'Long Context', 'FinOps'],
      repoUrl: 'https://github.com/yoursamitgupta',
      story: [
        'Every team building with LLMs hits the same question: **"How do we teach the model about our company data?"** Choosing the wrong approach wastes weeks of GPU time or produces confident hallucinations.',
        'The golden rule is simple: **RAG teaches the model fresh facts; Fine-Tuning teaches the model new behavior, style, or format; Long-Context synthesizes a bounded set of documents holistically.**'
      ],
      whatFailed: [
        'Fine-tuning an LLM on internal wiki docs fails immediately because knowledge goes stale the next day, per-user access controls (ACLs) cannot be enforced inside weights, and fine-tuned models still hallucinate citations.',
        'Stuffing 500k tokens into every chat turn without prefix caching creates 15-second latency and runaway token bills.'
      ],
      howWeSolved: [
        '**RAG (Hybrid Search + Rerank):** Best for dynamic knowledge bases, customer support, compliance/policy lookup, and any task requiring **verifiable source quotes** and user-level permissions.',
        '**Fine-Tuning (LoRA / SFT / DPO):** Best for enforcing strict domain output formats, specialized classification, or **distilling** a slow frontier model into a fast, cheap 7B–14B specialist.',
        '**Long-Context + Prefix Caching:** Best when analyzing a single large artifact (a 200-page contract, an entire small codebase, or a full incident log) where chunking would break cross-references.'
      ],
      decisionChecklist: [
        { need: 'Data updates daily + must cite exact page/quote + ACLs', pick: 'Hybrid RAG + Reranker' },
        { need: 'Strict JSON format / domain style / lower inference cost', pick: 'LoRA Fine-Tuning (SFT)' },
        { need: 'Deep cross-referencing across 1–5 large documents', pick: 'Long-Context + Prompt Prefix Caching' }
      ],
      takeaway: 'In production, RAG + Prefix Caching handles 85% of enterprise knowledge problems; reserve Fine-Tuning for behavior/style adaptation and cost distillation.',
      terminal: `# Practical Hybrid Architecture (Best of All Worlds)
1. Static instructions + domain examples -> Prefix Cached (Long Context)
2. Fresh company docs + user ACLs      -> Hybrid RAG (BM25 + pgvector)
3. Strict structured JSON / routing    -> Small Fine-Tuned 7B Model`,
      metricHeaders: ['Strategy', 'Freshness', 'Citations & ACLs', 'Engineering Effort'],
      metrics: [
        ['Hybrid RAG', 'Real-time (seconds)', 'Native & auditable', 'Medium (chunk + rerank)'],
        ['Fine-Tuning (LoRA)', 'Static (until retrain)', 'None inside weights', 'High (dataset curation)'],
        ['Long-Context + Cache', 'Real-time per call', 'High (full doc in view)', 'Low (watch token budget)']
      ],
      quickstart: `# Benchmark your own docs before fine-tuning:
# Measure Retrieval Recall@5 first—80% of RAG failures are retrieval bugs, not LLM bugs.`,
      synergy: 'Always start with prompt engineering + Hybrid RAG + automated evals; only invest in fine-tuning once your evals prove a repeatable behavioral gap.'
    }
  ];

  window.BLOG_POSTS = [...VISUAL_POSTS, ...(window.BLOG_POSTS || [])];
})();
