import React, { useEffect, useRef, useState } from 'react';
import { useInView, useMotionValue, useSpring } from 'framer-motion';

interface CountUpProps {
  to: number;
  from?: number;
  direction?: 'up' | 'down';
  delay?: number;
  duration?: number;
  className?: string;
  startWhen?: boolean;
  separator?: string;
  onStart?: () => void;
  onEnd?: () => void;
}

export const CountUp: React.FC<CountUpProps> = ({
  to,
  from = 0,
  direction = 'up',
  delay = 0,
  duration = 2,
  className = '',
  startWhen = true,
  separator = '',
  onStart,
  onEnd,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  
  const initialValue = direction === 'up' ? from : to;
  const targetValue = direction === 'up' ? to : from;
  
  const motionValue = useMotionValue(initialValue);
  const springValue = useSpring(motionValue, {
    damping: 20 + 40 / duration,
    stiffness: 100 / duration,
  });
  
  const formatNumber = React.useCallback((num: number) => {
    return new Intl.NumberFormat('en-US', {
      useGrouping: !!separator,
    })
      .format(num)
      .replace(/,/g, separator);
  }, [separator]);
  
  const [displayValue, setDisplayValue] = useState<string>(formatNumber(initialValue));

  useEffect(() => {
    if (inView && startWhen) {
      onStart?.();
      const timeoutId = setTimeout(() => {
        motionValue.set(targetValue);
      }, delay * 1000);
      return () => clearTimeout(timeoutId);
    }
  }, [inView, startWhen, motionValue, targetValue, delay, onStart]);

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      const rounded = Math.round(latest);
      setDisplayValue(formatNumber(rounded));
      
      if (rounded === targetValue) {
        onEnd?.();
      }
    });
    return () => unsubscribe();
  }, [springValue, targetValue, onEnd, formatNumber]);

  return (
    <span ref={ref} className={className}>
      {displayValue}
    </span>
  );
};

export default CountUp;

