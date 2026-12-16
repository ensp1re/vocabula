export const categories = [
  { name: 'Game feel', slug: 'game-feel', summary: 'How a game reacts to the player: timing, weight, and impact.' },
  { name: 'Interface', slug: 'interface', summary: 'How screens show options and help people find things.' },
  { name: 'Responsiveness', slug: 'responsiveness', summary: 'How an app feels fast and keeps working when things go wrong.' },
  { name: 'Systems', slug: 'systems', summary: 'Rules that keep software correct when many things happen at once.' },
] as const;

export type Category = (typeof categories)[number]['name'];
export type CategorySlug = (typeof categories)[number]['slug'];
