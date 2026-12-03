"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconeCarta, IconeCasa, IconeChave, IconeEquipe, IconeInicio, IconePata } from "./Icones";

const itens = [
  { href: "/admin", rotulo: "Início", Icone: IconeInicio, exato: true },
  { href: "/admin/animais", rotulo: "Animais", Icone: IconePata },
  { href: "/admin/solicitacoes", rotulo: "Interessados", Icone: IconeCarta },
  { href: "/admin/adocoes", rotulo: "Adoções", Icone: IconeCasa },
  { href: "/admin/equipe", rotulo: "Equipe", Icone: IconeEquipe, soResponsavel: true },
  { href: "/admin/conta", rotulo: "Minha conta", Icone: IconeChave },
];

export default function Menu({ responsavel }: { responsavel: boolean }) {
  const caminho = usePathname();
  return (
    <nav className="flex gap-1.5 overflow-x-auto pb-1 md:flex-col md:overflow-visible md:pb-0" aria-label="Menu da equipe">
      {itens
        .filter((i) => !i.soResponsavel || responsavel)
        .map(({ href, rotulo, Icone, exato }) => {
          const ativo = exato ? caminho === href : caminho.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={ativo ? "page" : undefined}
              className={`group flex shrink-0 items-center gap-3 rounded-2xl px-3.5 py-3 text-[0.95rem] font-bold transition-[background-color,color,box-shadow,transform] duration-200 active:scale-[0.97] ${
                ativo
                  ? "bg-rosa text-white shadow-[0_10px_22px_rgba(201,81,138,.35)]"
                  : "text-texto hover:bg-rosa-suave hover:text-rosa-escuro"
              }`}
            >
              <span
                className={`grid size-9 place-items-center rounded-xl transition-colors ${
                  ativo ? "bg-white/20" : "bg-rosa-suave text-rosa group-hover:bg-white"
                }`}
              >
                <Icone />
              </span>
              {rotulo}
            </Link>
          );
        })}
    </nav>
  );
}
