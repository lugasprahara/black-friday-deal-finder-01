// Tag Day Deals, the finder itself: routing, the filter state and the rendering.
// The deals are all in deals.js, so the site needs no network to work; only the store links point away.
//
//   #/                       the board: top deals, the toolbar, then every matching deal
//   #/?cat=Audio&min=40      the board with filters already set (what the screenshots show)
//   #/deal/<id>              one deal's page
//
// Filter changes rewrite the hash, so a filtered view is an address of its own and the back button works.
// window.__shotReady is false while a page renders and true once it is on screen, so a screenshot script
// knows when to capture.

import { CHECKED_AT, deals } from './deals.js';
import { categoriesOf, filterDeals, sortDeals, storesOf, topDeals } from './filter.js';
import { checkedDay } from './format.js';
import { dealCard, dealGrid, dealPage, missingPage, toolbar } from './views.js';

const app = document.getElementById('app');
const categories = categoriesOf(deals);
const stores = storesOf(deals);

function readFilters(params) {
  return {
    q: params.get('q') || '',
    category: params.get('cat') || '',
    store: params.get('store') || '',
    minDiscount: Number(params.get('min') || 0),
    verdict: params.get('verdict') || '',
    sort: params.get('sort') || 'verdict',
  };
}

function writeFilters(filters) {
  const params = new URLSearchParams();
  if (filters.q) params.set('q', filters.q);
  if (filters.category) params.set('cat', filters.category);
  if (filters.store) params.set('store', filters.store);
  if (filters.minDiscount) params.set('min', String(filters.minDiscount));
  if (filters.verdict) params.set('verdict', filters.verdict);
  if (filters.sort && filters.sort !== 'verdict') params.set('sort', filters.sort);
  const query = params.toString();
  history.replaceState(null, '', query ? `#/?${query}` : '#/');
  return filters;
}

function hero() {
  const fresh = deals.filter((d) => d.verdict === 'New low').length;
  return `<section class="hero">
  <h1>Black Friday deals, checked before they are listed</h1>
  <p class="hero-sub">${deals.length} deals from ${stores.length} stores, every price read and checked on
  Black Friday itself, each with an honest verdict: a new low, a strong price, or a modest cut dressed as a big one.</p>
  <p class="hero-stats"><span><strong>${deals.length}</strong> deals</span><span><strong>${stores.length}</strong> stores</span><span><strong>${fresh}</strong> new lows</span><span>Checked ${checkedDay(CHECKED_AT)}</span></p>
</section>`;
}

function topStrip() {
  const top = topDeals(deals, 3);
  return `<section class="top-strip">
  <h2>Start here: the three strongest deals on the board</h2>
  <div class="grid grid-top">${top.map(dealCard).join('\n')}</div>
</section>`;
}

function compactHead() {
  return `<section class="hero hero-compact">
  <h1>Filtered deals</h1>
  <p class="hero-sub">The board through the filters below, set by the address you followed.
  <a href="#/">Clear them</a> to see every checked deal.</p>
</section>`;
}

function renderBoard(params) {
  const filters = readFilters(params);
  document.title = 'Tag Day Deals | Black Friday deals, checked';
  // A filtered address is a shared link to results, so it lands straight on them: the hero and the
  // top-deals strip only show on the plain board, where they introduce the finder.
  const filtered = Boolean(filters.q || filters.category || filters.store || filters.minDiscount || filters.verdict);
  const head = filtered ? compactHead() : `${hero()}\n${topStrip()}`;
  app.innerHTML = `${head}\n${toolbar(filters, categories, stores)}\n<section id="results">${dealGrid(sortDeals(filterDeals(deals, filters), filters.sort), deals.length)}</section>`;
  const form = app.querySelector('#filters');
  const results = app.querySelector('#results');
  const apply = () => {
    const next = writeFilters({
      q: form.querySelector('#f-q').value,
      category: form.querySelector('#f-category').value,
      store: form.querySelector('#f-store').value,
      minDiscount: Number(form.querySelector('#f-discount').value),
      verdict: form.querySelector('#f-verdict').value,
      sort: form.querySelector('#f-sort').value,
    });
    results.innerHTML = dealGrid(sortDeals(filterDeals(deals, next), next.sort), deals.length);
  };
  form.addEventListener('input', apply);
  form.addEventListener('change', apply);
  form.addEventListener('submit', (event) => event.preventDefault());
}

function renderDeal(id) {
  const found = deals.find((d) => d.id === id);
  document.title = found ? `${found.title} | Tag Day Deals` : 'Not found | Tag Day Deals';
  app.innerHTML = found ? dealPage(found) : missingPage();
}

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const dealMatch = hash.match(/^#\/deal\/([^/?]+)/);
  if (dealMatch) {
    renderDeal(decodeURIComponent(dealMatch[1]));
  } else {
    const query = hash.includes('?') ? hash.slice(hash.indexOf('?') + 1) : '';
    renderBoard(new URLSearchParams(query));
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
