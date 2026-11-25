import type { ReactNode } from 'react';
import { animated, config, useSpring } from '@react-spring/web';

export function PageFade({ children }: { children: ReactNode }) {
  const style = useSpring({ from: { opacity: 0 }, to: { opacity: 1 }, config: config.gentle });
  return <animated.div style={style}>{children}</animated.div>;
}
