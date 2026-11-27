// The two screens of the deal sheet: the browsable list and one deal's evidence.

import { categories, discount, filtered, state, stores } from './filters.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const money = (n) => '$' + n.toFixed(2).replace(/\.00$/, '');

const VERDICTS = {
  'new low': 'Checked low',
  strong: 'Strong price',
  solid: 'Good price',
  routine: 'Routine sale',
};

const verdictClass = (v) => v.replace(/\s+/g, '-');

function controls(deals) {
  const cat = categories(deals).map((c) => `<button class="chip" data-category="${esc(c)}" aria-pressed="${state.category === c}">${esc(c)}</button>`).join('');
  const shop = stores(deals).map((s) => `<option value="${esc(s)}" ${state.store === s ? 'selected' : ''}>${esc(s)}</option>`).join('');
  return `<section class="filters" aria-label="Filters">
    <h2>Find a deal</h2>
    <label for="q">Search products</label>
    <input id="q" type="search" placeholder="headphones, luggage, coffee…" value="${esc(state.query)}">
    <label>Category</label>
    <div class="chips" id="cats">${cat}</div>
    <label for="shop">Store</label>
    <select id="shop">${shop}</select>
    <label for="off">At least <span id="off-value">${state.minDiscount}%</span> off</label>
    <input id="off" type="range" min="0" max="80" step="5" value="${state.minDiscount}">
    <div class="range-row"><span>Any</span><span>80%</span></div>
    <label for="sort">Order by</label>
    <select id="sort">
      <option value="discount" ${state.sort === 'discount' ? 'selected' : ''}>Biggest discount</option>
      <option value="saving" ${state.sort === 'saving' ? 'selected' : ''}>Most dollars off</option>
      <option value="price" ${state.sort === 'price' ? 'selected' : ''}>Lowest price</option>
      <option value="verdict" ${state.sort === 'verdict' ? 'selected' : ''}>Best verdict</option>
    </select>
    <button class="reset" id="reset">Clear all filters</button>
  </section>`;
}

function card(d) {
  const off = discount(d);
  return `<article class="card">
    <div class="card-head"><span class="store">${esc(d.store)}</span><span class="cat">${esc(d.category)}</span></div>
    <h3><a href="#/deal/${esc(d.id)}" style="text-decoration:none">${esc(d.product)}</a></h3>
    <div class="prices"><span class="now">${money(d.sale)}</span><span class="was">${money(d.was)}</span><span class="off">${off}% off</span></div>
    <span class="verdict ${esc(verdictClass(d.verdict))}">${esc(VERDICTS[d.verdict] ?? d.verdict)}</span>
    ${d.condition ? `<span class="condition">Condition: ${esc(d.condition)}</span>` : ''}
    <div class="card-foot"><span>Checked ${esc(d.checked.slice(11))}</span><span><a href="#/deal/${esc(d.id)}">Evidence</a> · <a href="${esc(d.url)}" target="_blank" rel="noopener">Store ↗</a></span></div>
  </article>`;
}

export function cards(rows) {
  return rows.map(card).join('') || '<div class="empty">No deals match those filters. Clear them to see everything.</div>';
}

export function listView(deals) {
  const rows = filtered(deals);
  return `<div class="shell">
    <div class="lede">
      <div><h1>Black Friday, without the guesswork.</h1><p>${deals.length} real deals from three stores. Each price was read from a named source this morning; each card links straight to the product at its store.</p></div>
      <div class="stamp">Checked 27 Nov 2026<br>Price Ledger № 01</div>
    </div>
    <div class="layout">
      ${controls(deals)}
      <section>
        <div class="toolbar"><span><strong id="result-count">${rows.length}</strong> of ${deals.length} deals shown</span><span>Click a card for the price evidence</span></div>
        <div class="deal-grid" id="grid">${cards(rows)}</div>
      </section>
    </div>
  </div>`;
}

export function detailView(deals, id) {
  const d = deals.find((x) => x.id === id);
  if (!d) return `<div class="shell"><div class="empty">That deal is not in this edition. <a href="#/">Back to all deals</a></div></div>`;
  const off = discount(d);
  return `<div class="shell detail">
    <a class="back" href="#/">← All deals</a>
    <article class="detail-card">
      <span class="store">${esc(d.store)} · ${esc(d.category)}</span>
      <h1>${esc(d.product)}</h1>
      <div class="price-panel">
        <div><span>Sale price</span><b>${money(d.sale)}</b></div>
        <div><span>Usual price</span><b>${money(d.was)}</b></div>
        <div><span>You save</span><b>${off}% · ${money(d.was - d.sale)}</b></div>
      </div>
      <div class="evidence">
        <strong class="verdict ${esc(verdictClass(d.verdict))}">${esc(VERDICTS[d.verdict] ?? d.verdict)}</strong>
        <p>${esc(d.evidence)}</p>
        ${d.condition ? `<p><em>Condition: ${esc(d.condition)}.</em></p>` : ''}
      </div>
      <table class="fact-table">
        <tr><th>Store</th><td>${esc(d.store)}</td></tr>
        <tr><th>Price checked</th><td>${esc(d.checked)}</td></tr>
        <tr><th>Price read from</th><td><a href="${esc(d.source)}" target="_blank" rel="noopener">${esc(d.source)}</a></td></tr>
        <tr><th>Product at store</th><td><a href="${esc(d.url)}" target="_blank" rel="noopener">${esc(d.url)}</a></td></tr>
      </table>
      <div class="actions">
        <a class="button" href="${esc(d.url)}" target="_blank" rel="noopener">See it at ${esc(d.store)} ↗</a>
        <a class="button alt" href="${esc(d.source)}" target="_blank" rel="noopener">Read the cited source ↗</a>
      </div>
    </article>
  </div>`;
}
