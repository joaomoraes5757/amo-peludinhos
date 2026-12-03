import Link from "next/link";
import { notFound } from "next/navigation";
import BotaoConfirmar from "@/components/admin/BotaoConfirmar";
import FormAnimal from "@/components/admin/FormAnimal";
import FotosAnimal from "@/components/admin/FotosAnimal";
import { Aviso, Etiqueta, Titulo } from "@/components/admin/ui";
import { supabaseServidor } from "@/lib/supabase-server";
import { excluirAnimal } from "../../../actions";

export const dynamic = "force-dynamic";

export default async function EditarAnimal({
  params,
  searchParams,
}: {
  params: Promise<{ codigo: string }>;
  searchParams: Promise<{ salvo?: string; erro?: string }>;
}) {
  const { codigo } = await params;
  const sp = await searchParams;

  const db = await supabaseServidor();
  const { data: a } = await db
    .from("animais")
    .select("*,fotos(id,caminho,ordem)")
    .eq("codigo", codigo)
    .maybeSingle();
  if (!a) notFound();

  const fotos = [...(a.fotos ?? [])].sort((x, y) => x.ordem - y.ordem);

  return (
    <>
      <Link href="/admin/animais" className="text-sm font-bold text-rosa-escuro hover:underline">← Voltar</Link>
      <div className="mt-4">
        <Titulo sub={`Código ${a.codigo}`} acao={<Etiqueta valor={a.situacao} />}>{a.nome}</Titulo>
      </div>

      {sp.salvo && <Aviso>Salvo! As mudanças já aparecem no site.</Aviso>}
      {sp.erro === "excluir" && (
        <Aviso tipo="erro">
          Não foi possível excluir: este animal tem uma adoção registrada. Ele fica guardado no histórico.
        </Aviso>
      )}

      <div className="grid max-w-5xl gap-6 lg:grid-cols-[1.2fr_1fr]">
        <FormAnimal
          codigo={a.codigo}
          inicial={{
            nome: a.nome,
            especie: a.especie,
            sexo: a.sexo,
            idade: a.idade,
            porte: a.porte,
            caracteristicas: a.caracteristicas,
            saude: a.saude,
            situacao: a.situacao,
          }}
        />
        <div className="space-y-6">
          <FotosAnimal codigo={a.codigo} fotos={fotos} />

          <div className="rounded-3xl border border-borda bg-white shadow-[0_1px_2px_rgba(38,25,31,.04),0_12px_32px_rgba(201,81,138,.07)] p-5 sm:p-7">
            <h2 className="text-2xl font-bold">Adoção</h2>
            <p className="mt-1 text-sm text-sutil">Quando o animal for adotado, registre para ele sair do catálogo.</p>
            {a.situacao !== "Adotado" && (
              <Link
                href={`/admin/adocoes?animal=${a.codigo}`}
                className="mt-4 inline-block rounded-full bg-azul px-6 py-3 text-sm font-bold text-white hover:bg-azul-escuro"
              >
                Registrar adoção
              </Link>
            )}
          </div>

          <div className="rounded-3xl border border-red-200 bg-white shadow-[0_1px_2px_rgba(38,25,31,.04),0_12px_32px_rgba(201,81,138,.07)] p-5 sm:p-7">
            <h2 className="text-2xl font-bold">Excluir animal</h2>
            <p className="mt-1 text-sm text-sutil">Apaga o cadastro e as fotos. Não dá para desfazer.</p>
            <div className="mt-4">
              <BotaoConfirmar
                action={excluirAnimal.bind(null, a.codigo)}
                mensagem={`Excluir ${a.nome} (${a.codigo})? Isso não pode ser desfeito.`}
                className="rounded-full border border-red-300 px-6 py-3 text-sm font-bold text-red-700 hover:bg-red-50"
              >
                Excluir {a.nome}
              </BotaoConfirmar>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
