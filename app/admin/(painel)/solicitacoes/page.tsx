import Link from "next/link";
import CartaoSolicitacao, { type Solicitacao } from "@/components/admin/CartaoSolicitacao";
import { Titulo, Vazio } from "@/components/admin/ui";
import { supabaseServidor } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

const SITUACOES = ["Pendente", "Adotou", "Não adotou"];

export default async function Solicitacoes({ searchParams }: { searchParams: Promise<{ situacao?: string }> }) {
  const sp = await searchParams;
  const filtro = SITUACOES.includes(sp.situacao ?? "") ? sp.situacao : undefined;

  const db = await supabaseServidor();
  let q = db
    .from("solicitacoes")
    .select("id,nome,telefone,email,cidade,situacao,criado_em,animais(codigo,nome,fotos(caminho,ordem))")
    .order("criado_em", { ascending: false });
  if (filtro) q = q.eq("situacao", filtro);
  const { data } = await q;

  return (
    <>
      <Titulo sub="Pessoas que preencheram o formulário “Quero adotar” no site.">Interessados</Titulo>

      <div className="mb-6 flex flex-wrap gap-2">
        {[undefined, ...SITUACOES].map((s) => (
          <Link
            key={s ?? "todas"}
            href={s ? `/admin/solicitacoes?situacao=${s}` : "/admin/solicitacoes"}
            className={`rounded-full border px-4 py-2 text-sm font-bold ${
              filtro === s ? "border-rosa bg-rosa text-white" : "border-borda bg-white text-texto hover:border-rosa/50"
            }`}
          >
            {s ?? "Todas"}
          </Link>
        ))}
      </div>

      {!data?.length ? (
        <Vazio>Nenhuma solicitação por aqui.</Vazio>
      ) : (
        <ul className="grid max-w-4xl gap-4">
          {(data as unknown as Solicitacao[]).map((s) => (
            <CartaoSolicitacao key={s.id} s={s} />
          ))}
        </ul>
      )}
    </>
  );
}
