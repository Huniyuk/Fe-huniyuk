import { useState } from 'react';
import { animated, easings, useInView, useSpring } from '@react-spring/web';

const defaultFormat = (n: number) => new Intl.NumberFormat('id-ID').format(n);

interface CountUpProps {
  value: number;
  format?: (n: number) => string;
  className?: string;
}

export function CountUp({ value, format = defaultFormat, className }: CountUpProps) {
  const [ref, inView] = useInView({ once: true });
  const [settledValue, setSettledValue] = useState<number | null>(null);
  const settled = settledValue === value;

  const { n } = useSpring({
    from: { n: 0 },
    to: { n: inView ? value : 0 },
    config: { duration: 400, easing: easings.easeOutCubic },
    onRest: () => {
      if (inView) setSettledValue(value);
    },
  });

  if (settled) {
    return (
      <span ref={ref} className={className}>
        {format(value)}
      </span>
    );
  }

  return (
    <span ref={ref} className={className} aria-label={format(value)}>
      <animated.span aria-hidden="true">{n.to((v) => format(Math.round(v)))}</animated.span>
    </span>
  );
}
