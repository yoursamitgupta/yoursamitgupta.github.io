/* Unified Editorial Publication Runtime — Single ArticleLayout for ALL Posts
 * Global Parity: Scroll-Spy TOC, Reading Progress, <Figure> + Lightbox, Cmd+K Search, Light/Dark Theme
 */
(function () {
  const rawPosts = window.BLOG_POSTS || [];
  const media = window.BLOG_MEDIA;

  // Normalize every post to a single frontmatter contract
  const posts = rawPosts.map((p) => {
    const isEditorial = p.series === 'comparisons' || p.series === 'ai-crash-course';
    return {
      slug: p.slug,
      series: p.series || 'engineering',
      track: isEditorial ? 'Tech & AI Guide' : 'OSS Project Build',
      trackId: isEditorial ? 'editorial' : 'projects',
      date: p.date || '2026-12-22',
      readTime: p.readTime || '6 min read',
      badge: p.badge || p.series || 'Engineering',
      title: p.title || p.slug,
      subtitle: p.subtitle || '',
      tags: Array.isArray(p.tags) ? p.tags : [],
      diagramId: p.diagramId || null,
      coverImage: p.coverImage || null,
      repoUrl: p.repoUrl || null,
      demoUrl: p.demoUrl || null,
      story: Array.isArray(p.story) ? p.story : [],
      whatFailed: Array.isArray(p.whatFailed) ? p.whatFailed : [],
      howWeSolved: Array.isArray(p.howWeSolved) ? p.howWeSolved : [],
      decisionChecklist: Array.isArray(p.decisionChecklist) ? p.decisionChecklist : [],
      takeaway: p.takeaway || '',
      terminal: p.terminal || '',
      metricHeaders: Array.isArray(p.metricHeaders) ? p.metricHeaders : [],
      metrics: Array.isArray(p.metrics) ? p.metrics : [],
      quickstart: p.quickstart || '',
      synergy: p.synergy || ''
    };
  });

  const indexView = document.getElementById('indexView');
  const articleView = document.getElementById('articleView');
  const postGrid = document.getElementById('postGrid');
  const trackPills = document.getElementById('trackPills');
  const seriesPills = document.getElementById('seriesPills');
  const progressBar = document.getElementById('progressBar');
  const themeBtn = document.getElementById('themeBtn');
  const cmdkBtn = document.getElementById('cmdkBtn');
  const cmdkDialog = document.getElementById('cmdkDialog');
  const cmdkInput = document.getElementById('cmdkInput');
  const cmdkList = document.getElementById('cmdkList');
  const cmdkClose = document.getElementById('cmdkClose');
  const lightboxDialog = document.getElementById('lightboxDialog');
  const lightboxStage = document.getElementById('lightboxStage');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxZoomBtn = document.getElementById('lightboxZoomBtn');
  const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');

  let activeTrack = 'all';
  let activeSeries = 'all';
  let tocObserver = null;

  const urlParams = new URLSearchParams(location.search);
  const initialSeries = urlParams.get('series');
  if (initialSeries) {
    activeSeries = initialSeries;
    if (initialSeries === 'comparisons' || initialSeries === 'ai-crash-course') {
      activeTrack = 'editorial';
    } else if (['local-cloud', 'finops', 'privacy', 'edge'].includes(initialSeries)) {
      activeTrack = 'projects';
    }
  }

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[c]));
  }

  function renderInline(text) {
    return esc(text)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');
  }

  /* ==================== THEME PERSISTENCE (Light Default) ==================== */
  function getTheme() {
    return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  }

  function setTheme(next) {
    document.documentElement.dataset.theme = next;
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.setAttribute('content', next);
    try { localStorage.setItem('blog-theme', next); } catch {}
    if (themeBtn) {
      themeBtn.textContent = next === 'dark' ? '☀ Light' : '☾ Dark';
      themeBtn.setAttribute('aria-label', next === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }
  }

  setTheme(getTheme());
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      setTheme(getTheme() === 'dark' ? 'light' : 'dark');
    });
  }

  /* ==================== READING PROGRESS BAR ==================== */
  function updateProgress() {
    if (articleView.classList.contains('hidden')) {
      progressBar.style.width = '0%';
      return;
    }
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
    progressBar.style.width = pct.toFixed(1) + '%';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });

  /* ==================== LIGHTBOX DIALOG ==================== */
  function openLightbox(stageHtml, captionText) {
    lightboxStage.classList.remove('zoomed');
    lightboxZoomBtn.textContent = 'Zoom 1.45×';
    lightboxStage.innerHTML = stageHtml;
    lightboxCaption.textContent = captionText;
    if (typeof lightboxDialog.showModal === 'function') {
      lightboxDialog.showModal();
    }
  }

  lightboxZoomBtn.addEventListener('click', () => {
    const z = lightboxStage.classList.toggle('zoomed');
    lightboxZoomBtn.textContent = z ? 'Reset 1×' : 'Zoom 1.45×';
  });
  lightboxCloseBtn.addEventListener('click', () => lightboxDialog.close());
  lightboxDialog.addEventListener('click', (e) => {
    if (e.target === lightboxDialog) lightboxDialog.close();
  });

  /* ==================== CMD+K SEARCH DIALOG ==================== */
  function renderCmdkResults(q) {
    const query = (q || '').trim().toLowerCase();
    const hits = posts.filter((p) => {
      if (!query) return true;
      return (
        p.title.toLowerCase().includes(query) ||
        p.subtitle.toLowerCase().includes(query) ||
        p.track.toLowerCase().includes(query) ||
        p.tags.some((t) => t.toLowerCase().includes(query))
      );
    });

    cmdkList.innerHTML = hits.length
      ? hits.slice(0, 14).map((p) => `
          <button type="button" class="cmdk-item" data-slug="${esc(p.slug)}">
            <div>
              <div class="cmdk-item-title">${esc(p.title)}</div>
              <div class="cmdk-item-meta">${esc(p.track)} · ${esc(p.readTime)} · ${esc(p.tags.slice(0, 3).join(', '))}</div>
            </div>
            <span class="cmdk-item-meta">Open →</span>
          </button>
        `).join('')
      : `<div style="padding:24px;text-align:center;color:var(--text-muted);font-size:0.85rem;">No matching posts.</div>`;

    cmdkList.querySelectorAll('.cmdk-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        cmdkDialog.close();
        location.hash = btn.dataset.slug;
      });
    });
  }

  function openCmdk() {
    cmdkInput.value = '';
    renderCmdkResults('');
    if (typeof cmdkDialog.showModal === 'function') {
      cmdkDialog.showModal();
    }
    cmdkInput.focus();
  }

  cmdkBtn.addEventListener('click', openCmdk);
  cmdkClose.addEventListener('click', () => cmdkDialog.close());
  cmdkDialog.addEventListener('click', (e) => {
    if (e.target === cmdkDialog) cmdkDialog.close();
  });
  cmdkInput.addEventListener('input', () => renderCmdkResults(cmdkInput.value));

  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdkDialog.open) cmdkDialog.close();
      else openCmdk();
    }
  });

  /* ==================== INDEX RENDERER ==================== */
  const TRACKS = [
    { id: 'all', label: `All (${posts.length})` },
    { id: 'editorial', label: `Tech & AI Guides (${posts.filter((p) => p.trackId === 'editorial').length})` },
    { id: 'projects', label: `OSS Project Builds (${posts.filter((p) => p.trackId === 'projects').length})` }
  ];

  const SERIES = [
    { id: 'all', label: 'All Topics', track: 'all' },
    { id: 'comparisons', label: 'Stack Comparisons', track: 'editorial' },
    { id: 'ai-crash-course', label: 'AI & MCP Crash Course', track: 'editorial' },
    { id: 'local-cloud', label: 'Local AI Cloud', track: 'projects' },
    { id: 'finops', label: 'FinOps & Routing', track: 'projects' },
    { id: 'privacy', label: 'Privacy & Security', track: 'projects' },
    { id: 'edge', label: 'Rust Edge & Evals', track: 'projects' }
  ];

  function renderIndexFilters() {
    trackPills.innerHTML = TRACKS.map((t) =>
      `<button type="button" class="filter-pill ${t.id === activeTrack ? 'active' : ''}" data-track="${t.id}">${esc(t.label)}</button>`
    ).join('');

    const visibleSeries = SERIES.filter((s) => s.id === 'all' || activeTrack === 'all' || s.track === activeTrack);
    seriesPills.innerHTML = visibleSeries.map((s) =>
      `<button type="button" class="filter-pill ${s.id === activeSeries ? 'active' : ''}" data-series="${s.id}">${esc(s.label)}</button>`
    ).join('');

    trackPills.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTrack = btn.dataset.track;
        activeSeries = 'all';
        renderIndexFilters();
        renderIndexGrid();
      });
    });

    seriesPills.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeSeries = btn.dataset.series;
        renderIndexFilters();
        renderIndexGrid();
      });
    });
  }

  function renderIndexGrid() {
    const filtered = posts.filter((p) => {
      if (activeTrack !== 'all' && p.trackId !== activeTrack) return false;
      if (activeSeries !== 'all' && p.series !== activeSeries) return false;
      return true;
    });

    postGrid.innerHTML = filtered.map((p) => `
      <article class="post-card" data-slug="${esc(p.slug)}" tabindex="0" role="button">
        <div>
          <div class="post-card-top">
            <span class="track-chip">${esc(p.track)}</span>
            <span>${esc(p.date)} · ${esc(p.readTime)}</span>
          </div>
          <h2>${esc(p.title)}</h2>
          <p>${esc(p.subtitle)}</p>
        </div>
        <div class="post-card-foot">
          <span>${esc(p.tags.slice(0, 3).join(' · '))}</span>
          <span>Read →</span>
        </div>
      </article>
    `).join('');

    postGrid.querySelectorAll('.post-card').forEach((card) => {
      const open = () => { location.hash = card.dataset.slug; };
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
      });
    });
  }

  /* ==================== UNIFIED ARTICLE LAYOUT (ALL 24 POSTS) ==================== */
  function renderCodeBlock(label, code) {
    if (!code) return '';
    return `
      <div class="code-block">
        <div class="code-block-header">
          <span>${esc(label)}</span>
          <button type="button" class="copy-code-btn">Copy</button>
        </div>
        <pre><code>${esc(code)}</code></pre>
      </div>
    `;
  }

  function renderHeading(id, text) {
    return `<h2 id="${id}">${esc(text)}<button type="button" class="heading-anchor" data-anchor="${id}" aria-label="Copy link to ${esc(text)}">#</button></h2>`;
  }

  function renderArticle(slug) {
    const idx = posts.findIndex((p) => p.slug === slug);
    if (idx === -1) {
      showIndex();
      return;
    }

    const p = posts[idx];
    const prevPost = idx > 0 ? posts[idx - 1] : null;
    const nextPost = idx < posts.length - 1 ? posts[idx + 1] : null;
    const fig = media.getPrimaryFigure(p);

    // Deterministic Table of Contents sections (same contract for every post)
    const tocSections = [
      { id: 'overview', label: 'TL;DR & Verdict' },
      { id: 'architecture-diagram', label: 'Architecture Diagram' },
      { id: 'problem', label: 'Problem & Context' },
      { id: 'under-the-hood', label: 'Architecture & Trade-Offs' },
      { id: 'comparison-matrix', label: p.trackId === 'editorial' ? 'Comparison Matrix' : 'Benchmarks & Metrics' }
    ];
    if (p.decisionChecklist.length > 0) {
      tocSections.push({ id: 'decision-guide', label: 'When to Choose Which' });
    }
    if (p.whatFailed.length > 0) {
      tocSections.push({ id: 'failure-modes', label: 'Production Gotchas' });
    }
    if (p.terminal) {
      tocSections.push({ id: 'reference-code', label: 'Reference Code & Output' });
    }
    if (p.quickstart || p.synergy) {
      tocSections.push({ id: 'quickstart', label: 'Next Steps & Stack Fit' });
    }

    const tocHtml = tocSections
      .map((s) => `<li><a class="toc-link" href="#${s.id}" data-toc="${s.id}">${esc(s.label)}</a></li>`)
      .join('');

    const projectStripHtml = p.repoUrl || p.demoUrl
      ? `
        <div class="project-strip">
          <div class="project-strip-meta">
            <span class="status-dot"></span>
            <span>Open-Source Build · Apache-2.0 / MIT</span>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            ${p.repoUrl ? `<a href="${esc(p.repoUrl)}" target="_blank" rel="noopener noreferrer">GitHub Repository ↗</a>` : ''}
            ${p.demoUrl ? `<a href="${esc(p.demoUrl)}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>` : ''}
          </div>
        </div>
      `
      : '';

    const figureMediaHtml = p.coverImage
      ? `<img src="${esc(p.coverImage)}" alt="${esc(p.title)}" decoding="async" />`
      : fig.svg;

    const thead = p.metricHeaders.length
      ? `<tr>${p.metricHeaders.map((h) => `<th>${esc(h)}</th>`).join('')}</tr>`
      : '';
    const tbody = p.metrics.length
      ? p.metrics.map((row) => `<tr>${row.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')
      : '';

    articleView.innerHTML = `
      <div class="article-shell">
        <aside class="article-left-rail">
          <button type="button" class="back-link" id="backRailBtn">← All posts</button>
        </aside>

        <article class="article-prose">
          <div style="margin-bottom:16px;" class="mobile-back-wrap">
            <button type="button" class="back-link" id="backTopBtn">← All posts</button>
          </div>

          <header class="article-header">
            <span class="kicker">${esc(p.track)} · ${esc(p.badge)}</span>
            <h1>${esc(p.title)}</h1>
            <p class="article-subtitle">${esc(p.subtitle)}</p>
            <div class="article-meta">
              <span>Published ${esc(p.date)}</span>
              <span>·</span>
              <span>${esc(p.readTime)}</span>
              <span>·</span>
              <span>Amit Kumar Gupta</span>
            </div>
            <div class="stack-row">
              ${p.tags.map((t) => `<span class="stack-chip">${esc(t)}</span>`).join('')}
            </div>
            ${projectStripHtml}
          </header>

          <!-- Mobile On-This-Page Drawer -->
          <details class="mobile-toc">
            <summary>On this page (${tocSections.length} sections)</summary>
            <ul>
              ${tocSections.map((s) => `<li><a href="#${s.id}">${esc(s.label)}</a></li>`).join('')}
            </ul>
          </details>

          <!-- 1. TL;DR / Verdict Box -->
          <section id="overview" style="scroll-margin-top:84px;">
            <div class="tldr-box">
              <div class="tldr-label">TL;DR · Engineering Verdict</div>
              <p>${renderInline(p.takeaway)}</p>
            </div>
          </section>

          <!-- 2. Primary Figure + Lightbox -->
          <section id="architecture-diagram" style="scroll-margin-top:84px;">
            <figure class="pub-figure">
              <div class="pub-figure-stage" id="primaryFigureStage" role="button" tabindex="0" aria-label="Expand figure in lightbox">
                ${figureMediaHtml}
              </div>
              <figcaption class="pub-figure-caption">
                <span>${esc(fig.caption)}</span>
                <button type="button" class="figure-expand-btn" id="expandFigureBtn">Expand ⤢</button>
              </figcaption>
            </figure>
          </section>

          <!-- 3. Problem & Context -->
          ${renderHeading('problem', 'Problem & Context')}
          ${p.story.map((para) => `<p>${renderInline(para)}</p>`).join('')}

          <!-- 4. Architecture & Trade-Offs -->
          ${renderHeading('under-the-hood', 'Architecture & Trade-Offs')}
          ${p.howWeSolved.map((para) => `<p>${renderInline(para)}</p>`).join('')}

          <!-- 5. Comparison Matrix / Benchmarks -->
          ${tbody ? `
            ${renderHeading('comparison-matrix', p.trackId === 'editorial' ? 'Comparison Matrix' : 'Benchmarks & Metrics')}
            <div class="table-wrap">
              <table class="pub-table">
                <thead>${thead}</thead>
                <tbody>${tbody}</tbody>
              </table>
            </div>
          ` : ''}

          <!-- 6. Decision Guide (when present) -->
          ${p.decisionChecklist.length ? `
            ${renderHeading('decision-guide', 'When to Choose Which')}
            <div class="decision-grid">
              ${p.decisionChecklist.map((d) => `
                <div class="decision-card">
                  <div class="decision-need">${esc(d.need)}</div>
                  <div class="decision-pick">→ ${esc(d.pick)}</div>
                </div>
              `).join('')}
            </div>
          ` : ''}

          <!-- 7. Production Gotchas Callout -->
          ${p.whatFailed.length ? `
            ${renderHeading('failure-modes', 'Production Gotchas & Failure Modes')}
            <div class="callout-warn">
              <div class="callout-warn-label">Production Warning</div>
              ${p.whatFailed.map((para) => `<p>${renderInline(para)}</p>`).join('')}
            </div>
          ` : ''}

          <!-- 8. Reference Code / Benchmarks Output -->
          ${p.terminal ? `
            ${renderHeading('reference-code', 'Reference Code & Output')}
            ${renderCodeBlock(p.trackId === 'editorial' ? 'reference-pattern' : 'reproducible-output.sh', p.terminal)}
          ` : ''}

          <!-- 9. Quickstart & Stack Fit -->
          ${(p.quickstart || p.synergy) ? `
            ${renderHeading('quickstart', 'Next Steps & Stack Fit')}
            ${p.quickstart ? renderCodeBlock('quickstart.sh', p.quickstart) : ''}
            ${p.synergy ? `<p>${renderInline(p.synergy)}</p>` : ''}
          ` : ''}

          <footer class="article-footer">
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
              <button type="button" class="back-link" id="backBottomBtn">← Back to all posts</button>
              <button type="button" class="icon-btn" id="copyArticleUrlBtn">Copy Article Link</button>
            </div>
            <div class="prev-next-grid">
              ${prevPost ? `
                <button type="button" class="prev-next-card" data-nav-slug="${esc(prevPost.slug)}">
                  <span class="prev-next-dir">← Previous</span>
                  <span class="prev-next-title">${esc(prevPost.title)}</span>
                </button>
              ` : '<div></div>'}
              ${nextPost ? `
                <button type="button" class="prev-next-card" data-nav-slug="${esc(nextPost.slug)}">
                  <span class="prev-next-dir">Next →</span>
                  <span class="prev-next-title">${esc(nextPost.title)}</span>
                </button>
              ` : ''}
            </div>
          </footer>
        </article>

        <!-- Sticky Right-Hand Scroll-Spy TOC -->
        <aside class="toc-rail" aria-label="Table of contents">
          <p class="toc-title">On this page</p>
          <ul class="toc-list">${tocHtml}</ul>
        </aside>
      </div>
    `;

    // Wire Back buttons
    ['backRailBtn', 'backTopBtn', 'backBottomBtn'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('click', () => { location.hash = ''; });
    });

    // Wire Prev/Next navigation
    articleView.querySelectorAll('[data-nav-slug]').forEach((btn) => {
      btn.addEventListener('click', () => { location.hash = btn.dataset.navSlug; });
    });

    // Wire Figure Lightbox
    const stageEl = document.getElementById('primaryFigureStage');
    const expandBtn = document.getElementById('expandFigureBtn');
    const triggerLightbox = () => openLightbox(figureMediaHtml, fig.caption);
    if (stageEl) {
      stageEl.addEventListener('click', triggerLightbox);
      stageEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); triggerLightbox(); }
      });
    }
    if (expandBtn) expandBtn.addEventListener('click', triggerLightbox);

    // Wire 1-click Code Copy buttons
    articleView.querySelectorAll('.copy-code-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const codeText = btn.closest('.code-block')?.querySelector('code')?.textContent || '';
        try {
          await navigator.clipboard.writeText(codeText);
          btn.textContent = 'Copied ✓';
          setTimeout(() => { btn.textContent = 'Copy'; }, 1600);
        } catch {}
      });
    });

    // Wire Heading Anchor copy buttons
    articleView.querySelectorAll('.heading-anchor').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const targetUrl = `${location.origin}${location.pathname}#${p.slug}`;
        try {
          await navigator.clipboard.writeText(targetUrl);
          btn.textContent = '✓';
          setTimeout(() => { btn.textContent = '#'; }, 1200);
        } catch {}
      });
    });

    // Wire Copy Article Link
    const copyUrlBtn = document.getElementById('copyArticleUrlBtn');
    if (copyUrlBtn) {
      copyUrlBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(location.href);
          copyUrlBtn.textContent = 'Link Copied ✓';
          setTimeout(() => { copyUrlBtn.textContent = 'Copy Article Link'; }, 1600);
        } catch {}
      });
    }

    // Smooth scroll TOC links without clobbering #slug hash route
    articleView.querySelectorAll('.toc-link, .mobile-toc a').forEach((link) => {
      link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('href')?.replace(/^#/, '');
        const targetEl = targetId ? document.getElementById(targetId) : null;
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    // Scroll-Spy IntersectionObserver for Right-Hand TOC
    if (tocObserver) tocObserver.disconnect();
    const tocLinks = Array.from(articleView.querySelectorAll('.toc-link'));
    const observedEls = tocSections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean);

    if ('IntersectionObserver' in window && observedEls.length > 0) {
      tocObserver = new IntersectionObserver(
        (entries) => {
          const visible = entries.filter((en) => en.isIntersecting);
          if (visible.length > 0) {
            const activeId = visible[0].target.id;
            tocLinks.forEach((l) => {
              l.classList.toggle('active', l.dataset.toc === activeId);
            });
          }
        },
        { rootMargin: '-84px 0px -65% 0px', threshold: 0.1 }
      );
      observedEls.forEach((el) => tocObserver.observe(el));
      if (tocLinks[0]) tocLinks[0].classList.add('active');
    }

    indexView.classList.add('hidden');
    articleView.classList.remove('hidden');
    document.title = `${p.title} — Amit Kumar Gupta`;
    window.scrollTo({ top: 0, behavior: 'auto' });
    updateProgress();
  }

  function showIndex() {
    if (tocObserver) tocObserver.disconnect();
    articleView.classList.add('hidden');
    indexView.classList.remove('hidden');
    document.title = 'Engineering Publication — Amit Kumar Gupta';
    progressBar.style.width = '0%';
  }

  function syncRoute() {
    const slug = location.hash.replace(/^#/, '');
    if (slug && posts.some((p) => p.slug === slug)) {
      renderArticle(slug);
    } else {
      showIndex();
    }
  }

  renderIndexFilters();
  renderIndexGrid();
  syncRoute();
  window.addEventListener('hashchange', syncRoute);
})();
