// Search, filter and sort logic. Kept apart from rendering so the controls
// can be tested independently of the DOM.

export const state = {
  query: '',
  category: 'All',
  store: 'All',
  minDiscount: 0,
  sort: 'discount',
};

export function discount(deal) {
  return Math.round((1 - deal.sale / deal.was) * 100);
}

export function categories(deals) {
  return ['All', ...new Set(deals.map((d) => d.category))];
}

export function stores(deals) {
  return ['All', ...new Set(deals.map((d) => d.store))];
}

const rank = { 'new low': 3, strong: 2, solid: 1, routine: 0 };

export function filtered(deals) {
  const q = state.query.trim().toLowerCase();
  const rows = deals.filter((d) => {
    if (q && !(d.product + ' ' + d.store + ' ' + d.category).toLowerCase().includes(q)) return false;
    if (state.category !== 'All' && d.category !== state.category) return false;
    if (state.store !== 'All' && d.store !== state.store) return false;
    if (discount(d) < state.minDiscount) return false;
    return true;
  });
  const by = {
    discount: (x, y) => discount(y) - discount(x),
    saving: (x, y) => (y.was - y.sale) - (x.was - x.sale),
    price: (x, y) => x.sale - y.sale,
    verdict: (x, y) => (rank[y.verdict] ?? 0) - (rank[x.verdict] ?? 0),
  }[state.sort];
  return rows.sort(by);
}

export function reset() {
  state.query = '';
  state.category = 'All';
  state.store = 'All';
  state.minDiscount = 0;
  state.sort = 'discount';
}
