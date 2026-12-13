// tachiAI shell: hash routing, filter state and empty shelves.
// No series data exists yet; when the studio ships, render real covers in fillShelves().

const VIEWS = ['home', 'browse', 'studio', 'library'];
const TITLES = { home: 'tachiAI', browse: 'Browse – tachiAI', studio: 'Studio – tachiAI', library: 'Library – tachiAI' };

const FILTERS = {
  genre: ['All', 'Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy', 'Horror', 'Mystery', 'Romance', 'Sci-fi', 'Slice of life', 'Sports'],
  status: ['All', 'Ongoing', 'Completed', 'On hiatus'],
  format: ['All', 'Vertical scroll', 'Paged'],
  sort: ['Latest update', 'Most popular', 'Top rated', 'A to Z'],
};
const state = { genre: 'All', status: 'All', format: 'All', sort: 'Latest update' };

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

function fillShelves() {
  $$('[data-slots]').forEach((shelf) => {
    const n = Number(shelf.dataset.slots);
    for (let i = 0; i < n; i++) {
      const el = document.createElement('span');
      // step tints and patterns at different rates so neighbours differ
      el.className = `slot t${(i % 4) + 1} p${((i * 3 + 1) % 4) + 1}`;
      shelf.append(el);
    }
  });
}

function buildFilters() {
  for (const [key, options] of Object.entries(FILTERS)) {
    const box = $(`[data-filter="${key}"] .chips`);
    options.forEach((label) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.textContent = label;
      b.addEventListener('click', () => { state[key] = label; syncFilters(); });
      box.append(b);
    });
  }
  const links = $('[data-genre-links]');
  FILTERS.genre.slice(1).forEach((g) => {
    const a = document.createElement('a');
    a.className = 'chip';
    a.href = `#/browse?genre=${encodeURIComponent(g)}`;
    a.textContent = g;
    links.append(a);
  });
  $('#q').addEventListener('input', syncFilters);
}

function syncFilters() {
  for (const key of Object.keys(FILTERS)) {
    $$(`[data-filter="${key}"] .chip`).forEach((b) => {
      const on = b.textContent === state[key];
      b.setAttribute('aria-pressed', String(on));
      // keep the chosen chip visible in the horizontally scrolling row on phones
      if (on && b.offsetParent) b.parentElement.scrollLeft = Math.max(0, b.offsetLeft - b.parentElement.offsetLeft - 16);
    });
  }
  const parts = [];
  const q = $('#q').value.trim();
  if (q) parts.push(`matching "${q}"`);
  ['genre', 'status', 'format'].forEach((k) => { if (state[k] !== 'All') parts.push(state[k].toLowerCase()); });
  $('#count-detail').textContent = parts.length ? `for ${parts.join(', ')}` : '';
}

function segments() {
  $$('.seg').forEach((seg) => {
    seg.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      $$('button', seg).forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      if (seg.classList.contains('wide')) {
        const history = btn.textContent === 'History';
        $('[data-lib-title]').textContent = history ? 'No reading history yet' : 'No bookmarks yet';
        $('[data-lib-text]').textContent = history ? 'Chapters you read will be listed here.' : 'Series you bookmark will be kept here.';
      }
    });
  });
}

let focusSearch = false;

function route() {
  const [path, query = ''] = location.hash.replace(/^#\/?/, '').split('?');
  const view = VIEWS.includes(path) ? path : 'home';

  if (view === 'browse') {
    const genre = new URLSearchParams(query).get('genre');
    if (genre && FILTERS.genre.includes(genre)) state.genre = genre;
  }

  $$('[data-view]').forEach((s) => { s.hidden = s.dataset.view !== view; });
  if (view === 'browse') syncFilters();
  $$('[data-nav]').forEach((a) => {
    if (a.dataset.nav === view) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  document.title = TITLES[view];
  window.scrollTo(0, 0);

  if (view === 'browse' && focusSearch) $('#q').focus();
  focusSearch = false;
}

fillShelves();
buildFilters();
segments();
$('[data-focus-search]').addEventListener('click', () => {
  focusSearch = true;
  if (location.hash.startsWith('#/browse')) $('#q').focus();
});
window.addEventListener('hashchange', route);
route();
