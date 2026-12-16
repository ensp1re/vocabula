export const categories = [
  { name: 'Game feel', slug: 'game-feel', summary: 'How a game reacts to the player: timing, weight, and impact.' },
  { name: 'Interface', slug: 'interface', summary: 'How screens show options and help people find things.' },
  { name: 'Visual design', slug: 'visual-design', summary: 'How spacing, type, and color make a screen clear and easy to read.' },
  { name: 'Motion', slug: 'motion', summary: 'How things move on screen, and how the movement helps people follow along.' },
  { name: 'Responsiveness', slug: 'responsiveness', summary: 'How an app feels fast and keeps working when things go wrong.' },
  { name: 'Systems', slug: 'systems', summary: 'Rules that keep software correct when many things happen at once.' },
  { name: 'Performance', slug: 'performance', summary: 'How fast an app starts and answers, and how to make it faster.' },
  { name: 'Testing', slug: 'testing', summary: 'Ways to check that code works and keeps working.' },
  { name: 'Code design', slug: 'code-design', summary: 'How to shape code so whole kinds of bugs cannot happen.' },
  { name: 'Shipping', slug: 'shipping', summary: 'How to release changes safely and undo them fast.' },
] as const;

export type Category = (typeof categories)[number]['name'];
export type CategorySlug = (typeof categories)[number]['slug'];
