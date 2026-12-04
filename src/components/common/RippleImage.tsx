'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';

interface RippleImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  sizes?: string;
}

export function RippleImage({
  src,
  alt,
  className = 'ripple-image ripples',
  imgClassName = 'img-cover',
  width = 800,
  height = 600,
  priority = false,
  sizes = '(max-width: 767px) 94vw, (max-width: 1199px) 45vw, 400px',
}: RippleImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmallViewport =
      typeof window !== 'undefined' && window.innerWidth < 992;

    if (prefersReducedMotion || isSmallViewport) {
      return;
    }

    let cancelled = false;
    let destroyFn: (() => void) | null = null;
    let idleId: number | null = null;
    let timerId: ReturnType<typeof setTimeout> | null = null;

    async function initRipple() {
      const [{ default: jQuery }, { default: imagesLoaded }, rippleMod] = await Promise.all([
        import('jquery'),
        import('imagesloaded'),
        import('@/lib/ripple-2'),
      ]);

      if (cancelled || !container) return;

      const win = window as unknown as { jQuery?: typeof jQuery; $?: typeof jQuery };
      win.jQuery = jQuery;
      win.$ = jQuery;

      const jqPlugin = jQuery as unknown as {
        fn: { ripples?: (opts: Record<string, unknown> | string) => void };
      };
      if (!jqPlugin.fn.ripples) {
        rippleMod.registerRipplesPlugin(jQuery);
      }

      const img = container.querySelector('img');
      if (!img) return;

      imagesLoaded(img, () => {
        if (cancelled || !container) return;
        const $container = jQuery(container) as unknown as {
          css: (styles: Record<string, string>) => void;
          ripples?: (opts: Record<string, unknown> | string) => void;
          data: (key: string) => unknown;
        };

        $container.css({
          'background-image': `url(${src})`,
          'background-size': 'cover',
          'background-position': 'center center',
        });

        try {
          if (!$container.data('ripples') && typeof $container.ripples === 'function') {
            $container.ripples({
              resolution: 400,
              perturbance: 0.03,
              imageUrl: src,
            });
            destroyFn = () => {
              try {
                if ($container.data('ripples') && typeof $container.ripples === 'function') {
                  $container.ripples('destroy');
                }
              } catch {
                // Ignore WebGL cleanup errors
              }
            };
          }
        } catch {
          // Graceful fallback when WebGL float textures are unavailable
        }
      });
    }

    if ('requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(
        () => {
          if (!cancelled) void initRipple();
        },
        { timeout: 1500 },
      );
    } else {
      timerId = setTimeout(() => {
        if (!cancelled) void initRipple();
      }, 700);
    }

    return () => {
      cancelled = true;
      if (idleId !== null && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timerId !== null) {
        clearTimeout(timerId);
      }
      destroyFn?.();
    };
  }, [src]);

  return (
    <div ref={containerRef} className={className}>
      <Image
        className={imgClassName}
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        priority={priority}
        loading={priority ? 'eager' : 'lazy'}
      />
    </div>
  );
}
