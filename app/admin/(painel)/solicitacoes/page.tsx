import Link from "next/link";
import CartaoSolicitacao, { type Solicitacao } from "@/components/admin/CartaoSolicitacao";
import { Aviso, Titulo, Vazio } from "@/components/admin/ui";
import { supabaseServidor } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

const SITUACOES = ["Pendente", "Adotou", "Não adotou"];

export default async function Solicitacoes({ searchParams }: { searchParams: Promise<{ situacao?: string; erro?: string }> }) {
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

      {sp.erro === "ja-adotado" && (
        <Aviso tipo="erro">
          Este animal já consta como Adotado (talvez por outro interessado). Se foi engano, abra o animal e mude a
          situação dele.
        </Aviso>
      )}
      {sp.erro === "sem-animal" && (
        <Aviso tipo="erro">Esta solicitação não tem um animal escolhido. Use a tela Adoções para registrar.</Aviso>
      )}
      {sp.erro === "falhou" && <Aviso tipo="erro">Não foi possível registrar a adoção agora. Tente de novo.</Aviso>}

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
