import { animated, useInView, useSpring } from '@react-spring/web';

const defaultFormat = (n: number) => new Intl.NumberFormat('id-ID').format(n);

interface CountUpProps {
  value: number;
  format?: (n: number) => string;
  className?: string;
}

export function CountUp({ value, format = defaultFormat, className }: CountUpProps) {
  const [ref, inView] = useInView({ once: true });
  const { n } = useSpring({ n: inView ? value : 0, config: { tension: 110, friction: 26 } });
  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{format(value)}</span>
      <animated.span aria-hidden="true">{n.to((v) => format(Math.round(v)))}</animated.span>
    </span>
  );
}
