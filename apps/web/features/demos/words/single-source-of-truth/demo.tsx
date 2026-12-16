'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const RESET = 5600;
const REMOVE = 1600; // the user removes the last item on the cart page
const UPDATE = 2000;
const RESULT = 3200;
const ITEMS = ['Shirt', 'Mug', 'Cap'];

const Check = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 12.5l4.5 4.5L19 7" />
  </svg>
);
const Cross = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
const CartIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <circle cx="9" cy="20" r="1" />
    <circle cx="18" cy="20" r="1" />
    <path d="M3 3h2l2.4 12.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6" />
  </svg>
);

function Demo({ shared }: { shared: boolean }) {
  const { t } = useLoop(LOOP);
  const live = t < RESET;
  const removed = live && t >= REMOVE;
  const updated = live && t >= UPDATE;
  const page = updated ? 2 : 3;
  const header = shared ? page : 3; // Before: the header keeps its own copy
  const tag = shared ? 'store' : 'copy';

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.top}>
          <span className={s.title}>Shop</span>
          <span className={s.cart}>
            <b className={s.tag}>{tag}</b>
            <CartIcon />
            <b className={s.badge}>{header}</b>
          </span>
        </div>
        {ITEMS.map((name, i) => (
          <div key={name} className={`${s.item} ${removed && i === 2 ? s.gone : ''}`}>
            {name}
          </div>
        ))}
        <div className={s.foot}>
          <span>Items in cart</span>
          <span className={s.page}>
            <b className={s.tag}>{tag}</b>
            <b className={s.count}>{page}</b>
          </span>
        </div>
      </div>

      <div className={`${s.out} ${live && t >= RESULT ? s.in : ''} ${shared ? s.good : s.bad}`}>
        {shared ? <Check /> : <Cross />}
        {shared ? 'Header and page both say 2' : 'Header says 3, page says 2'}
      </div>
    </div>
  );
}

export const Before = () => <Demo shared={false} />;
export const After = () => <Demo shared />;
