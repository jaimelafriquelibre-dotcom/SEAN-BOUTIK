declare module 'vanilla-tilt' {
  interface TiltElement extends HTMLElement {
    vanillaTilt?: {
      destroy: () => void;
      reset: () => void;
      getValues: () => { tiltX: number; tiltY: number; percentageX: number; percentageY: number; angle: number };
    };
  }

  interface TiltOptions {
    max?: number;
    speed?: number;
    scale?: number;
    glare?: boolean;
    'max-glare'?: number;
    gyroscope?: boolean;
  }

  const VanillaTilt: {
    init: (element: TiltElement | NodeListOf<TiltElement>, settings?: TiltOptions) => void;
  };

  export default VanillaTilt;
}
