// Turns deals into HTML: the deal cards on the list, and the full detail
// page for one deal. Every card shows the product, store, sale price,
// usual price, discount, verdict, evidence, check time, source and a link
// to the store — nothing a shopper needs is hidden behind a click.

import { discountPct, saved, money, checkedLabel } from "./filters.js";
import { iconFor, badgeFor } from "./icons.js";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function cardHtml(deal) {
  const pct = discountPct(deal);
  const badge = badgeFor(deal.signal);
  return `
<article class="card" data-id="${deal.id}">
  <a class="card-link" href="#/deal/${deal.id}" aria-label="${esc(deal.title)} — details">
    <div class="card-top">
      <span class="thumb">${iconFor(deal.category)}</span>
      <span class="badge ${badge.cls}">${badge.label}</span>
    </div>
    <div class="card-cat">${esc(deal.category)} · ${esc(deal.store)}</div>
    <h3 class="card-title">${esc(deal.title)}</h3>
    <div class="card-prices">
      <span class="price">${money(deal.price)}</span>
      <span class="was">${money(deal.was)}</span>
      <span class="pct">−${pct}%</span>
    </div>
    <div class="card-save">You save ${money(saved(deal))}</div>
    <p class="card-evidence">${esc(deal.evidence)}</p>
    <div class="card-meta">Checked ${checkedLabel(deal.checked)} · ${esc(deal.source)}</div>
  </a>
  <a class="store-btn" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} ↗</a>
</article>`;
}

export function listHtml(deals) {
  if (deals.length === 0) {
    return `<div class="empty"><p>No deals match those filters.</p><p>Try clearing the search or lowering the minimum discount.</p></div>`;
  }
  return deals.map(cardHtml).join("\n");
}

export function detailHtml(deal, similar) {
  const pct = discountPct(deal);
  const badge = badgeFor(deal.signal);
  const rows = similar
    .map(
      (d) =>
        `<a class="sim" href="#/deal/${d.id}"><span class="sim-thumb">${iconFor(d.category)}</span><span class="sim-body"><span class="sim-title">${esc(d.title)}</span><span class="sim-price">${money(d.price)} <s>${money(d.was)}</s> · −${discountPct(d)}%</span></span></a>`,
    )
    .join("\n");
  return `
<div class="detail">
  <a class="back" href="#/">← All deals</a>
  <div class="detail-grid">
    <div class="detail-visual">
      <span class="big-thumb">${iconFor(deal.category)}</span>
      <span class="badge ${badge.cls}">${badge.label}</span>
    </div>
    <div class="detail-body">
      <div class="card-cat">${esc(deal.category)} · ${esc(deal.store)}</div>
      <h2>${esc(deal.title)}</h2>
      <div class="detail-prices">
        <span class="price big">${money(deal.price)}</span>
        <span class="was big">${money(deal.was)}</span>
        <span class="pct big">−${pct}%</span>
      </div>
      <div class="card-save">You save ${money(saved(deal))} off the usual price</div>
      <h3>Is it really a deal?</h3>
      <p class="verdict-text">${esc(deal.evidence)}</p>
      <dl class="facts">
        <div><dt>Store</dt><dd>${esc(deal.store)}</dd></div>
        <div><dt>Price checked</dt><dd>${checkedLabel(deal.checked)}</dd></div>
        <div><dt>Where it was read</dt><dd>${esc(deal.source)}</dd></div>
        <div><dt>Discount</dt><dd>−${pct}% (${money(deal.price)} vs ${money(deal.was)})</dd></div>
      </dl>
      <a class="store-btn large" href="${esc(deal.url)}" target="_blank" rel="noopener">View this deal at ${esc(deal.store)} ↗</a>
      <p class="fineprint">Prices move fast on Black Friday — check the price at checkout before you buy. The link opens the store's own listing for this product.</p>
    </div>
  </div>
  <h3 class="sim-head">More ${esc(deal.category)} deals</h3>
  <div class="sim-list">${rows}</div>
</div>`;
}
