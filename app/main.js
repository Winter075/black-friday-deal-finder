// Wires the filter controls, the hash routes and the live counts.

import { DEALS } from './deals.js';
import { filtered, reset, state } from './filters.js';
import { cards, detailView, listView } from './views.js';

const app = document.querySelector('#app');
const headline = document.querySelector('#headline-count');

function route() {
  const hash = location.hash || '#/';
  const match = hash.match(/^#\/deal\/(.+)$/);
  app.innerHTML = match ? detailView(DEALS, decodeURIComponent(match[1])) : listView(DEALS);
  window.scrollTo(0, 0);
  if (!match) wire();
}

function paint() {
  route();
}

function wire() {
  const q = document.querySelector('#q');
  const off = document.querySelector('#off');
  const shop = document.querySelector('#shop');
  const sort = document.querySelector('#sort');
  if (!q) return;
  q.addEventListener('input', () => { state.query = q.value; repaintList(); });
  off.addEventListener('input', () => {
    state.minDiscount = Number(off.value);
    document.querySelector('#off-value').textContent = `${off.value}%`;
    repaintList();
  });
  shop.addEventListener('change', () => { state.store = shop.value; repaintList(); });
  sort.addEventListener('change', () => { state.sort = sort.value; repaintList(); });
  document.querySelector('#cats').addEventListener('click', (e) => {
    const chip = e.target.closest('[data-category]');
    if (!chip) return;
    state.category = chip.dataset.category;
    for (const c of document.querySelectorAll('[data-category]')) {
      c.setAttribute('aria-pressed', String(c.dataset.category === state.category));
    }
    repaintList();
  });
  document.querySelector('#reset').addEventListener('click', () => { reset(); paint(); });
}

function repaintList() {
  const rows = filtered(DEALS);
  document.querySelector('#grid').innerHTML = cards(rows);
  document.querySelector('#result-count').textContent = String(rows.length);
}

headline.textContent = `${DEALS.length} deals checked`;
window.addEventListener('hashchange', route);
paint();
