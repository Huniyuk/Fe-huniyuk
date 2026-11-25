import type { ReactNode } from 'react';
import { animated, easings, useSpring } from '@react-spring/web';

interface FloatProps {
  children: ReactNode;
  className?: string;
  distance?: number;
  duration?: number;
  delay?: number;
}

export function Float({ children, className, distance = 8, duration = 2800, delay = 0 }: FloatProps) {
  const { y } = useSpring({
    from: { y: 0 },
    to: { y: -distance },
    loop: { reverse: true },
    delay,
    config: { duration, easing: easings.easeInOutSine },
  });
  return (
    <animated.div className={className} style={{ transform: y.to((v) => `translateY(${v}px)`) }}>
      {children}
    </animated.div>
  );
}
