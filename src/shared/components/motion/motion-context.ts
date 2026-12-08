import { createContext, useContext } from 'react';

export const MotionGroupContext = createContext<boolean | null>(null);

export const useMotionGroup = () => useContext(MotionGroupContext);

export const VIEW_OPTIONS = { once: true, rootMargin: '0px 0px 80px 0px', amount: 0 } as const;
