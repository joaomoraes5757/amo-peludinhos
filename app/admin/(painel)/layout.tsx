import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { IconeOlho, IconeSair } from "@/components/admin/Icones";
import Menu from "@/components/admin/Menu";
import { usuarioDaEquipe } from "@/lib/supabase-server";
import { sair } from "../actions";

export const metadata = { title: "Área da equipe · Amo Peludinhos" };

export default async function PainelLayout({ children }: { children: React.ReactNode }) {
  const u = await usuarioDaEquipe();
  if (!u) redirect("/admin/login");

  const inicial = u.perfil.nome.trim().charAt(0).toUpperCase();

  return (
    <div className="min-h-screen bg-creme md:grid md:grid-cols-[17.5rem_1fr]">
      <aside className="relative flex flex-col border-b border-borda bg-white p-4 md:sticky md:top-0 md:h-screen md:border-b-0 md:border-r md:p-6">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 hidden h-44 bg-gradient-to-b from-rosa-suave to-transparent md:block" />

        <div className="relative flex items-center justify-between gap-3">
          <Link href="/admin" className="flex items-center gap-3">
            <Image src="/ong/perfil.jpg" alt="" width={48} height={48} className="size-12 rounded-full shadow-md ring-2 ring-white" />
            <span className="font-display text-lg font-bold leading-tight text-tinta">
              Amo Peludinhos
              <small className="block font-sans text-[0.65rem] font-extrabold uppercase tracking-[0.16em] text-rosa">
                Área da equipe
              </small>
            </span>
          </Link>
          <form action={sair} className="md:hidden">
            <button aria-label="Sair" className="grid size-10 place-items-center rounded-full border border-borda text-texto">
              <IconeSair />
            </button>
          </form>
        </div>

        <div className="relative mt-4 md:mt-9">
          <Menu responsavel={u.perfil.perfil === "Responsável"} />
        </div>

        <div className="relative mt-auto hidden pt-6 md:block">
          <div className="flex items-center gap-3 rounded-2xl bg-creme p-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-rosa font-display text-lg font-bold text-white">
              {inicial}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-tinta">{u.perfil.nome}</p>
              <p className="truncate text-xs text-sutil">{u.perfil.perfil}</p>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Link
              href="/"
              target="_blank"
              className="flex items-center justify-center gap-2 rounded-full border border-borda px-3 py-2.5 text-xs font-bold text-texto transition-colors hover:bg-rosa-suave hover:text-rosa-escuro"
            >
              <IconeOlho className="size-4" /> Ver o site
            </Link>
            <form action={sair}>
              <button className="flex w-full items-center justify-center gap-2 rounded-full bg-tinta px-3 py-2.5 text-xs font-bold text-white transition-colors hover:bg-black">
                <IconeSair className="size-4" /> Sair
              </button>
            </form>
          </div>
        </div>
      </aside>

      <div className="patas min-w-0">
        <div className="mx-auto w-full max-w-6xl p-4 sm:p-8 lg:p-10">{children}</div>
      </div>
    </div>
  );
}
