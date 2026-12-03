import { redirect } from "next/navigation";
import { Titulo } from "@/components/admin/ui";
import { supabaseServidor, usuarioDaEquipe } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

export default async function Equipe() {
  const u = await usuarioDaEquipe();
  if (u?.perfil.perfil !== "Responsável") redirect("/admin"); // RF20: só o Responsável

  const db = await supabaseServidor();
  const { data: pessoas } = await db.from("perfis").select("id,nome,perfil,criado_em").order("criado_em");

  return (
    <>
      <Titulo sub="Quem tem acesso a esta área.">Equipe</Titulo>

      <ul className="max-w-2xl space-y-3">
        {(pessoas ?? []).map((p) => (
          <li key={p.id} className="flex items-center justify-between gap-3 rounded-2xl border border-borda bg-white p-4">
            <p className="font-bold text-tinta">{p.nome}</p>
            <span className="rounded-full bg-rosa-suave px-3 py-1 text-xs font-extrabold text-rosa-escuro">{p.perfil}</span>
          </li>
        ))}
      </ul>

      <div className="mt-8 max-w-2xl rounded-3xl bg-azul-suave p-5 text-sm leading-relaxed text-azul-escuro">
        <p className="font-bold">Como adicionar um colaborador</p>
        <p className="mt-1">
          No Supabase: Authentication → Users → Add user (marque “Auto Confirm User”). Depois, no SQL Editor, cadastre a
          pessoa como “Colaborador” na tabela perfis. Nesta versão o cadastro de colaboradores ainda é feito por lá.
        </p>
      </div>
    </>
  );
}
