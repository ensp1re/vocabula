import type { Term } from '@word-for-it/vocabulary';
import { Icon, type IconName } from '../icons/Icon';

const icons: Record<Term['category'], IconName> = {
  'Game feel': 'gamepad',
  Interface: 'layout',
  'Visual design': 'palette',
  Motion: 'spline',
  Responsiveness: 'zap',
  Systems: 'network',
  Performance: 'gauge',
  Testing: 'flask',
  'Code design': 'braces',
  Shipping: 'rocket',
};

export function CategoryIcon({ category, size }: { category: Term['category']; size?: number }) {
  return <Icon name={icons[category]} size={size} />;
}
