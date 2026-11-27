// HTML for the finder: the toolbar (search and filters), the deal cards, the grid, one deal's own page
// and the not-found page. Every value from the data is escaped before it goes into the page, and every
// card shows the whole of a deal: product, store, sale price, usual price, discount, verdict with its
// evidence, when the price was checked and where it was read.

import { checkedDay, escapeHtml, percentOff, savedAmount, usd } from './format.js';

const VERDICTS = ['New low', 'Strong price', 'Modest cut'];
const DISCOUNTS = [30, 40, 50, 60];
const SORTS = [
  ['verdict', 'Best deals first'],
  ['discount', 'Biggest % off'],
  ['savings', 'Biggest $ saved'],
  ['price-low', 'Price: low to high'],
  ['price-high', 'Price: high to low'],
];

function options(values, current, allLabel) {
  const all = `<option value=""${current ? '' : ' selected'}>${allLabel}</option>`;
  return (
    all +
    values
      .map((v) => `<option value="${escapeHtml(v)}"${v === current ? ' selected' : ''}>${escapeHtml(v)}</option>`)
      .join('')
  );
}

export function verdictBadge(deal) {
  const kind = deal.verdict === 'New low' ? 'new-low' : deal.verdict === 'Strong price' ? 'strong' : 'modest';
  return `<span class="badge badge-${kind}">${escapeHtml(deal.verdict)}</span>`;
}

export function dealCard(deal) {
  return `<article class="card">
  <div class="card-top">
    <span class="card-category">${escapeHtml(deal.category)}</span>
    <span class="card-off">${percentOff(deal)}% off</span>
  </div>
  <h3><a href="#/deal/${encodeURIComponent(deal.id)}">${escapeHtml(deal.title)}</a></h3>
  <p class="card-store">at <strong>${escapeHtml(deal.store)}</strong></p>
  <p class="card-price"><span class="now">${usd(deal.price)}</span> <s>${usd(deal.was)}</s></p>
  <p class="card-save">You save ${usd(savedAmount(deal))}</p>
  <p class="card-verdict">${verdictBadge(deal)}</p>
  <p class="card-evidence">${escapeHtml(deal.evidence)}</p>
  <p class="card-checked">Checked ${escapeHtml(checkedDay(deal.checked))}</p>
  <p class="card-actions">
    <a class="btn btn-store" href="${escapeHtml(deal.url)}" rel="noopener">See it at ${escapeHtml(deal.store)}</a>
    <a class="btn btn-detail" href="#/deal/${encodeURIComponent(deal.id)}">Details</a>
  </p>
</article>`;
}

export function toolbar(filters, categories, stores) {
  const discountOptions = DISCOUNTS.map(
    (n) => `<option value="${n}"${filters.minDiscount === n ? ' selected' : ''}>${n}%+ off</option>`,
  ).join('');
  const sortOptions = SORTS.map(
    ([value, label]) => `<option value="${value}"${filters.sort === value ? ' selected' : ''}>${label}</option>`,
  ).join('');
  return `<form class="toolbar" id="filters">
  <label class="field field-search">Search
    <input type="search" id="f-q" placeholder="headphones, LEGO, Dyson..." value="${escapeHtml(filters.q || '')}">
  </label>
  <label class="field">Category
    <select id="f-category">${options(categories, filters.category, 'All categories')}</select>
  </label>
  <label class="field">Store
    <select id="f-store">${options(stores, filters.store, 'All stores')}</select>
  </label>
  <label class="field">Discount
    <select id="f-discount"><option value="0"${filters.minDiscount ? '' : ' selected'}>Any discount</option>${discountOptions}</select>
  </label>
  <label class="field">Verdict
    <select id="f-verdict">${options(VERDICTS, filters.verdict, 'Any verdict')}</select>
  </label>
  <label class="field">Sort
    <select id="f-sort">${sortOptions}</select>
  </label>
</form>`;
}

export function dealGrid(shown, total) {
  if (shown.length === 0) {
    return `<p class="count">No deal matches that search.</p>
<p class="empty-note">Try a shorter search, or clear a filter: every deal on the board is listed under All categories and All stores.</p>`;
  }
  return `<p class="count">Showing <strong>${shown.length}</strong> of ${total} checked deals</p>
<div class="grid">${shown.map(dealCard).join('\n')}</div>`;
}

export function dealPage(deal) {
  const also = deal.alsoAt ? `\n  <dt>Same product elsewhere</dt><dd>${escapeHtml(deal.alsoAt)}</dd>` : '';
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <div class="card-top">
    <span class="card-category">${escapeHtml(deal.category)}</span>
    <span class="card-off">${percentOff(deal)}% off</span>
  </div>
  <h1>${escapeHtml(deal.title)}</h1>
  <p class="detail-price"><span class="now">${usd(deal.price)}</span> <s>${usd(deal.was)}</s>
  <span class="detail-save">You save ${usd(savedAmount(deal))}</span></p>
  <p>${verdictBadge(deal)}</p>
  <dl class="detail-facts">
  <dt>Store</dt><dd>${escapeHtml(deal.store)}</dd>
  <dt>Category</dt><dd>${escapeHtml(deal.category)}</dd>
  <dt>Sale price</dt><dd>${usd(deal.price)}</dd>
  <dt>Usual price</dt><dd>${usd(deal.was)} (${percentOff(deal)}% off, ${usd(savedAmount(deal))} saved)</dd>
  <dt>Is it really a deal?</dt><dd>${escapeHtml(deal.evidence)}</dd>${also}
  <dt>Price checked</dt><dd>${escapeHtml(checkedDay(deal.checked))}</dd>
  <dt>Read in</dt><dd>${escapeHtml(deal.source)}</dd>
  </dl>
  <p><a class="btn btn-store btn-big" href="${escapeHtml(deal.url)}" rel="noopener">See it at ${escapeHtml(deal.store)}</a></p>
  <p class="detail-note">Prices move fast on Black Friday: the price above is the one read in the source named here at the time shown. Check the store page before you buy.</p>
</article>`;
}

export function missingPage() {
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all the checked deals</a>.</p>`;
}
