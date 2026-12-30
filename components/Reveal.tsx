import React, { useEffect, useRef, useState } from 'react';

type Direction = 'up' | 'down' | 'left' | 'right' | 'none';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
  threshold?: number;
  rootMargin?: string;
  duration?: number; // ms
  delay?: number; // ms
  distance?: number; // px
  direction?: Direction;
}

const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  as = 'div',
  threshold = 0.1,
  rootMargin = '0px',
  duration = 700,
  delay = 0,
  distance = 20,
  direction = 'up',
}) => {
  const ref = useRef<React.ComponentRef<'div'> | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new window.IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold, rootMargin]);

  const transformMap: Record<Direction, string> = {
    up: `translateY(${distance}px)`,
    down: `translateY(-${distance}px)`,
    left: `translateX(${distance}px)`,
    right: `translateX(-${distance}px)`,
    none: 'none',
  };

  const initialTransform = direction === 'none' ? 'none' : transformMap[direction];

  const style: React.CSSProperties = {
    transitionProperty: 'opacity, transform',
    transitionDuration: `${duration}ms`,
    transitionTimingFunction: 'cubic-bezier(0.2,0.8,0.2,1)',
    transitionDelay: `${delay}ms`,
    opacity: visible ? 1 : 0,
    transform: visible ? 'none' : initialTransform,
    willChange: 'transform, opacity',
  };

  const Component = as as React.ElementType;

  return (
    <Component
      ref={ref as React.Ref<React.ComponentRef<'div'>>}
      className={`${className} reveal-anim ${visible ? 'revealed' : ''}`}
      style={style}
    >
      {children}
    </Component>
  );
};

export default Reveal;
