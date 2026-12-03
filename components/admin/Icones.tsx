type P = { className?: string };

const base = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.9,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const IconeInicio = ({ className }: P) => (
  <svg {...base} className={className}><path d="M3 11.5 12 4l9 7.5" /><path d="M5.5 10v9.5h13V10" /><path d="M10 19.5v-5h4v5" /></svg>
);
export const IconePata = ({ className }: P) => (
  <svg {...base} className={className}>
    <ellipse cx="12" cy="16" rx="4.2" ry="3.4" />
    <ellipse cx="5.8" cy="11" rx="1.7" ry="2.2" />
    <ellipse cx="9.6" cy="6.8" rx="1.7" ry="2.2" />
    <ellipse cx="14.4" cy="6.8" rx="1.7" ry="2.2" />
    <ellipse cx="18.2" cy="11" rx="1.7" ry="2.2" />
  </svg>
);
export const IconeCarta = ({ className }: P) => (
  <svg {...base} className={className}><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7.5 8 6 8-6" /></svg>
);
export const IconeCasa = ({ className }: P) => (
  <svg {...base} className={className}><path d="M12 20.5s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.9a4.3 4.3 0 0 1 7.5 2.6c0 5.6-7.5 10-7.5 10Z" /></svg>
);
export const IconeEquipe = ({ className }: P) => (
  <svg {...base} className={className}><circle cx="9" cy="8.5" r="3.2" /><path d="M3 19.5c.6-3.3 3-5 6-5s5.4 1.7 6 5" /><circle cx="17" cy="9.5" r="2.4" /><path d="M16.5 14.7c2.4 0 4 1.3 4.5 4.3" /></svg>
);
export const IconeChave = ({ className }: P) => (
  <svg {...base} className={className}><circle cx="8" cy="15" r="3.8" /><path d="m10.8 12.2 8.2-8.2M15.5 7.5l2.5 2.5M13 10l2 2" /></svg>
);
export const IconeMais =({ className }: P) => (
  <svg {...base} className={className}><path d="M12 5v14M5 12h14" /></svg>
);
export const IconeSair = ({ className }: P) => (
  <svg {...base} className={className}><path d="M9 4.5H6.5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2H9" /><path d="M14 8l4 4-4 4M18 12H9" /></svg>
);
export const IconeOlho = ({ className }: P) => (
  <svg {...base} className={className}><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="2.8" /></svg>
);
