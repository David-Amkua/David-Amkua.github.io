(function () {
  'use strict';

  const root = document.getElementById('project-detail-root');
  const projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
  if (!root) return;

  const id = new URLSearchParams(window.location.search).get('id');
  const project = projects.find(item => item.id === id);
  const safe = (value) => String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));
  const paragraphs = items => (items || []).map(text => `<p>${safe(text)}</p>`).join('');
  const bullets = items => items?.length ? `<ul>${items.map(text => `<li>${safe(text)}</li>`).join('')}</ul>` : '';

  if (!project) {
    document.title = 'Project not found — Amkua David M';
    root.innerHTML = '<p class="breadcrumbs"><a href="index.html#home">Home</a> / <a href="projects.html">Projects</a></p><div class="case-section"><p class="section-kicker">PROJECT NOT FOUND</p><h1>This page does not match a project.</h1><p>Use the project gallery to choose one of the available case studies.</p><a class="button button-primary" href="projects.html">Back to projects <span>→</span></a></div>';
    return;
  }

  const isLearning = project.kind === 'learning';
  const isPlanned = project.status === 'planned';
  const backUrl = isLearning ? 'projects.html?tab=learning#projects-page' : 'projects.html?tab=engineering#projects-page';
  const backLabel = isLearning ? 'Learning Lab' : 'Projects';
  const backLink = document.querySelector('.detail-nav-back');
  if (backLink) {
    backLink.href = backUrl;
    backLink.innerHTML = `<span>←</span> Back to ${backLabel}`;
  }
  document.title = `${project.title} — Amkua David M`;

  const stageMessage = isLearning
    ? 'Completed Arduino learning exercise with original photographs and demonstrations. The included example sketch and reference schematic reconstruct the learning setup; numerical measurements are only presented when actually recorded.'
    : isPlanned
      ? 'This is a planned project outline, not a completed build. Keep the planned label until you have carried out the work and can show real evidence.'
      : 'This is a starter case-study template. Replace the guidance with your actual assignment, calculations, screenshots and verified findings before sharing it as completed work.';

  const sections = (project.sections || []).map(section => `
    <section class="case-section" id="section-${safe(section.number)}">
      <span class="case-number">${safe(section.number)} / ${isLearning ? 'LEARNING LOG' : 'CASE STUDY'}</span>
      <h2>${safe(section.title)}</h2>
      ${paragraphs(section.paragraphs)}
      ${bullets(section.bullets)}
      ${section.callout ? `<div class="case-callout"><p>${safe(section.callout)}</p></div>` : ''}
      ${section.evidence ? `<div class="evidence-placeholder"><strong>Evidence to add</strong><p>${safe(section.evidence)}</p></div>` : ''}
    </section>`).join('');

  const media = project.media || { photos: [], video: '', poster: '' };
  const photos = Array.isArray(media.photos) ? media.photos.filter(p => p && p.src) : [];
  const galleryMarkup = photos.length
    ? `<div class="evidence-photo-grid">${photos.map(photo => `<figure class="evidence-photo"><a href="${safe(photo.src)}" target="_blank" rel="noopener" title="Open full photograph"><img loading="lazy" src="${safe(photo.src)}" alt="${safe(photo.alt || 'Photograph of the project')}"></a><figcaption>${safe(photo.caption || 'Build photograph')}</figcaption></figure>`).join('')}</div>`
    : `<div class="media-empty media-photo-empty"><div class="media-empty-symbol" aria-hidden="true">▧</div><strong>Build photos coming soon</strong><p>Original wiring, components and testing photographs will appear here.</p><span>PHOTOGRAPHIC EVIDENCE / RESERVED</span></div>`;
  const videos = Array.isArray(media.videos) ? media.videos.filter(v => v && v.src) : (media.video ? [{src: media.video, label: 'Demonstration'}] : []);
  const videoMarkup = videos.length
    ? `<div class="learning-video-gallery ${project.id === 'arduino-integrated-input-system' ? 'portrait-video-gallery' : ''}">${videos.map((item, index) => `<figure class="learning-video-item"><video class="learning-video" controls muted playsinline preload="none" ${media.poster ? `poster="${safe(item.poster || media.poster)}"` : ''} aria-label="${safe(project.shortTitle || project.title)} ${safe(item.label || 'demonstration')} video"><source src="${safe(item.src)}" type="video/mp4">Your browser does not support video playback.</video><figcaption>${safe(item.label || `Demonstration ${index + 1}`)} · Original project footage</figcaption></figure>`).join('')}</div>`
    : `<div class="media-empty media-video-empty"><div class="media-play-icon" aria-hidden="true">▶</div><strong>Demonstration video coming soon</strong><p>Once footage is added, visitors can press play themselves. Videos will start muted and never autoplay.</p><span>VIDEO EVIDENCE / RESERVED</span></div>`;
  const mediaSection = isLearning ? `
    <section class="learning-evidence" id="media">
      <div class="learning-evidence-heading"><span class="case-number">07 / PHOTOS & VIDEO</span><h2>Build evidence.</h2><p>Original photographs and demonstration footage of my breadboard experiments. The images originate from my real breadboard experiments and are adjusted only for visual clarity.</p></div>
      <div class="learning-media-layout">
        <div class="learning-media-column"><h3><span>01</span> Photo journal</h3>${galleryMarkup}</div>
        <div class="learning-media-column"><h3><span>02</span> Video demonstration</h3>${videoMarkup}<p class="media-play-note">User-initiated playback · Muted by default · No autoplay</p></div>
      </div>
    </section>` : '';


  const technical = project.technical || null;
  const technicalSection = (isLearning && technical) ? `
    <section class="case-section learning-technical" id="technical-evidence">
      <span class="case-number">06 / TECHNICAL EVIDENCE</span>
      <h2>Code, circuit & test record.</h2>
      <p>The schematic explains the reference connections; it is a teaching diagram, not a tracing of exact breadboard hole positions. The downloadable sketch is a reference example based on the teaching exercises, not a verified archive of the exact source used in the filmed prototype.</p>
      <figure class="technical-schematic"><img src="${safe(technical.schematic)}" loading="lazy" alt="${safe(technical.schematicAlt)}"><figcaption>Reference wiring diagram · Verify component pins before powering your real circuit</figcaption></figure>
      <div class="technical-links">
        <a href="${safe(technical.sketch)}" download class="technical-link"><span>↓</span> Download Arduino C++ sketch (.ino)</a>
        <a href="${safe(technical.worksheet)}" download class="technical-link"><span>↓</span> Download measurement log (.csv)</a>
      </div>
      <details class="technical-source"><summary>View the Arduino sketch</summary><pre><code>${safe(technical.sketchText || '')}</code></pre></details>
      <h3>Expected vs observed</h3>
      <p class="technical-table-intro">Expected values are predictions or programmed timings. Observations come from the documented exercises; missing instrument readings are not filled in.</p>
      <div class="technical-table-scroll"><table class="technical-table"><thead><tr><th>Test</th><th>Expected / theory</th><th>Observed / recorded</th></tr></thead><tbody>
      ${(technical.results || []).map(r => `<tr><th scope="row">${safe(r[0])}</th><td>${safe(r[1])}</td><td>${safe(r[2])}</td></tr>`).join('')}
      </tbody></table></div>
      <p class="technical-caveat">${safe(technical.limitation || 'No additional measurements recorded.')}</p>
    </section>` : '';

  const tools = (project.tools || []).map(item => `<span class="sidebar-tool">${safe(item)}</span>`).join('');
  const contents = (project.sections || []).map(section => `<a href="#section-${safe(section.number)}"><span>${safe(section.number)}</span>${safe(section.title)}</a>`).join('')
    + (isLearning ? '<a href="#technical-evidence"><span>06</span>Code & test record</a><a href="#media"><span>07</span>Photos & video</a>' : '');
  const statusClass = project.status === 'planned' ? 'status-planned' : project.status === 'completed' ? 'status-completed' : 'status-template';
  const cover = photos[0]?.src || project.image;
  const coverAlt = photos[0]?.alt || project.imageAlt;

  root.innerHTML = `
    <p class="breadcrumbs"><a href="index.html#home">Home</a> / <a href="${backUrl}">${backLabel}</a> / ${safe(project.shortTitle || project.title)}</p>
    <div class="detail-hero ${isLearning ? 'learning-detail-hero' : ''}">
      <div>
        <p class="section-kicker">${safe(project.categoryLabel)}</p>
        <h1>${safe(project.title)}</h1>
        <div class="detail-meta"><span class="status-label ${statusClass}">${safe(project.statusLabel)}</span><span class="detail-chip">${isLearning ? 'LEARNING LOG' : 'CASE STUDY'}</span><span class="detail-chip">${safe(isLearning ? project.timeframe : 'ENGINEERING')}</span></div>
        <p class="detail-summary">${safe(project.summary)}</p>
        <div class="project-tags">${(project.tags || []).map(tag => `<span>${safe(tag)}</span>`).join('')}</div>
      </div>
      <img class="detail-visual" src="${safe(cover)}" alt="${safe(coverAlt)}">
    </div>
    <div class="draft-alert ${isLearning ? 'learning-honesty-note' : ''}"><span aria-hidden="true">${isLearning ? '◉' : '✳'}</span><div><strong>${isLearning ? 'Completed learning exercise · original media included' : isPlanned ? 'Planned project — not yet completed' : 'Starter case study — personalise before publishing'}</strong><p>${safe(stageMessage)}</p></div></div>
    <div class="detail-content-grid">
      <article class="case-study">${sections}${technicalSection}${mediaSection}<nav class="detail-footer-nav" aria-label="Project navigation"><a href="${backUrl}"><span>←</span> ${isLearning ? 'All learning logs' : 'All projects'}</a><a href="index.html#contact">Get in touch <span>↗</span></a></nav></article>
      <aside class="detail-sidebar" aria-label="Project information"><h3>${isLearning ? 'Learning log details' : 'Project information'}</h3><div class="sidebar-info-grid">
        <div class="sidebar-field"><small>Category</small><strong>${safe(project.categoryLabel)}</strong></div>
        <div class="sidebar-field"><small>Status</small><strong>${safe(project.statusLabel)}</strong></div>
        <div class="sidebar-field"><small>My role</small><strong>${safe(project.role)}</strong></div>
        <div class="sidebar-field"><small>Timeline</small><strong>${safe(project.timeframe)}</strong></div>
        <div class="sidebar-field"><small>Tools & methods</small><strong>${tools}</strong></div>
        <div class="sidebar-field"><small>${isLearning ? 'What I demonstrated' : 'Expected outputs'}</small><strong>${safe(project.outputs)}</strong></div>
      </div><div class="sidebar-actions"><a class="button button-primary" href="${backUrl}">${isLearning ? 'Learning Lab' : 'Browse projects'} <span>→</span></a><a class="button button-secondary" href="cv.html">View CV <span>↗</span></a></div><nav class="sidebar-toc" aria-label="On this page"><h4>On this page</h4>${contents}</nav></aside>
    </div>`;

  // The muted attribute is set in markup as well; set it programmatically for
  // browsers that do not propagate the default property after innerHTML.
  root.querySelectorAll('video.learning-video').forEach(video => {
    video.defaultMuted = true;
    video.muted = true;
    video.autoplay = false;
  });
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
