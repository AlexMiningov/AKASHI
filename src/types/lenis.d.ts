import type Lenis from "lenis";

declare global {
  interface Window {
    __akashiLenis?: Lenis;
  }
}

export {};
