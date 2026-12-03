import FormAdocao from "@/components/admin/FormAdocao";
import { Aviso, Titulo, Vazio } from "@/components/admin/ui";
import { supabaseServidor } from "@/lib/supabase-server";
import { um } from "@/lib/util";

export const dynamic = "force-dynamic";

export default async function Adocoes({
  searchParams,
}: {
  searchParams: Promise<{ animal?: string; registrada?: string }>;
}) {
  const sp = await searchParams;
  const db = await supabaseServidor();

  const { data: historico } = await db
    .from("adocoes")
    .select("id,concluida_em,observacoes,animais(codigo,nome,especie),solicitacoes(nome,cidade)")
    .order("concluida_em", { ascending: false });

  const { data: naoAdotados } = await db
    .from("animais")
    .select("codigo,nome")
    .neq("situacao", "Adotado")
    .order("codigo");
  const { data: pendentes } = await db
    .from("solicitacoes")
    .select("id,nome,cidade")
    .eq("situacao", "Pendente")
    .order("criado_em", { ascending: false });

  const hoje = new Date().toLocaleDateString("sv-SE", { timeZone: "America/Sao_Paulo" }); // AAAA-MM-DD

  return (
    <>
      <Titulo sub="Registre quando um animal encontrar uma família e veja o histórico.">Adoções</Titulo>

      {sp.registrada && <Aviso>Adoção registrada! O animal saiu do catálogo.</Aviso>}

      <div className="grid max-w-5xl gap-8 lg:grid-cols-[1fr_1.1fr]">
        <section>
          <h2 className="mb-4 text-2xl font-bold">Registrar adoção</h2>
          <FormAdocao
            animais={(naoAdotados ?? []).map((a) => ({ valor: a.codigo, rotulo: `${a.nome} (${a.codigo})` }))}
            solicitacoes={(pendentes ?? []).map((s) => ({ valor: s.id, rotulo: `${s.nome} — ${s.cidade}` }))}
            animalInicial={sp.animal ?? ""}
            hoje={hoje}
          />
        </section>

        <section>
          <h2 className="mb-4 text-2xl font-bold">Histórico</h2>
          {!historico?.length ? (
            <Vazio>Nenhuma adoção registrada ainda.</Vazio>
          ) : (
            <ul className="space-y-3">
              {historico.map((h) => {
                const an = um(h.animais);
                const so = um(h.solicitacoes);
                return (
                  <li key={h.id} className="rounded-2xl border border-borda bg-white p-4">
                    <p className="font-display text-lg font-bold text-tinta">
                      {an?.nome ?? "Animal"} <span className="font-sans text-xs font-extrabold tracking-wider text-rosa">{an?.codigo}</span>
                    </p>
                    <p className="text-sm text-sutil">
                      {new Date(h.concluida_em + "T12:00:00").toLocaleDateString("pt-BR")}
                      {so && ` · adotado por ${so.nome} (${so.cidade})`}
                    </p>
                    {h.observacoes && <p className="mt-2 text-sm">{h.observacoes}</p>}
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
