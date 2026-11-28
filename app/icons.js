// DealBeacon v2 — original category icons. Each icon is a small inline SVG drawn
// for this site (simple geometric shapes, one stroke colour, no brand art, no
// copied images). A card shows its category's icon in a tinted tile so a shopper
// can scan the grid by category at a glance, and so the screenshots read as a
// designed deal finder instead of a wall of text.

const ICONS = {
  Audio:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 14a8 8 0 0 1 16 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="3" y="13" width="4" height="7" rx="2" fill="currentColor"/><rect x="17" y="13" width="4" height="7" rx="2" fill="currentColor"/></svg>',
  Tech:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M2 19h20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  Gaming:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 8h10a5 5 0 0 1 5 5v1a3 3 0 0 1-5.4 1.8L15 14H9l-1.6 1.8A3 3 0 0 1 2 14v-1a5 5 0 0 1 5-5Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8 11v2M7 12h2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="15.5" cy="11" r="1.1" fill="currentColor"/><circle cx="18" cy="13" r="1.1" fill="currentColor"/></svg>',
  Home:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11 12 4l8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  Kitchen:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16a8 8 0 0 1-16 0Z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 12V6a4 4 0 0 1 8 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  'Smart Home':
    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="13" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="9.5" cy="13" r="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 10l5-2v10l-5-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  Beauty:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9a5 5 0 0 1 5-5h6a3 3 0 0 1 0 6h-6a5 5 0 0 0-5 5Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M15 10l2 5-2 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  Fashion:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 16v-2l4-1 3-5c1-1.6 2.6-2 4-1l5 3c1.4.8 2 2 2 3.5V16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  Fitness:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 8v4l3 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M9 6 10 3h4l1 3M9 18l1 3h4l1-3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  Toys:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="9" width="16" height="9" rx="1" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 9V6h3v3M13 9V6h3v3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 13h6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  Automotive:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13l2-5a2 2 0 0 1 1.9-1.3h8.2A2 2 0 0 1 18 8l2 5v5a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H6v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="8" cy="14.5" r="1.6" fill="currentColor"/><circle cx="16" cy="14.5" r="1.6" fill="currentColor"/></svg>',
  Tools:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 6.5a4 4 0 0 1 5.6-3.6l-3 3 1.4 2.6 2.6 1.4 3-3a4 4 0 0 1-5.6 5.6L8 20l-4-1-1-4 7.5-8.5Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  Tablets:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M11 17.5h2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
};

export function categoryIcon(category) {
  return ICONS[category] || ICONS.Tech;
}
