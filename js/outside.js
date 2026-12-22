/* Folder 12 · Stuffs I do outside desks: what its pop-up card shows.
   Words and tiles interleave (desktop); under each shelf sits a row of
   folder cards. Tools open their live site. Videos play a muted preview at
   3x on hover and open a small card that points to the contact card.     */
(function () {
  const { OUTSIDE } = window.ARCHIVE;
  if (!OUTSIDE) return;
  const $ = (s, r = document) => r.querySelector(s);
  const root = document.documentElement;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  /* photos in images/ have an 800px copy in images/sm/ */
  const sm = (src) => (/^images\/[^/]+\.(jpe?g|png)$/i.test(src) || /^images\/posters\/.+\.jpe?g$/i.test(src) ? src.replace(/^images\//, 'images/sm/') : src);
  const ROT = [-1.5, 1, -0.5, 1.5, -1, 0.5, -1.5];
  const plain = (t) => t.replace(/’/g, "'");
  const T = OUTSIDE.tools;
  const V = OUTSIDE.videos;

  const tile = (src, pos = 'center', cls = '') => `<img class="out-tile ${cls}" src="${sm(src)}" alt="" loading="lazy" decoding="async" style="object-position:${pos}">`;
  const toolTile = (t) => `
      <a class="out-tile out-link" href="${t.url}" target="_blank" rel="noopener">
        <img src="${sm(t.img)}" alt="${t.alt}" loading="lazy" decoding="async" style="object-position:${t.pos}">
        <span class="out-cap"><span>${t.cap || t.title}</span><span>Open ↗</span></span>
      </a>`;
  const vidTile = (v, i, size = '') => `
      <button type="button" class="out-tile out-vid ${size}" data-v="${i}" data-preview="${v.preview}" aria-label="${plain(v.title)}: play a preview">
        <span class="out-frame"><img src="${sm(v.poster)}" alt="" loading="lazy" decoding="async"><span class="out-badge" aria-hidden="true">▶ 3×</span></span>
        <span class="out-cap"><span>${v.cap}</span></span>
      </button>`;
  const word = (html) => `<span class="out-word" aria-hidden="true">${html}</span>`;
  const card = (c, i, kind) => {
    const inner = `
        <span class="out-card-tab" aria-hidden="true">${c.tag}</span>
        <span class="out-card-body">
          <img src="${sm(kind === 'tool' ? c.img : c.poster)}" alt="" loading="lazy" decoding="async" style="object-position:${c.pos || 'center'}">
          <span class="out-card-meta">${c.meta}</span>
          <span class="out-card-title">${c.title}</span>
          <span class="out-card-line">${c.line}</span>
          <span class="out-card-open" aria-hidden="true">open ↗</span>
        </span>`;
    const style = `--c:${c.color};--r:${ROT[i % ROT.length]}deg`;
    return kind === 'tool'
      ? `<a class="out-card" href="${c.url}" target="_blank" rel="noopener" style="${style}" aria-label="${c.title}: ${c.line}. Opens the site">${inner}</a>`
      : `<button type="button" class="out-card" data-v="${i}" style="${style}" aria-label="${plain(c.title)}: ${plain(c.line)}">${inner}</button>`;
  };

  /* the card body, called by renderCard() in cards.js */
  window.renderOutside = function () {
    const tt = OUTSIDE.title;
    const fine = finePointer.matches;
    const verb = fine ? 'Click' : 'Tap';
    return `
      <h2 class="visually-hidden" id="cardTitle">Stuffs I do outside desks</h2>
      <div class="out-rows out-rows--title" aria-hidden="true">
        <div class="out-row">${word('Stuffs I do')}${tile(tt[0], 'bottom')}${tile(tt[1])}</div>
        <div class="out-row">${tile(tt[2], 'center', 'out-tile--wide')}${word('outside')}${tile(tt[3])}</div>
        <div class="out-row">${word('desks.')}${tile(tt[4])}</div>
      </div>
      <p class="out-lede">The other folders are the jobs. This one is what I make on my own time: learning tools, films, and the animations I build with Claude.</p>

      <section class="out-shelf" aria-labelledby="outTools">
        <div class="out-shelf-head"><span id="outTools">01 · Digital products</span><span class="out-muted">Click a tile to open it ↗</span></div>
        <h3 class="visually-hidden">Small tools I build to solve the pain point of mine</h3>
        <div class="out-rows">
          <div class="out-row">${word('Small <br>tools')}${toolTile(T[0])}${toolTile(T[1])}</div>
          <div class="out-row">${toolTile(T[2])}${toolTile(T[3])}${word('I build to')}</div>
          <div class="out-row">${word('solve the pain point of mine.')}</div>
        </div>
        <p class="out-client">+ Client web &amp; UI-UX design <span>· case studies coming soon</span></p>
        <p class="out-hint">${verb} a folder to open it</p>
        <div class="out-cards">${T.map((t, i) => card(t, i, 'tool')).join('')}</div>
      </section>

      <section class="out-shelf" aria-labelledby="outVideo">
        <div class="out-shelf-head"><span id="outVideo">02 · Video production</span><span class="out-note"><svg aria-hidden="true" width="9" height="11" viewBox="0 0 8 10"><path d="M0 0 L8 5 L0 10 Z" fill="currentColor"/></svg> ${fine ? 'Hover to play at 3×, no sound.' : 'Tap a video for a 3× preview, no sound.'} Want the full video? <button type="button" class="out-dm">DM me ↗</button></span></div>
        <h3 class="visually-hidden">I almost forgot, I also direct, edit and produce with Claude</h3>
        <div class="out-rows">
          <div class="out-row">${word('I almost forgot,')}${vidTile(V[0], 0)}${vidTile(V[1], 1)}</div>
          <div class="out-row">${vidTile(V[2], 2)}${word('I also direct, edit')}</div>
          <div class="out-row">${word('and produce with Claude.')}${vidTile(V[3], 3)}</div>
        </div>
        <div class="out-grid">${[4, 5, 6].map((i) => vidTile(V[i], i, 'out-tile--sm')).join('')}</div>
        <p class="out-hint">${verb} a folder to open it <span class="out-more">· drag for more →</span></p>
        <div class="out-cards out-cards--scroll">${V.map((v, i) => card(v, i, 'video')).join('')}</div>
      </section>`;
  };

  /* ───────── hover: muted preview at 3x ───────── */
  const start = (el) => {
    let v = el.querySelector('video');
    if (!v) {
      v = document.createElement('video');
      v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'none';
      v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
      v.src = el.dataset.preview;
      el.querySelector('.out-frame').appendChild(v);
    }
    v.muted = true;
    v.defaultPlaybackRate = 3;
    v.playbackRate = 3;
    const p = v.play();
    if (p) p.then(() => { v.playbackRate = 3; el.classList.add('is-playing'); }).catch(() => {});
  };
  const stop = (el) => {
    const v = el.querySelector('video');
    el.classList.remove('is-playing');
    if (!v) return;
    v.pause();
    try { v.currentTime = 0; } catch (e) { /* not loaded yet */ }
  };

  /* ───────── the small video card (sits on top of the open folder) ───────── */
  const box = document.createElement('div');
  box.className = 'odetail';
  box.id = 'odetail';
  box.hidden = true;
  box.innerHTML = `
    <div class="odetail-dim" data-close-odetail></div>
    <div class="odetail-card" role="dialog" aria-modal="true" aria-labelledby="odetailTitle">
      <span class="odetail-tab" id="odetailTab"></span>
      <div class="odetail-body">
        <button type="button" class="odetail-close" data-close-odetail aria-label="Close"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 3 L13 13 M13 3 L3 13"/></svg></button>
        <div class="odetail-media"><video id="odetailVideo" muted playsinline loop preload="none"></video></div>
        <span class="odetail-meta" id="odetailMeta"></span>
        <h3 class="odetail-title" id="odetailTitle"></h3>
        <p class="odetail-line" id="odetailLine"></p>
        <p class="odetail-note">This is a 3× preview with no sound. Want the full video? <button type="button" class="out-dm">DM me ↗</button></p>
      </div>
    </div>`;
  document.body.appendChild(box);
  const bVideo = $('#odetailVideo', box);
  let lastFocus = null;
  let shutTimer = 0;
  let prevOverflow = '';
  function openVideo(i) {
    const v = V[i];
    if (!v) return;
    clearTimeout(shutTimer);
    document.querySelectorAll('.out-vid.is-playing').forEach(stop);
    lastFocus = document.activeElement;
    box.style.setProperty('--c', v.color);
    $('#odetailTab', box).textContent = v.tag;
    $('#odetailMeta', box).textContent = v.meta;
    $('#odetailTitle', box).textContent = v.title;
    $('#odetailLine', box).textContent = v.line;
    bVideo.poster = sm(v.poster);
    bVideo.src = v.preview;
    bVideo.defaultPlaybackRate = 3;
    if (box.hidden) prevOverflow = root.style.overflow;
    box.hidden = false;
    root.style.overflow = 'hidden';
    requestAnimationFrame(() => box.classList.add('is-open'));
    if (!reduce.matches) { const p = bVideo.play(); if (p) p.then(() => { bVideo.playbackRate = 3; }).catch(() => {}); }
    bVideo.playbackRate = 3;
    $('.odetail-close', box).focus({ preventScroll: true });
    dispatchEvent(new CustomEvent('archive:outside', { detail: { kind: 'video', title: v.title } }));
  }
  function closeVideo(toContact) {
    if (box.hidden) return;
    box.classList.remove('is-open');
    bVideo.pause();
    root.style.overflow = prevOverflow; // the folder underneath is usually still open
    shutTimer = setTimeout(() => { box.hidden = true; bVideo.removeAttribute('src'); bVideo.load(); }, reduce.matches ? 0 : 300);
    if (!toContact && lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  const dm = () => {
    closeVideo(true);
    const ui = window.ARCHIVE_UI;
    if (ui && ui.openContact) ui.openContact();
  };
  box.querySelectorAll('[data-close-odetail]').forEach((el) => el.addEventListener('click', () => closeVideo()));
  box.querySelector('.out-dm').addEventListener('click', dm);
  addEventListener('keydown', (ev) => {
    if (box.hidden) return;
    if (ev.key === 'Escape') { ev.stopImmediatePropagation(); closeVideo(); return; }
    if (ev.key !== 'Tab') return;
    ev.stopImmediatePropagation();
    const items = [...box.querySelectorAll('button')];
    const first = items[0];
    const last = items[items.length - 1];
    if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
    else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
  }, true);

  /* ───────── wire up the card each time folder 12 opens ───────── */
  window.onCardRendered = function (e, body) {
    if (e.theme !== 'outside') return;
    body.querySelectorAll('.out-vid').forEach((el) => {
      el.addEventListener('pointerenter', (ev) => { if (ev.pointerType === 'mouse') start(el); });
      el.addEventListener('pointerleave', (ev) => { if (ev.pointerType === 'mouse') stop(el); });
      el.addEventListener('focus', () => { if (finePointer.matches) start(el); });
      el.addEventListener('blur', () => stop(el));
    });
    body.querySelectorAll('[data-v]').forEach((el) => el.addEventListener('click', () => openVideo(+el.dataset.v)));
    body.querySelectorAll('.out-dm').forEach((el) => el.addEventListener('click', dm));
    body.querySelectorAll('a.out-card, a.out-link').forEach((a) => a.addEventListener('click', () => {
      dispatchEvent(new CustomEvent('archive:outside', { detail: { kind: 'tool', title: a.getAttribute('aria-label') || a.textContent.trim() } }));
    }));
    /* drag the video row sideways with a mouse (touch already scrolls) */
    body.querySelectorAll('.out-cards--scroll').forEach((row) => {
      let down = null;
      let moved = false;
      row.addEventListener('pointerdown', (ev) => { if (ev.pointerType !== 'mouse') return; down = { x: ev.clientX, s: row.scrollLeft }; moved = false; });
      row.addEventListener('pointermove', (ev) => {
        if (!down) return;
        const dx = ev.clientX - down.x;
        if (Math.abs(dx) > 4) { moved = true; row.classList.add('is-dragging'); }
        row.scrollLeft = down.s - dx;
      });
      const up = () => { down = null; setTimeout(() => row.classList.remove('is-dragging'), 0); };
      row.addEventListener('pointerup', up);
      row.addEventListener('pointerleave', up);
      row.addEventListener('click', (ev) => { if (moved) { ev.stopPropagation(); ev.preventDefault(); moved = false; } }, true);
    });
  };
})();
