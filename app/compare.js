// DealBeacon v2 — same product, best price wins. Each row is one product sold
// at two or more named stores, with the sale price at each store as checked on
// 28 November 2026 and the source that showed it. Only prices a named store or
// roundup actually showed are listed; a store whose price could not be verified
// is left out, never guessed. The site's "Best price wins" section and each
// deal's detail page read this file.

export const comparisons = [
  {
    dealId: 'airpods-pro-3',
    product: 'Apple AirPods Pro 3',
    note: 'Usual price $249. Best Buy listed $149.99 in one roundup and $170 in another, so it is left out — check at checkout.',
    prices: [
      { store: 'Amazon', price: 149, source: 'CNN Underscored, 26 Nov 2026' },
      { store: 'Walmart', price: 149, source: 'CNN Underscored; Mashable' },
      { store: 'Apple', price: 249, source: 'Apple: no price cut, $50 gift card with purchase 27–30 Nov' },
    ],
  },
  {
    dealId: 'sony-xm6',
    product: 'Sony WH-1000XM6 over-ear headphones',
    note: 'Usual price $449.99–$459.99. All three stores dropped from $378 to $348 during Black Friday week.',
    prices: [
      { store: 'Amazon', price: 348, source: 'CNN Underscored, 27 Nov 2026' },
      { store: 'Best Buy', price: 348, source: 'CNN Underscored, 27 Nov 2026' },
      { store: 'Sony', price: 348, source: 'CNN Underscored, 27 Nov 2026' },
    ],
  },
  {
    dealId: 'nest-thermostat',
    product: 'Google Nest Thermostat (2020)',
    note: 'Usual price $129.99. Same $89.99 everywhere — buy wherever is easiest; the sale runs to 2 Dec.',
    prices: [
      { store: 'Google Store', price: 89.99, source: '9to5Google, 27 Nov 2026' },
      { store: 'Amazon', price: 89.99, source: '9to5Google, 27 Nov 2026' },
      { store: 'Best Buy', price: 89.99, source: 'Best Buy product page' },
    ],
  },
  {
    dealId: 'switch-2-bundle',
    product: 'Nintendo Switch 2 + Mario Kart World Bundle',
    note: 'Usual price $549.99. Bundle = console + Mario Kart World (digital) + 3 months Nintendo Switch Online; offer runs 22 Nov–5 Dec, while supplies last.',
    prices: [
      { store: 'Amazon', price: 499, source: 'The Shortcut, checked 27 Nov 2026' },
      { store: 'Walmart', price: 499, source: 'TweakTown, 27 Nov 2026' },
      { store: 'Best Buy', price: 499.99, source: 'The Shortcut' },
      { store: 'Target', price: 499.99, source: 'The Shortcut (store pickup)' },
    ],
  },
];
