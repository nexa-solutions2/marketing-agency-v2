'use client';

import { useEffect, useRef } from 'react';

interface RippleImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  width?: number;
  height?: number;
}

export function RippleImage({
  src,
  alt,
  className = 'ripple-image ripples',
  imgClassName = 'img-cover',
}: RippleImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let destroyFn: (() => void) | null = null;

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

      const jqPlugin = jQuery as unknown as { fn: { ripples?: (opts: Record<string, unknown> | string) => void } };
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
          // Graceful fallback to standard <img> when WebGL float textures are unavailable
        }
      });
    }

    void initRipple();

    return () => {
      cancelled = true;
      destroyFn?.();
    };
  }, [src]);

  return (
    <div ref={containerRef} className={className}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={imgClassName} src={src} alt={alt} />
    </div>
  );
}
