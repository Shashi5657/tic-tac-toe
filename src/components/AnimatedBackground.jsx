import { useEffect, useRef } from 'react';
import './AnimatedBackground.css';

export default function AnimatedBackground() {
  const containerRef = useRef(null);

  useEffect(() => {
    // Dynamically import GSAP to keep initial bundle small
    let ctx;
    import('gsap').then(({ default: gsap }) => {
      if (!containerRef.current) return;
      const orbs = containerRef.current.querySelectorAll('.bg-orb');
      
      ctx = gsap.context(() => {
        orbs.forEach((orb, i) => {
          gsap.to(orb, {
            x: `random(-120, 120)`,
            y: `random(-120, 120)`,
            duration: `random(12, 22)`,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: i * 0.8,
          });
          
          gsap.to(orb, {
            scale: `random(0.8, 1.3)`,
            opacity: `random(0.15, 0.45)`,
            duration: `random(6, 12)`,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: i * 0.5,
          });
        });
      }, containerRef);
    });

    return () => {
      if (ctx) ctx.revert();
    };
  }, []);

  return (
    <div className="animated-bg" ref={containerRef} aria-hidden="true">
      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />
      <div className="bg-orb bg-orb-3" />
      <div className="bg-orb bg-orb-4" />
      <div className="bg-orb bg-orb-5" />
      <div className="bg-grid" />
    </div>
  );
}
