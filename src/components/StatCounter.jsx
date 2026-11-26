import React, { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

export function StatCounter({ value, suffix = '', textValue = '', label, isNumeric = true }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(isNumeric ? 0 : textValue);

  useEffect(() => {
    if (!isInView || !isNumeric) return;

    if (prefersReduced) {
      setDisplayValue(value);
      return;
    }

    let rafId;
    const duration = 1100;
    const startTime = performance.now();

    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * value));

      if (progress < 1) {
        rafId = requestAnimationFrame(animate);
      }
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, isNumeric, prefersReduced, value]);

  return (
    <div ref={ref} className="flex flex-col">
      <span className="font-serif text-3xl font-semibold tracking-tight text-gold-700 sm:text-4xl">
        {isNumeric ? `${displayValue}${suffix}` : textValue}
      </span>
      <span className="mt-1 text-sm font-medium text-ink-500">{label}</span>
    </div>
  );
}
