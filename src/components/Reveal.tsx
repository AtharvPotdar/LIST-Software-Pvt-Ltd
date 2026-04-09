import React, { useState, useEffect, useRef } from 'react';

interface RevealProps {
  children: React.ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right' | 'zoom' | 'fade';
  delay?: number;
  className?: string;
  duration?: number;
}

export const Reveal: React.FC<RevealProps> = ({ 
  children, 
  direction = 'up', 
  delay = 0, 
  className = '', 
  duration = 1000 
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const getTransform = () => {
    if (isVisible) return 'translate-y-0 translate-x-0 scale-100 opacity-100';
    switch (direction) {
      case 'up': return 'translate-y-16 scale-95 opacity-0';
      case 'down': return '-translate-y-16 scale-95 opacity-0';
      case 'left': return '-translate-x-16 scale-95 opacity-0';
      case 'right': return 'translate-x-16 scale-95 opacity-0';
      case 'zoom': return 'scale-90 opacity-0';
      case 'fade': return 'opacity-0';
      default: return 'translate-y-16 opacity-0';
    }
  };

  return (
    <div
      ref={ref}
      className={`transition-all ease-out ${className} ${getTransform()}`}
      style={{ transitionDuration: `${duration}ms`, transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};
