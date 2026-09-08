declare global {
  interface Window {
    /** The agent scene rebakes its studio environment map when the theme flips. */
    __relight?: () => void;
  }
}

export {};
