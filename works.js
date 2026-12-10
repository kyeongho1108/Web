/* ==========================================================================
   Works list: the one place that sets the order of the work.

   - The home page builds its gallery from this list, in this order.
   - Each project page builds its "Previous / Next Project" links from it,
     skipping works that are not released yet.

   To add a work: add one line in the spot where it should appear.
   For a work without its own page yet, use page:'unreleased.html'.
   ========================================================================== */

const WORKS = [
  { title:'Pomodo',                     year:2026, page:'project-pomodo.html',       cover:'images/Pomodo/pomodo.webp',            alt:'Pomodo' },
  { title:'Beyond the Glass',           year:2026, page:'project-beyond.html',       cover:'images/beyond/Beyondtheglass.webp',    alt:'Beyond the Glass' },
  { title:'Oxynizer',                   year:2024, page:'project-Oxynizer.html',     cover:'images/oxynizer/Oxynizer_cover.webp',  alt:'Oxynizer' },
  { title:'BubbleTalk',                 year:2025, page:'project-bubble.html',       cover:'images/bubble/bubble_cover.webp',      alt:'BubbleTalk' },
  { title:'Zero Bag',                   year:2023, page:'project-zerobag.html',      cover:'images/zerobag/Cover.webp',            alt:'Zero Bag' },
  { title:'Oy',                         year:2024, page:'project-oyster.html',       cover:'images/oyster/Oyster.webp',            alt:'Oy' },
  { title:'Frog stopper',               year:2023, page:'project-frog.html',         cover:'images/frog/frogcover.webp',           alt:'Frogstopper' },
  { title:'The Bell',                   year:2026, page:'project-bell.html',         cover:'images/bell/Doorbell.webp',            alt:'Doorbell' },
  { title:'Flow',                       year:2025, page:'project-flow.html',         cover:'images/flow/flow.webp',                alt:'Flow' },
  { title:'Airniture',                  year:2023, page:'unreleased.html',           cover:'images/airniture/airniture.webp',      alt:'Airniture' },
  { title:'360°',                       year:2026, page:'unreleased.html',           cover:'images/360/360cover.webp',             alt:'360°' },
  { title:'Public Banner Design Guide', year:2023, page:'project-banner-guide.html', cover:'images/banner-guide/Guide.webp',        alt:'Public Banner Design Guide' },
  { title:'The fold',                   year:2023, page:'unreleased.html',           cover:'images/fold/fold.webp',                alt:'The fold' },
  { title:'Airniture2',                 year:2023, page:'unreleased.html',           cover:'images/airniture/airniture2.webp',     alt:'Airniture2' },
];

(function(){
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

  // Home: fill <div class="gallery" data-works> with one card per work.
  const gallery = document.querySelector('[data-works]');
  if (gallery) {
    gallery.innerHTML = WORKS.map(w => `
            <a href="${esc(w.page)}" class="item reveal">
              <img src="${esc(w.cover)}" alt="${esc(w.alt)}">
              <span class="label"><span class="t">${esc(w.title)}</span><span class="y">${esc(w.year)}</span></span>
            </a>`).join('\n');
  }

  // Project pages: fill <nav class="pager" data-pager> with Previous / Next.
  // The first work's Previous and the last work's Next go back to the list.
  const pager = document.querySelector('[data-pager]');
  if (pager) {
    const key = p => decodeURIComponent(p).split('/').pop().replace(/\.html$/i, '').toLowerCase();
    const released = WORKS.filter(w => w.page !== 'unreleased.html');
    const i = released.findIndex(w => key(w.page) === key(location.pathname));
    const prev = released[i - 1], next = released[i + 1];
    pager.innerHTML =
      (prev ? `<a href="${esc(prev.page)}">&larr; Previous Project</a>` : `<a href="index.html">&larr; Back to List</a>`) +
      (next ? `<a href="${esc(next.page)}">Next Project &rarr;</a>`     : `<a href="index.html">Back to List &rarr;</a>`);
  }
})();
