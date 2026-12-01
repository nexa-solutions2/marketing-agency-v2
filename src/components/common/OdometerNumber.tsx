'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface OdometerNumberProps {
  count: string;
  className?: string;
  prefix?: string;
  suffix?: string;
}

interface OdometerInstance {
  update: (val: number | string) => void;
}

type OdometerElement = HTMLSpanElement & {
  odometer?: OdometerInstance;
};

export function OdometerNumber({
  count,
  className = 'odometer',
  prefix,
  suffix,
}: OdometerNumberProps) {
  const spanRef = useRef<OdometerElement>(null);
  const mergedClassName = className.includes('odometer')
    ? `${className} text-nowrap`
    : `odometer ${className} text-nowrap`;

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;

    gsap.registerPlugin(ScrollTrigger);

    let cancelled = false;
    let animated = false;
    let updateTimeoutId: ReturnType<typeof setTimeout> | null = null;

    if (el.odometer) {
      el.odometer.update(0);
    } else {
      el.textContent = '0';
    }

    const triggerAnimation = async () => {
      if (animated || cancelled || !spanRef.current) return;
      animated = true;
      el.classList.add('odometer-animated');

      if (el.odometer) {
        updateTimeoutId = setTimeout(() => {
          if (!cancelled) {
            el.odometer?.update(count);
          }
        }, 100);
        return;
      }

      try {
        const odometerModule = await import('odometer');
        if (cancelled || !spanRef.current) return;

        const OdometerCtor = (odometerModule.default ?? odometerModule) as new (opts: {
          el: HTMLElement;
          value: number | string;
        }) => OdometerInstance;

        if (typeof OdometerCtor === 'function') {
          const instance = new OdometerCtor({ el, value: 0 });
          updateTimeoutId = setTimeout(() => {
            if (!cancelled) {
              instance.update(count);
            }
          }, 100);
          return;
        }
      } catch {
        // Fallback to GSAP numeric count-up below
      }

      if (cancelled || !spanRef.current) return;

      const numTarget = parseFloat(count.replace(/,/g, ''));
      if (Number.isFinite(numTarget)) {
        const counter = { val: 0 };
        const hasDecimal = count.includes('.');
        gsap.to(counter, {
          val: numTarget,
          duration: 1.4,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = hasDecimal ? counter.val.toFixed(1) : Math.round(counter.val).toString();
          },
          onComplete: () => {
            el.textContent = count;
          },
        });
      } else {
        el.textContent = count;
      }
    };

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 95%',
        once: true,
        onEnter: () => {
          void triggerAnimation();
        },
      });
    }, spanRef);

    return () => {
      cancelled = true;
      if (updateTimeoutId !== null) {
        clearTimeout(updateTimeoutId);
      }
      ctx.revert();
    };
  }, [count]);

  const numberNode = (
    <span ref={spanRef} className={mergedClassName} data-count={count}>
      {count}
    </span>
  );

  if (prefix || suffix) {
    return (
      <span className="odometer-metric">
        {prefix ? <span className="odometer-affix">{prefix}</span> : null}
        {numberNode}
        {suffix ? <span className="odometer-affix">{suffix}</span> : null}
      </span>
    );
  }

  return numberNode;
}
