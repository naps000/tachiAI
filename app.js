// tachiAI shell: hash routing, filters and placeholder shelves.
// There is no series data yet. When the Studio can publish, replace the
// placeholder builders in fillPlaceholders() with real cards.

const VIEWS = ['home', 'comics', 'studio', 'bookmarks'];
const TITLES = { home: 'tachiAI', comics: 'Comics – tachiAI', studio: 'Studio – tachiAI', bookmarks: 'Bookmarks – tachiAI' };

const FILTERS = {
  genre: ['All', 'Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy', 'Horror', 'Mystery', 'Romance', 'Sci-fi', 'Slice of life', 'Sports'],
  status: ['All', 'Ongoing', 'Completed', 'Hiatus'],
  type: ['All', 'Manga', 'Manhwa', 'Manhua'],
  order: ['Latest update', 'Popular', 'Rating', 'A to Z'],
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const WIDTHS = ['w80', 'w60', 'w70', 'w50'];

function fillPlaceholders() {
  $$('[data-cards]').forEach((box) => {
    for (let i = 0; i < Number(box.dataset.cards); i++) {
      box.insertAdjacentHTML('beforeend',
        `<div class="card"><span class="cover"></span><span class="ln t ${WIDTHS[i % 4]}"></span><span class="ln w40"></span></div>`);
    }
  });
  $$('[data-updates]').forEach((box) => {
    const ch = '<span class="ch"><span class="ln w40"></span><span class="ln w20"></span></span>';
    for (let i = 0; i < Number(box.dataset.updates); i++) {
      box.insertAdjacentHTML('beforeend',
        `<div class="upd"><span class="cover"></span><div class="upd-body"><span class="ln t ${WIDTHS[i % 4]}"></span>${ch}${ch}${ch}</div></div>`);
    }
  });
  $$('[data-rank]').forEach((box) => {
    for (let i = 0; i < Number(box.dataset.rank); i++) {
      box.insertAdjacentHTML('beforeend',
        `<li><span class="cover"></span><span class="rank-body"><span class="ln t ${WIDTHS[i % 4]}"></span><span class="ln w40"></span></span></li>`);
    }
  });
}

function buildFilters() {
  for (const [key, options] of Object.entries(FILTERS)) {
    const sel = $(`[data-filter="${key}"]`);
    options.forEach((label) => sel.add(new Option(label, label)));
    sel.addEventListener('change', syncCount);
  }
  $('#q').addEventListener('input', syncCount);
}

function syncCount() {
  const filtered = $('#q').value.trim() || ['genre', 'status', 'type'].some((k) => $(`[data-filter="${k}"]`).value !== 'All');
  $('#count').textContent = filtered ? '0 results' : '0 series';
  $('#grid-note').textContent = filtered
    ? 'No series match these filters.'
    : 'No series yet. Comics made in the Studio will show up here.';
}

function segments() {
  $$('.seg').forEach((seg) => {
    seg.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (btn) $$('button', seg).forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    });
  });
}

let focusSearch = false;

function route() {
  const path = location.hash.replace(/^#\/?/, '').split('?')[0];
  const view = VIEWS.includes(path) ? path : 'home';
  $$('[data-view]').forEach((s) => { s.hidden = s.dataset.view !== view; });
  $$('[data-nav]').forEach((a) => {
    if (a.dataset.nav === view) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  document.title = TITLES[view];
  window.scrollTo(0, 0);
  if (view === 'comics' && focusSearch) $('#q').focus();
  focusSearch = false;
}

fillPlaceholders();
buildFilters();
segments();

// Header search (desktop) sends the query to the Comics page.
$('[data-search]').addEventListener('submit', (e) => {
  e.preventDefault();
  $('#q').value = e.target.querySelector('input').value;
  syncCount();
  focusSearch = true;
  if (location.hash === '#/comics') route(); else location.hash = '#/comics';
});
// Search icon (phones) opens Comics with the search box focused.
$('[data-focus-search]').addEventListener('click', () => {
  focusSearch = true;
  if (location.hash === '#/comics') $('#q').focus();
});

window.addEventListener('hashchange', route);
route();
