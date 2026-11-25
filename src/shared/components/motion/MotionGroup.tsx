import type { ComponentPropsWithoutRef } from 'react';
import { useInView } from '@react-spring/web';
import { MotionGroupContext, VIEW_OPTIONS } from '@/shared/components/motion/motion-context';

type GroupTag = 'div' | 'ul' | 'ol' | 'section' | 'dl';

type MotionGroupProps = ComponentPropsWithoutRef<'div'> & { as?: GroupTag };

export function MotionGroup({ as = 'div', children, ...rest }: MotionGroupProps) {
  const [ref, inView] = useInView(VIEW_OPTIONS);
  const Tag = as as 'div';
  return (
    <MotionGroupContext.Provider value={inView}>
      <Tag ref={ref} {...rest}>
        {children}
      </Tag>
    </MotionGroupContext.Provider>
  );
}
