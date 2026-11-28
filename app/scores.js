// DealBeacon v2 — the Deal Score. One number, 0-100, so the best deals sort
// first and a shopper can compare at a glance. It is computed from the deal's
// own numbers only, and the formula is printed on the site:
//   55% of the discount percentage
// + 30% of the dollars saved, capped at $600 of saving
// + a verdict bonus: 15 for a REAL DEAL (lowest price seen), 7 for STRONG,
//   0 for ROUTINE.
// A deep cut on a cheap item and a huge saving on an expensive one can both
// score high; a routine sale never tops the board no matter its discount.

export function percentOff(d) {
  return Math.round((1 - d.price / d.was) * 100);
}

export function saved(d) {
  return Math.round(d.was - d.price);
}

const VERDICT_BONUS = { real: 15, strong: 7, routine: 0 };

export function dealScore(d) {
  const pct = percentOff(d);
  const saveShare = Math.min(saved(d), 600) / 600;
  const bonus = VERDICT_BONUS[d.verdict] ?? 0;
  return Math.min(100, Math.round(pct * 0.55 + saveShare * 100 * 0.3 + bonus));
}
