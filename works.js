/* ==========================================================================
   Works list: the one place that sets the order of the work.

   - The home page builds its gallery from this list, in this order.
   - Each project page builds its "Previous / Next Project" links from it,
     skipping works that are not released yet.

   To add a work: add one line in the spot where it should appear.
   For a work without its own page yet, use page:'unreleased.html'.
   cat is 'digital' or 'physical': the sidebar filter under Works uses it.
   video (optional): a clip that plays over the cover while the mouse is on
   the card (not on touch screens).
   ========================================================================== */

const WORKS = [
  { title:'Pomodo',                     cat:'physical',   year:2026, page:'project-pomodo.html',       cover:'images/Pomodo/pomodo.webp',            alt:'Pomodo' },
  { title:'Beyond the Glass',           cat:'digital',    year:2026, page:'project-beyond.html',       cover:'images/beyond/Beyondtheglass.webp',    alt:'Beyond the Glass' },
  { title:'Oxynizer',                   cat:'physical',   year:2024, page:'project-Oxynizer.html',     cover:'images/oxynizer/Oxynizer_cover.webp',  alt:'Oxynizer' },
  { title:'BubbleTalk',                 cat:'digital',    year:2025, page:'project-bubble.html',       cover:'images/bubble/bubble_cover.webp',      alt:'BubbleTalk' },
  { title:'Zero Bag',                   cat:'physical',   year:2023, page:'project-zerobag.html',      cover:'images/zerobag/Cover.webp',            alt:'Zero Bag' },
  { title:'Oy',                         cat:'physical',   year:2024, page:'project-oyster.html',       cover:'images/oyster/Oyster.webp',            alt:'Oy' },
  { title:'Frog stopper',               cat:'physical',   year:2023, page:'project-frog.html',         cover:'images/frog/frogcover.webp',           alt:'Frogstopper', video:'images/frog/hero.mp4' },
  { title:'The Bell',                   cat:'digital',    year:2026, page:'project-bell.html',         cover:'images/bell/Doorbell.webp',            alt:'Doorbell' },
  { title:'Flow',                       cat:'physical',   year:2025, page:'project-flow.html',         cover:'images/flow/flow.webp',                alt:'Flow' },
  { title:'Airniture',                  cat:'physical',   year:2023, page:'unreleased.html',           cover:'images/airniture/airniture.webp',      alt:'Airniture' },
  { title:'360°',                       cat:'physical',   year:2026, page:'unreleased.html',           cover:'images/360/360cover.webp',             alt:'360°' },
  { title:'Public Banner Design Guide', cat:'digital',    year:2023, page:'project-banner-guide.html', cover:'images/banner-guide/Guide.webp',        alt:'Public Banner Design Guide' },
  { title:'The fold',                   cat:'physical',   year:2023, page:'project-fold.html',         cover:'images/fold/fold.webp',                alt:'The fold' },
  { title:'Airniture2',                 cat:'physical',   year:2023, page:'unreleased.html',           cover:'images/airniture/airniture2.webp',     alt:'Airniture2' },
];

const CATEGORIES = [
  { key:'digital',    label:'Digital' },
  { key:'physical',   label:'Physical' },
];

(function(){
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

  // Home: fill <div class="gallery" data-works> with one card per work.
  const gallery = document.querySelector('[data-works]');
  if (gallery) {
    gallery.innerHTML = WORKS.map(w => `
            <a href="${esc(w.page)}" class="item reveal">
              <img src="${esc(w.cover)}" alt="${esc(w.alt)}">${w.video ? `
              <video src="${esc(w.video)}" muted loop playsinline preload="none" aria-hidden="true"></video>` : ''}
              <span class="label"><span class="t">${esc(w.title)}</span><span class="y">${esc(w.year)}</span></span>
            </a>`).join('\n');

    // Cards with a video: play it while the mouse is on the card.
    if (matchMedia('(hover: hover)').matches) {
      gallery.querySelectorAll('.item').forEach(card => {
        const v = card.querySelector('video');
        if (!v) return;
        card.addEventListener('mouseenter', () => {
          v.play().then(() => card.classList.add('playing')).catch(() => {});
        });
        card.addEventListener('mouseleave', () => {
          card.classList.remove('playing');
          v.pause();
          v.currentTime = 0;
        });
      });
    }
  }

  // Sidebar: under "Works", add the category filter (Digital / Physical).
  // On the home page it filters the gallery in place (index.html?cat=digital);
  // on a project page it links back to the filtered list and marks the
  // project's own category.
  const key = p => decodeURIComponent(p).split('/').pop().replace(/\.html$/i, '').toLowerCase();
  const worksLink = document.querySelector('.sidebar nav a[href="index.html"]');
  if (worksLink) {
    const sub = document.createElement('div');
    sub.className = 'subnav';
    sub.innerHTML = CATEGORIES.map(c => `<a href="index.html?cat=${c.key}" data-cat="${c.key}">${esc(c.label)}</a>`).join('');
    worksLink.after(sub);

    const subLinks = [...sub.querySelectorAll('a')];
    const mark = cat => {
      subLinks.forEach(a => a.classList.toggle('active', a.dataset.cat === cat));
      worksLink.classList.toggle('active', !cat);
    };

    if (gallery) {
      const items = [...gallery.children];
      const apply = cat => {
        if (!CATEGORIES.some(c => c.key === cat)) cat = null;
        items.forEach((el, i) => { el.hidden = !!cat && WORKS[i].cat !== cat; });
        mark(cat);
      };
      const go = cat => {
        history.pushState(null, '', cat ? `index.html?cat=${cat}` : 'index.html');
        apply(cat);
      };
      worksLink.addEventListener('click', e => { e.preventDefault(); go(null); });
      subLinks.forEach(a => a.addEventListener('click', e => { e.preventDefault(); go(a.dataset.cat); }));
      addEventListener('popstate', () => apply(new URLSearchParams(location.search).get('cat')));
      apply(new URLSearchParams(location.search).get('cat'));
    } else {
      const here = WORKS.find(w => key(w.page) === key(location.pathname));
      if (here) subLinks.forEach(a => a.classList.toggle('current', a.dataset.cat === here.cat));
    }
  }

  // Project pages: fill <nav class="pager" data-pager> with Previous / Next.
  // The first work's Previous and the last work's Next go back to the list.
  const pager = document.querySelector('[data-pager]');
  if (pager) {
    const released = WORKS.filter(w => w.page !== 'unreleased.html');
    const i = released.findIndex(w => key(w.page) === key(location.pathname));
    const prev = released[i - 1], next = released[i + 1];
    pager.innerHTML =
      (prev ? `<a href="${esc(prev.page)}">&larr; Previous Project</a>` : `<a href="index.html">&larr; Back to List</a>`) +
      (next ? `<a href="${esc(next.page)}">Next Project &rarr;</a>`     : `<a href="index.html">Back to List &rarr;</a>`);
  }
})();
