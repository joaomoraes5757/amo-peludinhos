"use client";

import { useEffect, useState } from "react";

// Número que "sobe" até o valor final. Sem animação se a pessoa preferir menos movimento.
export default function Contador({ n }: { n: number }) {
  const [v, setV] = useState(n);

  useEffect(() => {
    if (n === 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const dur = 900;
    const t0 = performance.now();
    let raf = 0;
    const passo = (t: number) => {
      const p = Math.min((t - t0) / dur, 1);
      setV(Math.round(n * (1 - Math.pow(1 - p, 3)))); // ease-out
      if (p < 1) raf = requestAnimationFrame(passo);
    };
    setV(0);
    raf = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(raf);
  }, [n]);

  return <span aria-label={String(n)}>{v}</span>;
}
