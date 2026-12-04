import React, { useMemo } from 'react';
import './GradientText.css';

interface GradientTextProps {
  children: React.ReactNode;
  colors?: string[];
  animationSpeed?: number;
  showBorder?: boolean;
  className?: string;
}

export const GradientText: React.FC<GradientTextProps> = ({
  children,
  colors = ['#711ec1', '#FF9FFC', '#a855f7'],
  animationSpeed = 8,
  showBorder = false,
  className = '',
}) => {
  const gradientStyle = useMemo(() => {
    // Add the first color to the end for a seamless loop
    const gradientColors = [...colors, colors[0]].join(', ');
    return {
      backgroundImage: `linear-gradient(to right, ${gradientColors})`,
      animationDuration: `${animationSpeed}s`,
    };
  }, [colors, animationSpeed]);

  return (
    <div className={`gradient-text-wrapper ${showBorder ? 'has-border' : ''} ${className}`}>
      {showBorder && (
        <div 
          className="gradient-text-border"
          style={gradientStyle}
        />
      )}
      <span 
        className="gradient-text-content"
        style={gradientStyle}
      >
        {children}
      </span>
    </div>
  );
};

export default GradientText;

