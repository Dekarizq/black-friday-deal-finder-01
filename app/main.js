// DealBeacon v2: a static Black Friday deal finder. Deals live in data.js;
// cross-store prices in compare.js; nothing is fetched over the network.
// Routes: #/ (the list, filters carried in the hash query) and #/deal/<id> (one deal).
// window.__shotReady is false while a page renders and true once it is on screen, so a screenshot
// script knows when to capture.

import { deals } from './data.js';
import { dealPage, listPage, missingPage } from './views.js';
import { dealScore, percentOff, saved } from './scores.js';

const app = document.getElementById('app');

const CATEGORIES = [...new Set(deals.map((d) => d.category))].sort();
const STORES = [...new Set(deals.map((d) => d.store))].sort();

function readState() {
  const hash = location.hash.replace(/^#\/?/, '');
  const [path, query] = hash.split('?');
  const params = new URLSearchParams(query || '');
  return {
    path: path || '',
    q: params.get('q') || '',
    cat: params.get('cat') || '',
    store: params.get('store') || '',
    min: Number(params.get('min') || 0),
    sort: params.get('sort') || 'score',
  };
}

function writeState(state) {
  const params = new URLSearchParams();
  if (state.q) params.set('q', state.q);
  if (state.cat) params.set('cat', state.cat);
  if (state.store) params.set('store', state.store);
  if (state.min) params.set('min', String(state.min));
  if (state.sort !== 'score') params.set('sort', state.sort);
  const qs = params.toString();
  history.replaceState(null, '', '#/' + (qs ? '?' + qs : ''));
}

function applyFilters(state) {
  const q = state.q.trim().toLowerCase();
  let shown = deals.filter((d) => {
    if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (state.cat && d.category !== state.cat) return false;
    if (state.store && d.store !== state.store) return false;
    if (state.min && percentOff(d) < state.min) return false;
    return true;
  });
  const sorts = {
    score: (a, b) => dealScore(b) - dealScore(a) || percentOff(b) - percentOff(a),
    discount: (a, b) => percentOff(b) - percentOff(a),
    saving: (a, b) => saved(b) - saved(a),
    'price-low': (a, b) => a.price - b.price,
    'price-high': (a, b) => b.price - a.price,
  };
  shown = shown.slice().sort(sorts[state.sort] || sorts.score);
  return shown;
}

function render() {
  window.__shotReady = false;
  const state = readState();
  const match = state.path.match(/^deal\/([^/]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | DealBeacon`;
    app.innerHTML = found ? dealPage(found) : missingPage();
  } else {
    document.title = 'DealBeacon — Black Friday & Cyber Monday Deal Finder';
    const shown = applyFilters(state);
    app.innerHTML = listPage(deals, shown, state, { categories: CATEGORIES, stores: STORES });
    const qInput = app.querySelector('#q');
    const storeSel = app.querySelector('#store');
    const sortSel = app.querySelector('#sort');
    qInput.addEventListener('input', () => {
      state.q = qInput.value;
      writeState(state);
      render();
      const again = app.querySelector('#q');
      again.focus();
      again.setSelectionRange(again.value.length, again.value.length);
    });
    storeSel.addEventListener('change', () => {
      state.store = storeSel.value;
      writeState(state);
      render();
    });
    sortSel.addEventListener('change', () => {
      state.sort = sortSel.value;
      writeState(state);
      render();
    });
    app.querySelectorAll('.chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        state.cat = chip.dataset.cat;
        writeState(state);
        render();
      });
    });
    app.querySelectorAll('.pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        state.min = Number(pill.dataset.min);
        writeState(state);
        render();
      });
    });
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
