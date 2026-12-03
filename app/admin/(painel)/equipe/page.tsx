import { redirect } from "next/navigation";
import BotaoConfirmar from "@/components/admin/BotaoConfirmar";
import FormColaborador from "@/components/admin/FormColaborador";
import { Titulo, caixa } from "@/components/admin/ui";
import { supabaseServidor, usuarioDaEquipe } from "@/lib/supabase-server";
import { temChaveAdmin } from "@/lib/supabase-admin";
import { removerAcesso } from "../../actions";

export const dynamic = "force-dynamic";

export default async function Equipe() {
  const u = await usuarioDaEquipe();
  if (u?.perfil.perfil !== "Responsável") redirect("/admin"); // RF20: só o Responsável

  const db = await supabaseServidor();
  const { data: pessoas } = await db.from("perfis").select("id,nome,perfil,criado_em").order("criado_em");
  const responsaveis = (pessoas ?? []).filter((p) => p.perfil === "Responsável").length;

  return (
    <>
      <Titulo sub="Quem pode entrar na área da equipe. Só o Responsável vê esta página.">Equipe</Titulo>

      <div className="grid max-w-5xl gap-8 lg:grid-cols-[1fr_1.1fr]">
        <section>
          <h2 className="mb-4 text-2xl font-bold">Novo voluntário</h2>
          <FormColaborador ativo={temChaveAdmin()} />
        </section>

        <section>
          <h2 className="mb-4 text-2xl font-bold">Quem tem acesso</h2>
          <ul className="space-y-3">
            {(pessoas ?? []).map((p) => {
              const sou = p.id === u.perfil.id;
              const ultimo = p.perfil === "Responsável" && responsaveis <= 1;
              return (
                <li key={p.id} className={`${caixa} flex flex-wrap items-center justify-between gap-3 p-4`}>
                  <div className="flex items-center gap-3">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-rosa-suave font-display text-lg font-bold text-rosa-escuro">
                      {p.nome.charAt(0).toUpperCase()}
                    </span>
                    <div>
                      <p className="font-bold text-tinta">
                        {p.nome} {sou && <span className="text-xs font-bold text-sutil">(você)</span>}
                      </p>
                      <span className="mt-0.5 inline-block rounded-full bg-rosa-suave px-2.5 py-0.5 text-xs font-extrabold text-rosa-escuro">
                        {p.perfil}
                      </span>
                    </div>
                  </div>
                  {!sou && !ultimo && (
                    <BotaoConfirmar
                      action={removerAcesso.bind(null, p.id)}
                      mensagem={`Remover o acesso de ${p.nome}? A pessoa não vai mais conseguir entrar.`}
                      className="rounded-full border border-red-200 px-4 py-2 text-sm font-bold text-red-700 hover:bg-red-50"
                    >
                      Remover acesso
                    </BotaoConfirmar>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </>
  );
}
