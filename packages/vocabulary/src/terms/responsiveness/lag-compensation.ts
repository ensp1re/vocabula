import type { Term } from '../../types/term.ts';

export default {
  slug: 'lag-compensation',
  term: 'Lag compensation',
  category: 'Responsiveness',
  definition:
    'The server moves other players back to where they were on the shooter’s screen when the shot was fired, then checks the hit. A shot that looked right on screen counts, even with ping.',
  prompt: {
    before: 'Players with high ping miss shots that looked like hits. Fix the hit check.',
    after:
      'Add lag compensation to the shooting code. The server keeps the last 200 ms of positions. When a shot arrives from a player with 120 ms ping, it rewinds the targets by 120 ms, checks the hit there, then restores them. Never rewind more than 200 ms.',
  },
  effect:
    'The AI keeps a short history of positions on the server and checks each shot against the past. It also limits how far back it goes, so high ping cannot be abused.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
