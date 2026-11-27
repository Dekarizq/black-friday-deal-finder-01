// HTML for DealBeacon, built from the deal data. Every value is escaped before it goes into the page.

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${Number(n).toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
const saved = (d) => d.was - d.price;
const checkedAt = (iso) =>
  new Date(iso).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Jakarta' }) + ' WIB';

const VERDICT = {
  real: ['real', 'REAL DEAL — lowest price seen'],
  strong: ['strong', 'STRONG DEAL — big cut, worth it'],
  routine: ['routine', 'ROUTINE SALE — small cut, seen cheaper'],
};

export function dealCard(d) {
  const [cls, label] = VERDICT[d.verdict] || VERDICT.strong;
  return `<article class="card">
  <div class="meta"><span class="cat">${escape(d.category)}</span><span class="store">${escape(d.store)}</span></div>
  <h2><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h2>
  <div class="prices"><span class="sale">${usd(d.price)}</span><span class="was">${usd(d.was)}</span><span class="off">${percentOff(d)}% OFF</span></div>
  <div class="save">You save ${usd(saved(d))}</div>
  <div class="verdict ${cls}">${label}</div>
  <p class="checked">Checked ${checkedAt(d.checked)} &middot; read in ${escape(d.source)}</p>
  <a class="storebtn" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} &rarr;</a>
</article>`;
}

export function listPage(all, shown, state, facets) {
  const cats = facets.categories;
  const stores = facets.stores;
  const chip = (c) =>
    `<button class="chip" data-cat="${escape(c)}" aria-pressed="${state.cat === c ? 'true' : 'false'}">${escape(c)}</button>`;
  const pill = (min, label) =>
    `<button class="pill" data-min="${min}" aria-pressed="${state.min === min ? 'true' : 'false'}">${label}</button>`;
  const sortOpts = [
    ['discount', 'Biggest discount first'],
    ['saving', 'Biggest saving ($) first'],
    ['price-low', 'Lowest price first'],
    ['price-high', 'Highest price first'],
  ]
    .map(([v, l]) => `<option value="${v}"${state.sort === v ? ' selected' : ''}>${l}</option>`)
    .join('');
  const storeOpts = [''].concat(stores)
    .map((s) => `<option value="${escape(s)}"${state.store === s ? ' selected' : ''}>${s === '' ? 'All stores' : escape(s)}</option>`)
    .join('');
  const cards = shown.map(dealCard).join('');
  const realCount = all.filter((d) => d.verdict === 'real').length;
  const best = all.reduce((a, b) => (percentOff(b) > percentOff(a) ? b : a), all[0]);
  const avgOff = Math.round(all.reduce((s, d) => s + percentOff(d), 0) / all.length);
  return `<section class="hero">
  <h1>Black Friday deals, checked for real</h1>
  <p>${all.length} deals at ${stores.length} stores &mdash; sale price, usual price and check time on every one, with an honest verdict on whether it is really a deal. Usual price is the store's list price before the sale.</p>
  <div class="stats">
    <div class="stat"><b>${all.length}</b><span>deals checked</span></div>
    <div class="stat"><b>${realCount}</b><span>real deals</span></div>
    <div class="stat"><b>${avgOff}%</b><span>average discount</span></div>
    <div class="stat"><b>${best ? percentOff(best) + '%' : ''}</b><span>biggest cut</span></div>
  </div>
</section>
<section class="controls" aria-label="Search and filters">
  <div class="searchrow">
    <input type="search" id="q" placeholder="Search deals — try &quot;airpods&quot;, &quot;dyson&quot;, &quot;lego&quot;&hellip;" value="${escape(state.q)}" aria-label="Search deals">
    <select id="store" aria-label="Filter by store">${storeOpts}</select>
    <select id="sort" aria-label="Sort deals">${sortOpts}</select>
  </div>
  <div class="chips" role="group" aria-label="Filter by category">
    <button class="chip" data-cat="" aria-pressed="${state.cat === '' ? 'true' : 'false'}">All categories</button>
    ${cats.map(chip).join('')}
  </div>
  <div class="pills" role="group" aria-label="Filter by discount">
    <span class="lbl">Discount:</span>
    ${pill(0, 'Any discount')}${pill(30, '30% off or more')}${pill(50, '50% off or more')}
  </div>
</section>
<p class="countline">Showing <b>${shown.length}</b> of <b>${all.length}</b> deals${state.q ? ` for &ldquo;${escape(state.q)}&rdquo;` : ''}${state.cat ? ` in ${escape(state.cat)}` : ''}${state.store ? ` at ${escape(state.store)}` : ''}${state.min ? `, ${state.min}% off or more` : ''}.</p>
${shown.length ? `<div class="grid">${cards}</div>` : '<div class="empty"><p><b>No deal matches.</b></p><p>Try a different search word, or clear a filter.</p></div>'}`;
}

export function dealPage(d) {
  const [cls, label] = VERDICT[d.verdict] || VERDICT.strong;
  return `<section class="detail">
  <p><a class="back" href="#/">&larr; All deals</a></p>
  <div class="meta"><span class="cat">${escape(d.category)}</span><span class="store">${escape(d.store)}</span></div>
  <h1>${escape(d.title)}</h1>
  <div class="prices"><span class="sale">${usd(d.price)}</span><span class="was">${usd(d.was)}</span><span class="off">${percentOff(d)}% OFF</span></div>
  <p class="save">You save ${usd(saved(d))} off the usual price.</p>
  <div class="verdict ${cls}">${label}</div>
  <dl>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Sale price</dt><dd>${usd(d.price)}</dd>
    <dt>Usual price</dt><dd>${usd(d.was)}</dd>
    <dt>Discount</dt><dd>${percentOff(d)}% off &mdash; save ${usd(saved(d))}</dd>
    <dt>Checked</dt><dd>${checkedAt(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  <p class="why"><b>Why this verdict:</b> ${escape(d.why)}</p>
  <p><a class="storebtn" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} &rarr;</a></p>
</section>`;
}

export function missingPage() {
  return `<section class="detail"><h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p></section>`;
}
