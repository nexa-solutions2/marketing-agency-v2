'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function MagicCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ballRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const magicCursor = cursorRef.current;
    const ball = ballRef.current;
    if (!magicCursor || !ball) return;

    const isTouchOrSmall =
      window.matchMedia &&
      window.matchMedia('(max-width: 991.98px), (hover: none), (pointer: coarse)').matches;

    if (isTouchOrSmall) {
      magicCursor.style.display = 'none';
      return;
    }

    magicCursor.style.display = '';

    const mouse = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    const ratio = 0.15;
    let active = false;
    const ballWidth = 14;
    const ballHeight = 14;
    const ballScale = 1;
    const ballOpacity = 1;
    const ballBorderWidth = 1;

    gsap.set(ball, {
      xPercent: -50,
      yPercent: -50,
      width: ballWidth,
      height: ballHeight,
      borderWidth: ballBorderWidth,
      opacity: ballOpacity,
    });

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const updatePosition = () => {
      if (!active) {
        pos.x += (mouse.x - pos.x) * ratio;
        pos.y += (mouse.y - pos.y) * ratio;
        gsap.set(ball, { x: pos.x, y: pos.y });
      }
    };

    const onMouseLeaveDoc = () => {
      gsap.to(magicCursor, { duration: 0.3, autoAlpha: 0 });
    };

    const onMouseEnterDoc = () => {
      gsap.to(magicCursor, { duration: 0.3, autoAlpha: 1 });
    };

    const onPointerOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest('a, button');
      if (interactive && !interactive.classList.contains('cursor-hide')) {
        gsap.to(ball, { duration: 0.3, scale: 0, opacity: 0 });
      }
      const magnetic = target.closest('.at-magnetic-wrap') as HTMLElement | null;
      if (magnetic) {
        active = true;
        gsap.to(ball, { duration: 0.3, scale: 2, borderWidth: 1, opacity: ballOpacity });
      }
    };

    const onPointerOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest('a, button');
      if (interactive && !interactive.classList.contains('cursor-hide')) {
        gsap.to(ball, { duration: 0.3, scale: ballScale, opacity: ballOpacity });
      }
      const magnetic = target.closest('.at-magnetic-wrap') as HTMLElement | null;
      if (magnetic) {
        active = false;
        gsap.to(ball, {
          duration: 0.3,
          scale: ballScale,
          borderWidth: ballBorderWidth,
          opacity: ballOpacity,
        });
      }
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseover', onPointerOver);
    document.addEventListener('mouseout', onPointerOut);
    document.body.addEventListener('mouseleave', onMouseLeaveDoc);
    document.body.addEventListener('mouseenter', onMouseEnterDoc);
    gsap.ticker.add(updatePosition);

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onPointerOver);
      document.removeEventListener('mouseout', onPointerOut);
      document.body.removeEventListener('mouseleave', onMouseLeaveDoc);
      document.body.removeEventListener('mouseenter', onMouseEnterDoc);
      gsap.ticker.remove(updatePosition);
    };
  }, []);

  return (
    <div id="magic-cursor" ref={cursorRef} className="cursor-black-bg">
      <div id="ball" ref={ballRef} />
    </div>
  );
}
