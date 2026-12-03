import Link from "next/link";
import { IconeMais } from "./Icones";

export function Titulo({
  children,
  sub,
  acao,
}: {
  children: React.ReactNode;
  sub?: string;
  acao?: React.ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-3xl font-extrabold sm:text-[2.5rem] sm:leading-tight">{children}</h1>
        {sub && <p className="mt-1.5 max-w-xl text-sutil">{sub}</p>}
      </div>
      {acao}
    </div>
  );
}

export function BotaoLink({
  href,
  children,
  mais = false,
}: {
  href: string;
  children: React.ReactNode;
  mais?: boolean;
}) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 rounded-full bg-rosa px-6 py-3 text-sm font-bold text-white shadow-[0_10px_24px_rgba(201,81,138,.32)] hover:bg-rosa-escuro"
    >
      {mais && <IconeMais className="size-4" />}
      {children}
    </Link>
  );
}

const cores: Record<string, string> = {
  Disponível: "bg-green-100 text-green-800",
  "Em processo": "bg-amber-100 text-amber-800",
  Adotado: "bg-azul-suave text-azul-escuro",
  Pendente: "bg-amber-100 text-amber-800",
  Concluído: "bg-green-100 text-green-800",
  Adotou: "bg-green-100 text-green-800",
  "Não adotou": "bg-neutral-200 text-neutral-700",
};

export function Etiqueta({ valor }: { valor: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold ${cores[valor] ?? "bg-neutral-100 text-texto"}`}>
      <span aria-hidden className="size-1.5 rounded-full bg-current opacity-70" />
      {valor}
    </span>
  );
}

export function Aviso({ tipo = "ok", children }: { tipo?: "ok" | "erro"; children: React.ReactNode }) {
  return (
    <p
      role={tipo === "erro" ? "alert" : "status"}
      className={`mb-6 rounded-2xl border p-4 text-sm font-bold ${
        tipo === "erro" ? "border-red-200 bg-red-50 text-red-800" : "border-green-200 bg-green-50 text-green-800"
      }`}
    >
      {children}
    </p>
  );
}

export const entradaAdmin =
  "w-full rounded-2xl border border-borda bg-white px-4 py-3 text-base text-tinta outline-none transition placeholder:text-neutral-400 focus:border-rosa focus:ring-4 focus:ring-rosa/15 aria-[invalid=true]:border-red-500";

// Caixa branca com cantos grandes e sombra suave, igual aos cartões do site.
export const caixa =
  "rounded-3xl border border-borda bg-white shadow-[0_1px_2px_rgba(38,25,31,.04),0_12px_32px_rgba(201,81,138,.07)]";

export function Vazio({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border-2 border-dashed border-rosa/30 bg-white/70 p-12 text-center text-sutil">
      <p aria-hidden className="mb-2 text-3xl">🐾</p>
      {children}
    </div>
  );
}
