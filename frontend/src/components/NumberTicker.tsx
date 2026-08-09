import React, { useState, useEffect } from 'react';

interface NumberTickerProps {
  value: number;
  prefix?: string;
  isPositive?: boolean;
}

export default function NumberTicker({ value, prefix = "", isPositive = true }: NumberTickerProps) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    const duration = 1200; // The animation takes 1.2 seconds

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      // AAA Grade Easing: Starts fast, smoothly decelerates at the end (easeOutQuint)
      const easeOut = 1 - Math.pow(1 - progress, 5);
      
      setDisplayValue(value * easeOut);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setDisplayValue(value); // Snap to the exact final number
      }
    };

    requestAnimationFrame(animate);
  }, [value]);

  return (
    <span>
      {prefix}{isPositive && displayValue > 0 ? '+' : ''}${displayValue.toFixed(2)}
    </span>
  );
}