declare module "roughjs/bundled/rough.esm.js" {
  interface RoughSvg {
    rectangle(
      x: number,
      y: number,
      w: number,
      h: number,
      opts?: Record<string, unknown>,
    ): SVGElement;
    line(
      x1: number,
      y1: number,
      x2: number,
      y2: number,
      opts?: Record<string, unknown>,
    ): SVGElement;
  }

  interface RoughStatic {
    svg(
      svg: SVGSVGElement,
      config?: { options?: { seed?: number } },
    ): RoughSvg;
  }

  const rough: RoughStatic;
  export default rough;
}
