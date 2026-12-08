import type { ComponentPropsWithoutRef, PointerEvent } from 'react';
import { animated, config, to, useInView, useSpring } from '@react-spring/web';
import { VIEW_OPTIONS, useMotionGroup } from '@/shared/components/motion/motion-context';

const ELEMENTS = {
  div: animated.div,
  li: animated.li,
  article: animated.article,
  section: animated.section,
  aside: animated.aside,
} as const;

type MotionItemProps = Omit<ComponentPropsWithoutRef<'div'>, 'style'> & {
  as?: keyof typeof ELEMENTS;
  index?: number;
  hover?: boolean;
  distance?: number;
  immediate?: boolean;
};

const STEP_MS = 70;
const MAX_STEPS = 8;
const MAX_TILT_DEG = 8;
const EDGE_SHIFT_PX = 16;
const LIFT_PX = 6;
const REST = { y: 0, scale: 1, rx: 0, ry: 0 };

const toDeg = (rad: number) => (rad * 180) / Math.PI;
const tiltLimit = (size: number) => Math.min(MAX_TILT_DEG, toDeg(Math.atan(EDGE_SHIFT_PX / Math.max(size / 2, 1))));

function compose(enterY: number, y: number, s: number, rx: number, ry: number) {
  if (enterY === 0 && y === 0 && s === 1 && rx === 0 && ry === 0) return 'none';
  return `perspective(1000px) translate3d(0, ${enterY + y}px, 0) rotateX(${rx}deg) rotateY(${ry}deg) scale(${s})`;
}

export function MotionItem({ as = 'div', index = 0, hover = false, distance = 24, immediate = false, children, ...rest }: MotionItemProps) {
  const group = useMotionGroup();
  const [ref, selfInView] = useInView(VIEW_OPTIONS);
  const visible = immediate || (group ?? selfInView);

  const enter = useSpring({
    opacity: visible ? 1 : 0,
    y: visible ? 0 : distance,
    delay: visible ? Math.min(index, MAX_STEPS) * STEP_MS : 0,
    config: config.gentle,
  });
  const [lift, liftApi] = useSpring(() => ({ ...REST, config: { tension: 300, friction: 20 } }));

  const raise = (el: HTMLElement) => {
    const { width } = el.getBoundingClientRect();
    liftApi.start({ y: -LIFT_PX, scale: 1 + Math.min(0.015, 8 / Math.max(width, 1)) });
  };

  const follow = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    liftApi.start({ rx: py * 2 * tiltLimit(r.height), ry: -px * 2 * tiltLimit(r.width) });
  };

  const settle = () => liftApi.start(REST);

  const handlers = hover
    ? {
        onPointerEnter: (e: PointerEvent<HTMLDivElement>) => raise(e.currentTarget),
        onPointerMove: follow,
        onPointerLeave: settle,
        onFocus: (e: { currentTarget: HTMLElement }) => raise(e.currentTarget),
        onBlur: settle,
      }
    : {};

  const El = ELEMENTS[as] as typeof animated.div;
  return (
    <El
      ref={group === null ? ref : undefined}
      style={{
        opacity: enter.opacity,
        transform: to([enter.y, lift.y, lift.scale, lift.rx, lift.ry], compose),
        willChange: hover ? 'transform' : undefined,
      }}
      {...handlers}
      {...rest}
    >
      {children}
    </El>
  );
}
