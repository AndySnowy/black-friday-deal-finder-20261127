// DealBeacon's wiring: toolbar state, hash routes (#/ for the list,
// #/deal/<id> for one deal), and the live search / filter / sort that
// re-renders the grid on every change.

import { DEALS, CATEGORIES, STORES, CHECKED_AT } from "./deals.js";
import { filterDeals, sortDeals, statsOf, checkedLabel } from "./filters.js";
import { listHtml, detailHtml } from "./render.js";

const state = { q: "", category: "All", store: "All", minDiscount: 0, signal: "All", sort: "best" };

const $ = (id) => document.getElementById(id);
const grid = $("grid");
const countLine = $("count-line");
const detail = $("detail");
const listView = $("list-view");

function option(value, label, current) {
  return `<option value="${value}"${value === current ? " selected" : ""}>${label}</option>`;
}

function renderToolbar() {
  $("search").value = state.q;
  const chips = ["All", ...CATEGORIES]
    .map((c) => `<button type="button" class="chip${c === state.category ? " on" : ""}" data-cat="${c}">${c}</button>`)
    .join("");
  $("chips").innerHTML = chips;
  $("store-filter").innerHTML =
    option("All", "All stores", state.store) + STORES.map((s) => option(s, s, state.store)).join("");
  $("discount-filter").innerHTML =
    option("0", "Any discount", String(state.minDiscount)) +
    [20, 40, 50, 60].map((n) => option(String(n), `${n}% off or more`, String(state.minDiscount))).join("");
  $("signal-filter").innerHTML =
    option("All", "Any verdict", state.signal) +
    option("new-low", "New lows only", state.signal) +
    option("strong", "Strong deals", state.signal) +
    option("gift-card", "Gift-card plays", state.signal) +
    option("routine", "Routine sales", state.signal);
  $("sort").innerHTML =
    option("best", "Best verdict first", state.sort) +
    option("discount", "Biggest discount %", state.sort) +
    option("saved", "Biggest $ saving", state.sort) +
    option("price-low", "Lowest price", state.sort) +
    option("price-high", "Highest price", state.sort);
}

function renderList() {
  const shown = sortDeals(filterDeals(DEALS, state), state.sort);
  const stats = statsOf(DEALS);
  grid.innerHTML = listHtml(shown);
  const shownStats = statsOf(shown);
  countLine.textContent =
    shown.length === DEALS.length
      ? `${stats.count} deals · average ${stats.avg}% off · $${stats.saved.toLocaleString("en-US")} total savings`
      : `Showing ${shown.length} of ${stats.count} deals · average ${shownStats.avg}% off in this view`;
}

function renderRoute() {
  const hash = location.hash || "#/";
  const match = hash.match(/^#\/deal\/([\w-]+)$/);
  if (match) {
    const deal = DEALS.find((d) => d.id === match[1]);
    if (deal) {
      const similar = DEALS.filter((d) => d.category === deal.category && d.id !== deal.id).slice(0, 4);
      detail.innerHTML = detailHtml(deal, similar.length ? similar : DEALS.filter((d) => d.id !== deal.id).slice(0, 4));
      detail.hidden = false;
      listView.hidden = true;
      window.scrollTo(0, 0);
      return;
    }
  }
  detail.hidden = true;
  detail.innerHTML = "";
  listView.hidden = false;
  renderList();
}

$("search").addEventListener("input", (e) => {
  state.q = e.target.value;
  renderList();
});
$("chips").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-cat]");
  if (!btn) return;
  state.category = btn.dataset.cat;
  renderToolbar();
  renderList();
});
$("store-filter").addEventListener("change", (e) => {
  state.store = e.target.value;
  renderList();
});
$("discount-filter").addEventListener("change", (e) => {
  state.minDiscount = Number(e.target.value);
  renderList();
});
$("signal-filter").addEventListener("change", (e) => {
  state.signal = e.target.value;
  renderList();
});
$("sort").addEventListener("change", (e) => {
  state.sort = e.target.value;
  renderList();
});
$("clear-filters").addEventListener("click", () => {
  Object.assign(state, { q: "", category: "All", store: "All", minDiscount: 0, signal: "All", sort: "best" });
  renderToolbar();
  renderList();
});

$("checked-note").textContent = `All ${DEALS.length} prices checked ${checkedLabel(CHECKED_AT)} (Black Friday, 27 Nov 2026). Each deal's card names where its price was read.`;

window.addEventListener("hashchange", renderRoute);
renderToolbar();
renderRoute();
