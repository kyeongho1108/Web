/* ==========================================================================
   Works list: the one place that sets the order of the work.

   - The home page builds its gallery from this list, in this order.
     On phones (2 columns) it uses MOBILE_ORDER below instead.
   - Each project page builds its "Previous / Next Project" links from it,
     skipping works that are not released yet.

   To add a work: add one line in the spot where it should appear, and its
   title in MOBILE_ORDER (a title missing there goes last on phones).
   For a work without its own page yet, use page:'unreleased.html'.
   cat is 'digital' or 'physical': the sidebar filter under Works uses it.
   ko is optional: the lang.js key of the Korean title, if it has one.
   ========================================================================== */

const WORKS = [
  { title:'Pomodo',                     cat:'physical',   year:2026, page:'project-pomodo.html',       cover:'images/Pomodo/pomodo.webp',            alt:'Pomodo' },
  { title:'Beyond the Glass',           cat:'digital',    year:2026, page:'project-beyond.html',       cover:'images/beyond/Beyondtheglass.webp',    alt:'Beyond the Glass' },
  { title:'Oxynizer',                   cat:'physical',   year:2024, page:'project-Oxynizer.html',     cover:'images/oxynizer/Oxynizer_cover.webp',  alt:'Oxynizer' },
  { title:'T-1',                        cat:'physical',   year:2026, page:'unreleased.html',           cover:'images/t-1/t-1_cover.webp',            alt:'T-1' },
  { title:'Frog stopper',               cat:'physical',   year:2023, page:'project-frog.html',         cover:'images/frog/frogcover.webp',           alt:'Frogstopper' },
  { title:'BubbleTalk',                 cat:'digital',    year:2025, page:'project-bubble.html',       cover:'images/bubble/bubble_cover.webp',      alt:'BubbleTalk' },
  { title:'Oy',                         cat:'physical',   year:2024, page:'project-oyster.html',       cover:'images/oyster/Oyster.webp',            alt:'Oy' },
  { title:'Zero Bag',                   cat:'physical',   year:2023, page:'project-zerobag.html',      cover:'images/zerobag/Cover.webp',            alt:'Zero Bag' },
  { title:'Flow',                       cat:'physical',   year:2025, page:'project-flow.html',         cover:'images/flow/flow.webp',                alt:'Flow' },
  { title:'The Bell',                   cat:'digital',    year:2026, page:'project-bell.html',         cover:'images/bell/Doorbell.webp',            alt:'Doorbell' },
  { title:'Airniture2',                 cat:'physical',   year:2023, page:'unreleased.html',           cover:'images/airniture/airniture2.webp',     alt:'Airniture2' },
  { title:'Airniture',                  cat:'physical',   year:2023, page:'unreleased.html',           cover:'images/airniture/airniture.webp',      alt:'Airniture' },
  { title:'The fold',                   cat:'physical',   year:2023, page:'project-fold.html',         cover:'images/fold/fold.webp',                alt:'The fold' },
  { title:'360°',                       cat:'physical',   year:2026, page:'unreleased.html',           cover:'images/360/360cover.webp',             alt:'360°' },
  { title:'Public Banner Design Guide', ko:'banner.name', cat:'digital',    year:2023, page:'project-banner-guide.html', cover:'images/banner-guide/Guide.webp',        alt:'Public Banner Design Guide' },
];

// Phone order, by title, read two per row.
const MOBILE_ORDER = [
  'Pomodo',         'Beyond the Glass',
  'T-1',            'Oxynizer',
  'Frog stopper',   'BubbleTalk',
  'Zero Bag',       'Oy',
  'Flow',           'The Bell',
  'Airniture2',     'Airniture',
  'The fold',       '360°',
  'Public Banner Design Guide',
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
              <img src="${esc(w.cover)}" alt="${esc(w.alt)}">
              <span class="label"><span class="t"${w.ko ? ` data-ko="${esc(w.ko)}"` : ''}>${esc(w.title)}</span><span class="y">${esc(w.year)}</span></span>
            </a>`).join('\n');
  }
  const items = gallery ? [...gallery.children] : []; // items[i] is WORKS[i]'s card

  // Home: same width as the 2-column gallery in index.html.
  if (gallery) {
    const phone = matchMedia('(max-width:760px)');
    const rank = i => {
      const n = MOBILE_ORDER.indexOf(WORKS[i].title);
      return n < 0 ? MOBILE_ORDER.length : n;
    };
    const mobileItems = items.map((el, i) => i).sort((a, b) => rank(a) - rank(b)).map(i => items[i]);
    const arrange = () => gallery.append(...(phone.matches ? mobileItems : items));
    if (phone.matches) arrange();
    phone.addEventListener('change', arrange);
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
    sub.innerHTML = CATEGORIES.map(c => `<a href="index.html?cat=${c.key}" data-cat="${c.key}" data-ko="cat.${c.key}">${esc(c.label)}</a>`).join('');
    worksLink.after(sub);

    const subLinks = [...sub.querySelectorAll('a')];
    const mark = cat => {
      subLinks.forEach(a => a.classList.toggle('active', a.dataset.cat === cat));
      worksLink.classList.toggle('active', !cat);
    };

    if (gallery) {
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
      (prev ? `<a href="${esc(prev.page)}" data-ko="pager.prev">&larr; Previous Project</a>` : `<a href="index.html" data-ko="pager.back-prev">&larr; Back to List</a>`) +
      (next ? `<a href="${esc(next.page)}" data-ko="pager.next">Next Project &rarr;</a>`     : `<a href="index.html" data-ko="pager.back-next">Back to List &rarr;</a>`);
  }
})();
