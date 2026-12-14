(function () {
  'use strict';
  const projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
  const engineeringProjects = projects.filter(project => project.kind !== 'learning');
  const learningProjects = projects.filter(project => project.kind === 'learning');
  const featuredLearning = learningProjects.filter(project => project.featured);
  const archivedLearning = learningProjects.filter(project => !project.featured);
  const grid = document.getElementById('projects-grid');
  const learningGrid = document.getElementById('learning-archive-grid');
  const featuredLearningGrid = document.getElementById('learning-featured-project');
  const searchInput = document.getElementById('project-search');
  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  const noResults = document.getElementById('no-results');
  let activeFilter = 'all';

  const safe = (value) => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  function renderCard(project, learning) {
    const statusClass = project.status === 'planned' ? 'status-planned' : project.status === 'completed' ? 'status-completed' : 'status-template';
    const cats = (project.categories || [project.category]).join(' ');
    const photos = project.media?.photos || [];
    const videos = project.media?.videos || [];
    const cover = photos[0]?.src || project.image;
    const alt = photos[0]?.alt || project.imageAlt || project.title;
    const projectLink = 'project.html?id=' + encodeURIComponent(project.id);
    return `
      <article class="project-card ${learning ? 'learning-card' : ''}" data-categories="${safe(cats)}" data-search="${safe([project.title, project.summary, project.categoryLabel, ...(project.tags || [])].join(' ').toLowerCase())}">
        <a class="project-image-link" href="${projectLink}" aria-label="Read ${safe(project.title)}">
          <img class="project-image" src="${safe(cover)}" alt="${safe(alt)}" loading="lazy" decoding="async">
          <span class="project-top-label">${safe(learning ? 'Learning / ' + project.learningNumber : project.categoryLabel)}</span>
          <span class="project-open" aria-hidden="true">↗</span>
        </a>
        <div class="project-card-body">
          <div class="project-meta"><span class="project-category">${safe(project.categoryLabel)}</span><span class="status-label ${statusClass}">${safe(project.statusLabel)}</span></div>
          <h3><a href="${projectLink}">${safe(project.shortTitle || project.title)}</a></h3>
          <p>${safe(project.summary)}</p>
          ${learning ? `<div class="learning-media-caption">${photos.length} original photos · ${videos.length} muted videos · manual playback</div>` : ''}
          <div class="project-card-bottom"><div class="tag-row">${(project.tags || []).slice(0, 3).map(tag => `<span>${safe(tag)}</span>`).join('')}</div><a class="card-link" href="${projectLink}">${learning ? 'Read learning log' : 'View case study'} <span>→</span></a></div>
        </div>
      </article>`;
  }
  function renderCards() {
    if (grid) grid.innerHTML = engineeringProjects.map(p => renderCard(p, false)).join('');
    if (learningGrid) learningGrid.innerHTML = archivedLearning.map(p => renderCard(p, true)).join('');
    if (featuredLearningGrid) featuredLearningGrid.innerHTML = featuredLearning.map(p => renderCard(p, true)).join('');
    const engCount = document.getElementById('count-all');
    const learningCount = document.getElementById('count-learning');
    if (engCount) engCount.textContent = String(engineeringProjects.length).padStart(2,'0');
    // Course count is eight actual lesson topics, not the number of experiment cards.
    if (learningCount) learningCount.textContent = '08';
    const empty = document.getElementById('engineering-empty');
    const toolbar = document.getElementById('engineering-toolbar');
    if (empty) empty.hidden = engineeringProjects.length > 0;
    if (toolbar) toolbar.hidden = engineeringProjects.length === 0;
    applyFilter();
  }
  function applyFilter() {
    if (!grid) return;
    const query = (searchInput?.value || '').trim().toLowerCase();
    let visible = 0;
    for (const card of grid.querySelectorAll('.project-card')) {
      const isMatch = (activeFilter === 'all' || (card.dataset.categories || '').split(' ').includes(activeFilter)) && (!query || (card.dataset.search || '').includes(query));
      card.hidden = !isMatch;
      if (isMatch) visible++;
    }
    if (noResults) noResults.hidden = visible !== 0 || engineeringProjects.length === 0;
  }
  renderCards();
  for (const btn of filterButtons) {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter || 'all';
      filterButtons.forEach(item => {
        const chosen = item === btn;
        item.classList.toggle('active', chosen);
        item.setAttribute('aria-pressed', String(chosen));
      });
      applyFilter();
    });
  }
  if (searchInput) searchInput.addEventListener('input', applyFilter);

  const tabs = [...document.querySelectorAll('[data-track]')];
  const panels = {learning:document.getElementById('panel-learning'),engineering:document.getElementById('panel-engineering')};
  function selectTrack(track, moveFocus = false) {
    if (!panels[track]) return;
    tabs.forEach(tab => {
      const active = tab.dataset.track === track;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      if (active && moveFocus) tab.focus();
    });
    Object.entries(panels).forEach(([key, panel]) => { if (panel) panel.hidden = key !== track; });
  }
  tabs.forEach((tab,index) => {
    tab.addEventListener('click', () => selectTrack(tab.dataset.track));
    tab.addEventListener('keydown', e => {
      let next = null;
      if (e.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (e.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
      if (e.key === 'Home') next = 0;
      if (e.key === 'End') next = tabs.length - 1;
      if (next !== null) { e.preventDefault(); selectTrack(tabs[next].dataset.track,true); }
    });
  });
  const targetTrack = new URLSearchParams(window.location.search).get('tab');
  selectTrack(targetTrack === 'engineering' ? 'engineering' : 'learning');
  const toLearning = document.getElementById('return-to-learning');
  if (toLearning) toLearning.addEventListener('click', e => { e.preventDefault(); selectTrack('learning', true); });

  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.primary-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation');
    }));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open navigation');
      }
    });
  }

  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px', threshold: 0 });
    sections.forEach(section => observer.observe(section));
  }

  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  const copyButton = document.getElementById('copy-email');
  const copyStatus = document.getElementById('copy-status');
  if (copyButton && copyStatus) {
    copyButton.addEventListener('click', async () => {
      const email = copyButton.dataset.email || '';
      try {
        if (!navigator.clipboard || !window.isSecureContext) throw new Error('Clipboard unavailable');
        await navigator.clipboard.writeText(email);
        copyStatus.textContent = 'Email address copied to clipboard.';
      } catch (_) {
        copyStatus.textContent = `Email address: ${email} — select and copy it manually.`;
      }
    });
  }

  // ── Back-to-top fix ─────────────────────────────────────────────────────
  // position:sticky headers don't anchor-scroll reliably in all browsers;
  // intercept every #top link and use window.scrollTo instead.
  document.querySelectorAll('a[href="#top"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

})();
