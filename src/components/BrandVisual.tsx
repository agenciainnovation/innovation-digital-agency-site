import { useEffect, useRef } from "react";

// A lightweight, original typographic sculpture; not a representation of client work.
const BrandVisual = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const css = getComputedStyle(document.documentElement);
    const yellow = `hsl(${css.getPropertyValue("--primary")})`;
    const dark = `hsl(${css.getPropertyValue("--background")})`;
    let frame = 0;
    const draw = (time: number) => {
      const size = canvas.clientWidth;
      const height = canvas.clientHeight;
      const ratio = Math.min(window.devicePixelRatio, 2);
      if (canvas.width !== size * ratio || canvas.height !== height * ratio) {
        canvas.width = size * ratio; canvas.height = height * ratio;
      }
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, size, height);
      context.save(); context.translate(size / 2, height / 2);
      const phase = reduced ? 0 : time / 6000;
      context.rotate(-0.28 + Math.sin(phase) * 0.07);
      const unit = Math.min(size, height) * 0.59;
      // Layered slabs form the brand's ascending, forward-looking arrow.
      for (let i = 14; i >= 0; i--) {
        const offset = i * unit * 0.012;
        context.save();context.translate(offset, offset);
        context.beginPath();
        context.moveTo(-unit * .45, -unit * .42);
        context.lineTo(unit * .4, -unit * .42);
        context.lineTo(unit * .4, unit * .43);
        context.lineTo(unit * .08, unit * .43);
        context.lineTo(unit * .08, unit * .12);
        context.lineTo(-unit * .43, unit * .63);
        context.lineTo(-unit * .65, unit * .41);
        context.lineTo(-unit * .15, -unit * .09);
        context.lineTo(-unit * .45, -unit * .09);
        context.closePath();
        context.fillStyle = i === 0 ? yellow : dark;
        context.strokeStyle = yellow; context.lineWidth = 1.25;
        context.fill();context.stroke();context.restore();
      }
      context.restore();
      if (!reduced) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);
  return <canvas ref={ref} className="h-full w-full" role="img" aria-label="Escultura gráfica autoral Innovation: uma seta que aponta para o próximo" />;
};
export default BrandVisual;
