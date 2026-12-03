"use client";

import { useEffect, useRef } from "react";

// Faz o bloco aparecer suavemente quando entra na tela.
// Sem JavaScript, ou com "reduzir movimento", o conteúdo fica sempre visível.
export default function Revela({
  children,
  atraso = 0,
  className = "",
}: {
  children: React.ReactNode;
  atraso?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return; // já visível

    el.classList.add("oculto");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.remove("oculto");
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ transitionDelay: `${atraso}ms` }} className={`revela ${className}`}>
      {children}
    </div>
  );
}
