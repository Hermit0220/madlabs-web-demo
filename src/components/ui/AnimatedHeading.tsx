import React, { useEffect, useRef } from 'react';
import { animate, splitText, stagger } from 'animejs';
import { useInView } from 'framer-motion';

interface AnimatedHeadingProps {
   children: React.ReactNode;
   as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'div' | 'p';
   className?: string;
}

const AnimatedHeading: React.FC<AnimatedHeadingProps> = ({ children, as = 'h2', className }) => {
   // `as` is a union of intrinsic tags, so JSX would narrow the ref to one concrete
   // element type. Widening keeps a single HTMLElement ref valid for every tag.
   const Component = as as React.ElementType;
   const textRef = useRef<HTMLElement>(null);
   const isInView = useInView(textRef, { once: true, amount: 0.2 });

   useEffect(() => {
      if (!textRef.current || !isInView) return;

      // Initialize splitText only when in view
      const split = splitText(textRef.current, { words: { wrap: 'clip' } });

      // Add the animation effect which handles resizes and reverts automatically
      split.addEffect(({ words }) => {
         animate(words, {
            y: [{ from: '100%', to: '0%' }],
            opacity: { from: 0, to: 1 },
            duration: 800,
            ease: 'out(3)', // Custom ease as in documentation
            delay: stagger(50, { start: 100 }), // Slight delay to stagger words
         });
      });

      // Cleanup
      return () => {
         split.revert();
      };
   }, [children, isInView]);

   return (
      <Component ref={textRef} className={className} style={{ opacity: isInView ? 1 : 0 }}>
         {children}
      </Component>
   );
};

export default AnimatedHeading;
