import { Globals } from '@react-spring/web';

export function setupMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return;
  const query = window.matchMedia('(prefers-reduced-motion: reduce)');
  const apply = () => Globals.assign({ skipAnimation: query.matches });
  apply();
  query.addEventListener('change', apply);
}
