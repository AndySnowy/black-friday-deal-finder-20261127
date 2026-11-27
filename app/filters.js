// Deal math and the finder's search, filter and sort. Pure functions, so
// the same rules drive the list, the counts and the detail page's "similar
// deals" row.

export function discountPct(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function saved(deal) {
  return +(deal.was - deal.price).toFixed(2);
}

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 });
}

const VERDICT_RANK = { "new-low": 0, strong: 1, "gift-card": 2, routine: 3 };

export function sortDeals(deals, sort) {
  const list = [...deals];
  if (sort === "discount") list.sort((a, b) => discountPct(b) - discountPct(a) || saved(b) - saved(a));
  else if (sort === "saved") list.sort((a, b) => saved(b) - saved(a));
  else if (sort === "price-low") list.sort((a, b) => a.price - b.price);
  else if (sort === "price-high") list.sort((a, b) => b.price - a.price);
  else list.sort((a, b) => VERDICT_RANK[a.signal] - VERDICT_RANK[b.signal] || discountPct(b) - discountPct(a));
  return list;
}

export function filterDeals(deals, state) {
  const q = state.q.trim().toLowerCase();
  return deals.filter((d) => {
    if (q && !(d.title + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (state.minDiscount > 0 && discountPct(d) < state.minDiscount) return false;
    if (state.signal !== "All" && d.signal !== state.signal) return false;
    return true;
  });
}

export function checkedLabel(iso) {
  const d = new Date(iso);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const day = d.getUTCDate();
  const hour = String(d.getUTCHours()).padStart(2, "0");
  const min = String(d.getUTCMinutes()).padStart(2, "0");
  return `${months[d.getUTCMonth()]} ${day}, ${hour}:${min} UTC`;
}

export function statsOf(deals) {
  if (deals.length === 0) return { count: 0, avg: 0, saved: 0 };
  const avg = Math.round(deals.reduce((s, d) => s + discountPct(d), 0) / deals.length);
  const savedTotal = deals.reduce((s, d) => s + saved(d), 0);
  return { count: deals.length, avg, saved: Math.round(savedTotal) };
}
