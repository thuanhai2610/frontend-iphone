
'use client'

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';

interface PageTransitionOptions {
  duration?: number; 
  easing?: string; 
  fadeOut?: boolean;
  slideDirection?: 'left' | 'right' | 'up' | 'down' | 'none';
}

interface PageTransitionState {
  isTransitioning: boolean;
  direction: string;
  isVisible: boolean;
}

export const usePageTransition = (options: PageTransitionOptions = {}) => {
  const {
    duration = 300,
    easing = 'ease-in-out',
    fadeOut = true,
    slideDirection = 'right',
  } = options;

  const router = useRouter();          
  const pathname = usePathname();     

  const [transitionState, setTransitionState] = useState<PageTransitionState>({
    isTransitioning: false,
    direction: '',
    isVisible: true,
  });

  useEffect(() => {
    setTransitionState({
      isTransitioning: false,
      direction: '',
      isVisible: true,
    });
  }, [pathname]);

  const getTransitionClasses = () => {
    const baseClasses = `transition-all duration-${duration} ${easing}`;
    const fadeClasses = fadeOut
      ? transitionState.isVisible
        ? 'opacity-100'
        : 'opacity-0'
      : 'opacity-100';

    let slideClasses = 'translate-x-0 translate-y-0';
    if (transitionState.isTransitioning) {
      switch (slideDirection) {
        case 'left':
          slideClasses = 'translate-x-full';
          break;
        case 'right':
          slideClasses = '-translate-x-full';
          break;
        case 'up':
          slideClasses = 'translate-y-full';
          break;
        case 'down':
          slideClasses = '-translate-y-full';
          break;
      }
    }

    return `${baseClasses} ${fadeClasses} ${slideClasses}`;
  };

  const transitionTo = async (url: string) => {
    setTransitionState({
      isTransitioning: true,
      direction: '',
      isVisible: false,
    });

    
    await new Promise(resolve => setTimeout(resolve, duration));

    router.push(url);

    
    setTransitionState({
      isTransitioning: false,
      direction: '',
      isVisible: true,
    });
  };

  return {
    isTransitioning: transitionState.isTransitioning,
    isVisible: transitionState.isVisible,
    transitionClasses: getTransitionClasses(),
    transitionTo,
    fadeIn: () => setTransitionState(prev => ({ ...prev, isVisible: true })),
    fadeOut: () => setTransitionState(prev => ({ ...prev, isVisible: false })),
  };
};
