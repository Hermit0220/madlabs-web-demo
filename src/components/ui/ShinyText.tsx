import React from 'react';
import './ShinyText.css';

export interface ShinyTextProps {
  text?: string;
  children?: React.ReactNode;
  disabled?: boolean;
  speed?: number;
  className?: string;
  color?: string;
  shineColor?: string;
  spread?: number;
  direction?: 'left' | 'right';
  yoyo?: boolean;
  pauseOnHover?: boolean;
  delay?: number;
  style?: React.CSSProperties;
}

export const ShinyText: React.FC<ShinyTextProps> = ({
  text,
  children,
  disabled = false,
  speed = 2,
  className = '',
  color = '#b5b5b5',
  shineColor = '#ffffff',
  spread = 2000,
  direction = 'left',
  yoyo = false,
  pauseOnHover = false,
  delay = 0,
  style = {},
}) => {
  const content = children !== undefined ? children : text;

  if (disabled) {
    return (
      <span className={`shiny-text disabled ${className}`} style={{ color, ...style }}>
        {content}
      </span>
    );
  }

  const animationDirection = yoyo ? 'alternate' : 'normal';

  return (
    <span
      className={`shiny-text ${direction === 'right' ? 'shine-right' : 'shine-left'} ${pauseOnHover ? 'pause-on-hover' : ''} ${className}`}
      style={{
        '--shiny-color': color,
        '--shiny-shine-color': shineColor,
        '--shiny-speed': `${speed}s`,
        '--shiny-delay': `${delay}s`,
        '--shiny-spread': `${spread}deg`,
        '--shiny-direction': animationDirection,
        ...style,
      } as React.CSSProperties}
    >
      {content}
    </span>
  );
};

export default ShinyText;
