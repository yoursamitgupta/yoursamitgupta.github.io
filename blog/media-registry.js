/* Theme-Aware Architecture Diagram & Media Manifest Engine
 * Guarantees 100% Visual Parity across ALL 24 posts in both Light & Dark mode.
 * Uses CSS variables (--svg-bg, --svg-card, --svg-border, --svg-text, --svg-muted, --svg-accent).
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

  // Theme-aware overrides for bespoke diagrams (works identically in Light & Dark mode)
  const THEMED_DIAGRAMS = {
    'db-comparison': {
      caption: 'Figure 1. Storage engine, partitioning model, and query path comparison across MongoDB, DynamoDB, and PostgreSQL (JSONB).',
      svg: `
        <svg viewBox="0 0 820 265" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MongoDB vs DynamoDB vs PostgreSQL JSONB Architecture">
          <rect width="820" height="265" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.2"/>
          <text x="24" y="30" fill="var(--svg-muted)" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600">STORAGE ENGINE &amp; QUERY PATH COMPARISON</text>

          <rect x="24" y="48" width="244" height="192" rx="10" fill="var(--svg-card)" stroke="var(--svg-accent)" stroke-width="1.2"/>
          <text x="40" y="74" fill="var(--svg-accent)" font-family="Inter, sans-serif" font-size="14" font-weight="700">MongoDB (Document)</text>
          <rect x="40" y="88" width="212" height="34" rx="6" fill="var(--svg-card-alt)" stroke="var(--svg-border)"/>
          <text x="52" y="109" fill="var(--svg-text)" font-family="JetBrains Mono, monospace" font-size="11">BSON Docs (up to 16 MB)</text>
          <rect x="40" y="132" width="212" height="34" rx="6" fill="var(--svg-card-alt)" stroke="var(--svg-border)"/>
          <text x="52" y="153" fill="var(--svg-muted)" font-family="JetBrains Mono, monospace" font-size="11">WiredTiger + B-Tree Indexes</text>
          <rect x="40" y="176" width="212" height="48" rx="6" fill="var(--svg-accent-bg)" stroke="var(--svg-accent)" stroke-opacity="0.4"/>
          <text x="52" y="196" fill="var(--svg-text)" font-family="Inter, sans-serif" font-size="11" font-weight="600">Best for: Ad-hoc queries,</text>
          <text x="52" y="212" fill="var(--svg-muted)" font-family="Inter, sans-serif" font-size="11">nested catalogs &amp; multi-cloud</text>

          <rect x="288" y="48" width="244" height="192" rx="10" fill="var(--svg-card)" stroke="var(--svg-warn)" stroke-width="1.2"/>
          <text x="304" y="74" fill="var(--svg-warn)" font-family="Inter, sans-serif" font-size="14" font-weight="700">DynamoDB (Key-Value)</text>
          <rect x="304" y="88" width="212" height="34" rx="6" fill="var(--svg-card-alt)" stroke="var(--svg-border)"/>
          <text x="316" y="109" fill="var(--svg-text)" font-family="JetBrains Mono, monospace" font-size="11">PK + SK Hash (max 400 KB)</text>
          <rect x="304" y="132" width="212" height="34" rx="6" fill="var(--svg-card-alt)" stroke="var(--svg-border)"/>
          <text x="316" y="153" fill="var(--svg-muted)" font-family="JetBrains Mono, monospace" font-size="11">Auto-Sharded SSD + GSIs</text>
          <rect x="304" y="176" width="212" height="48" rx="6" fill="var(--svg-warn-bg)" stroke="var(--svg-warn)" stroke-opacity="0.4"/>
          <text x="316" y="196" fill="var(--svg-text)" font-family="Inter, sans-serif" font-size="11" font-weight="600">Best for: Serverless AWS,</text>
          <text x="316" y="212" fill="var(--svg-muted)" font-family="Inter, sans-serif" font-size="11">single-digit ms at huge scale</text>

          <rect x="552" y="48" width="244" height="192" rx="10" fill="var(--svg-card)" stroke="var(--svg-info)" stroke-width="1.2"/>
          <text x="568" y="74" fill="var(--svg-info)" font-family="Inter, sans-serif" font-size="14" font-weight="700">PostgreSQL + JSONB</text>
          <rect x="568" y="88" width="212" height="34" rx="6" fill="var(--svg-card-alt)" stroke="var(--svg-border)"/>
          <text x="580" y="109" fill="var(--svg-text)" font-family="JetBrains Mono, monospace" font-size="11">ACID Tables + Binary JSONB</text>
          <rect x="568" y="132" width="212" height="34" rx="6" fill="var(--svg-card-alt)" stroke="var(--svg-border)"/>
          <text x="580" y="153" fill="var(--svg-muted)" font-family="JetBrains Mono, monospace" font-size="11">MVCC + GIN + pgvector</text>
          <rect x="568" y="176" width="212" height="48" rx="6" fill="var(--svg-info-bg)" stroke="var(--svg-info)" stroke-opacity="0.4"/>
          <text x="580" y="196" fill="var(--svg-text)" font-family="Inter, sans-serif" font-size="11" font-weight="600">Best for: Joins + JSON +</text>
          <text x="580" y="212" fill="var(--svg-muted)" font-family="Inter, sans-serif" font-size="11">AI vectors in one database</text>
        </svg>
      `
    },
    'queue-comparison': {
      caption: 'Figure 1. Delivery semantics, replayability, and broker architecture across Kafka, RabbitMQ, and Redis Streams.',
      svg: `
        <svg viewBox="0 0 820 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kafka vs RabbitMQ vs Redis Streams">
          <rect width="820" height="250" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.2"/>
          <text x="24" y="30" fill="var(--svg-muted)" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600">MESSAGING &amp; STREAMING DELIVERY TOPOLOGY</text>
          <rect x="24" y="48" width="244" height="178" rx="10" fill="var(--svg-card)" stroke="var(--svg-info)"/>
          <text x="40" y="74" fill="var(--svg-info)" font-family="Inter, sans-serif" font-size="14" font-weight="700">Apache Kafka</text>
          <text x="40" y="98" fill="var(--svg-text)" font-family="JetBrains Mono, monospace" font-size="11">Append-Only Partition Log</text>
          <text x="40" y="124" fill="var(--svg-muted)" font-family="Inter, sans-serif" font-size="11">• Pull-based consumer offsets</text>
          <text x="40" y="144" fill="var(--svg-muted)" font-family="Inter, sans-serif" font-size="11">• Replay history days later</text>
          <text x="40" y="164" fill="var(--svg-muted)" font-family="Inter, sans-serif" font-size="11">• 1M+ msg/sec throughput</text>
          <text x="40" y="202" fill="var(--svg-info)" font-family="JetBrains Mono, monospace" font-size="11">Use: Event sourcing &amp; ETL</text>

          <rect x="288" y="48" width="244" height="178" rx="10" fill="var(--svg-card)" stroke="var(--svg-warn)"/>
          <text x="304" y="74" fill="var(--svg-warn)" font-family="Inter, sans-serif" font-size="14" font-weight="700">RabbitMQ</text>
          <text x="304" y="98" fill="var(--svg-text)" font-family="JetBrains Mono, monospace" font-size="11">Smart Broker + Exchanges</text>
          <text x="304" y="124" fill="var(--svg-muted)" font-family="Inter, sans-serif" font-size="11">• Push-based AMQP routing</text>
          <text x="304" y="144" fill="var(--svg-muted)" font-family="Inter, sans-serif" font-size="11">• Per-message ACK &amp; DLQ</text>
          <text x="304" y="164" fill="var(--svg-muted)" font-family="Inter, sans-serif" font-size="11">• Topic &amp; header rules</text>
          <text x="304" y="202" fill="var(--svg-warn)" font-family="JetBrains Mono, monospace" font-size="11">Use: Background job queues</text>

          <rect x="552" y="48" width="244" height="178" rx="10" fill="var(--svg-card)" stroke="var(--svg-accent)"/>
          <text x="568" y="74" fill="var(--svg-accent)" font-family="Inter, sans-serif" font-size="14" font-weight="700">Redis Streams</text>
          <text x="568" y="98" fill="var(--svg-text)" font-family="JetBrains Mono, monospace" font-size="11">In-Memory Radix Stream</text>
          <text x="568" y="124" fill="var(--svg-muted)" font-family="Inter, sans-serif" font-size="11">• Sub-millisecond latency</text>
          <text x="568" y="144" fill="var(--svg-muted)" font-family="Inter, sans-serif" font-size="11">• Lightweight consumer groups</text>
          <text x="568" y="164" fill="var(--svg-muted)" font-family="Inter, sans-serif" font-size="11">• Bounded by RAM cap</text>
          <text x="568" y="202" fill="var(--svg-accent)" font-family="JetBrains Mono, monospace" font-size="11">Use: Real-time AI/chat feeds</text>
        </svg>
      `
    },
    'container-vs-microvm': {
      caption: 'Figure 1. Kernel isolation boundary comparing shared-kernel OCI containers against hardware-virtualized MicroVMs.',
      svg: `
        <svg viewBox="0 0 820 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Docker Containers vs MicroVMs">
          <rect width="820" height="250" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.2"/>
          <text x="24" y="30" fill="var(--svg-muted)" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600">ISOLATION BOUNDARY: SHARED KERNEL VS HARDWARE VIRTUALIZATION</text>
          <rect x="24" y="48" width="372" height="180" rx="10" fill="var(--svg-card)" stroke="var(--svg-warn)"/>
          <text x="42" y="74" fill="var(--svg-warn)" font-family="Inter, sans-serif" font-size="14" font-weight="700">Docker / OCI Container (Shared Kernel)</text>
          <rect x="42" y="88" width="160" height="42" rx="6" fill="var(--svg-card-alt)" stroke="var(--svg-border)"/>
          <text x="64" y="113" fill="var(--svg-text)" font-family="JetBrains Mono, monospace" font-size="11">App A (cgroups)</text>
          <rect x="216" y="88" width="160" height="42" rx="6" fill="var(--svg-card-alt)" stroke="var(--svg-border)"/>
          <text x="234" y="113" fill="var(--svg-text)" font-family="JetBrains Mono, monospace" font-size="11">App B (namespaces)</text>
          <rect x="42" y="142" width="334" height="34" rx="6" fill="var(--svg-warn-bg)" stroke="var(--svg-warn)"/>
          <text x="86" y="163" fill="var(--svg-text)" font-family="JetBrains Mono, monospace" font-size="11">SHARED LINUX HOST KERNEL (300+ syscalls)</text>
          <text x="42" y="206" fill="var(--svg-muted)" font-family="Inter, sans-serif" font-size="11">Fast (~50ms) — weak boundary for untrusted AI code</text>

          <rect x="424" y="48" width="372" height="180" rx="10" fill="var(--svg-card)" stroke="var(--svg-accent)"/>
          <text x="442" y="74" fill="var(--svg-accent)" font-family="Inter, sans-serif" font-size="14" font-weight="700">MicroVM (Firecracker / libkrun)</text>
          <rect x="442" y="88" width="160" height="42" rx="6" fill="var(--svg-accent-bg)" stroke="var(--svg-accent)"/>
          <text x="456" y="107" fill="var(--svg-text)" font-family="JetBrains Mono, monospace" font-size="10">Agent A + Guest Kernel</text>
          <rect x="616" y="88" width="160" height="42" rx="6" fill="var(--svg-accent-bg)" stroke="var(--svg-accent)"/>
          <text x="630" y="107" fill="var(--svg-text)" font-family="JetBrains Mono, monospace" font-size="10">Agent B + Guest Kernel</text>
          <rect x="442" y="142" width="334" height="34" rx="6" fill="var(--svg-card-alt)" stroke="var(--svg-accent)"/>
          <text x="488" y="163" fill="var(--svg-accent)" font-family="JetBrains Mono, monospace" font-size="11">KVM / Hypervisor Hardware Boundary</text>
          <text x="442" y="206" fill="var(--svg-muted)" font-family="Inter, sans-serif" font-size="11">~125ms boot — dedicated kernel per untrusted task</text>
        </svg>
      `
    }
  };

  /**
   * Generates a crisp, theme-aware 3-stage architecture & benchmark SVG diagram
   * for any post that does not have a hand-crafted diagram in THEMED_DIAGRAMS.
   */
  function buildAutoArchitectureSvg(post) {
    const title = truncate(post.title, 62);
    const badge = truncate(post.badge || post.series || 'System Architecture', 38);
    const tags = (post.tags || []).slice(0, 3).join(' · ') || 'Systems';
    const topMetric = Array.isArray(post.metrics) && post.metrics[0]
      ? `${truncate(post.metrics[0][0], 24)}: ${truncate(post.metrics[0][1], 18)}`
      : 'Deterministic Verification';
    const secondMetric = Array.isArray(post.metrics) && post.metrics[1]
      ? `${truncate(post.metrics[1][0], 24)}: ${truncate(post.metrics[1][1], 18)}`
      : 'Local-First · Zero Egress';

    return `
      <svg viewBox="0 0 820 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Architecture diagram for ${escSvg(post.title)}">
        <rect width="820" height="240" rx="12" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.2"/>
        <text x="24" y="30" fill="var(--svg-muted)" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600">${escSvg(badge.toUpperCase())}</text>
        <text x="796" y="30" text-anchor="end" fill="var(--svg-accent)" font-family="JetBrains Mono, monospace" font-size="10">${escSvg(tags)}</text>

        <rect x="24" y="52" width="224" height="122" rx="10" fill="var(--svg-card)" stroke="var(--svg-border)"/>
        <text x="40" y="78" fill="var(--svg-warn)" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">01 · PRODUCTION BOTTLENECK</text>
        <text x="40" y="104" fill="var(--svg-text)" font-family="Inter, sans-serif" font-size="12" font-weight="600">Unbounded Latency, Cost,</text>
        <text x="40" y="122" fill="var(--svg-text)" font-family="Inter, sans-serif" font-size="12" font-weight="600">or Trust Boundary Risk</text>
        <text x="40" y="152" fill="var(--svg-muted)" font-family="JetBrains Mono, monospace" font-size="10">Measured baseline</text>

        <text x="262" y="118" fill="var(--svg-muted)" font-family="JetBrains Mono, monospace" font-size="16">→</text>

        <rect x="290" y="52" width="240" height="122" rx="10" fill="var(--svg-card)" stroke="var(--svg-accent)" stroke-width="1.4"/>
        <text x="306" y="78" fill="var(--svg-accent)" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">02 · CORE ARCHITECTURE</text>
        <text x="306" y="104" fill="var(--svg-text)" font-family="Inter, sans-serif" font-size="12" font-weight="700">${escSvg(truncate(post.slug.toUpperCase(), 26))}</text>
        <text x="306" y="126" fill="var(--svg-muted)" font-family="Inter, sans-serif" font-size="11">Deterministic pipeline,</text>
        <text x="306" y="143" fill="var(--svg-muted)" font-family="Inter, sans-serif" font-size="11">strict isolation &amp; verification</text>

        <text x="544" y="118" fill="var(--svg-muted)" font-family="JetBrains Mono, monospace" font-size="16">→</text>

        <rect x="572" y="52" width="224" height="122" rx="10" fill="var(--svg-accent-bg)" stroke="var(--svg-accent)"/>
        <text x="588" y="78" fill="var(--svg-accent)" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">03 · MEASURED OUTCOME</text>
        <text x="588" y="106" fill="var(--svg-text)" font-family="JetBrains Mono, monospace" font-size="10.5">${escSvg(topMetric)}</text>
        <text x="588" y="130" fill="var(--svg-text)" font-family="JetBrains Mono, monospace" font-size="10.5">${escSvg(secondMetric)}</text>
        <text x="588" y="156" fill="var(--svg-muted)" font-family="Inter, sans-serif" font-size="10.5">Reproducible locally</text>

        <text x="24" y="212" fill="var(--svg-muted)" font-family="Inter, sans-serif" font-size="11">${escSvg(title)}</text>
      </svg>
    `;
  }

  window.BLOG_MEDIA = {
    getPrimaryFigure(post) {
      if (post.diagramId && THEMED_DIAGRAMS[post.diagramId]) {
        return THEMED_DIAGRAMS[post.diagramId];
      }
      if (post.diagramId && window.BLOG_DIAGRAMS && window.BLOG_DIAGRAMS[post.diagramId]) {
        return {
          caption: `Figure 1. Architecture diagram for ${post.title}.`,
          svg: window.BLOG_DIAGRAMS[post.diagramId]
        };
      }
      return {
        caption: `Figure 1. System architecture & measured outcome overview for ${post.title}.`,
        svg: buildAutoArchitectureSvg(post)
      };
    }
  };
})();
