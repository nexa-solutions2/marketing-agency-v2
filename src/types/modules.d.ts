declare module 'odometer' {
  interface OdometerOptions {
    el: HTMLElement;
    value?: number | string;
    format?: string;
    duration?: number;
    theme?: string;
  }

  class Odometer {
    constructor(options: OdometerOptions);
    update(value: number | string): void;
  }

  export default Odometer;
}

declare module 'imagesloaded' {
  type ImagesLoadedTarget = Element | NodeList | Element[] | string;
  function imagesLoaded(target: ImagesLoadedTarget, callback?: () => void): void;
  export default imagesLoaded;
}

declare module '@/lib/ripple-2' {
  export function registerRipplesPlugin(jq: unknown): void;
}
