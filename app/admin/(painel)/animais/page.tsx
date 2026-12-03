import Image from "next/image";
import Link from "next/link";
import { Aviso, BotaoLink, Etiqueta, Titulo, Vazio, caixa } from "@/components/admin/ui";
import { supabaseServidor } from "@/lib/supabase-server";
import { urlFoto } from "@/lib/supabase";

export const dynamic = "force-dynamic";

const SITUACOES = ["Disponível", "Em processo", "Adotado"];

export default async function ListaAnimais({
  searchParams,
}: {
  searchParams: Promise<{ situacao?: string; excluido?: string }>;
}) {
  const sp = await searchParams;
  const filtro = SITUACOES.includes(sp.situacao ?? "") ? sp.situacao : undefined;

  const db = await supabaseServidor();
  let q = db
    .from("animais")
    .select("codigo,nome,especie,porte,idade,situacao,fotos(caminho,ordem)")
    .order("codigo");
  if (filtro) q = q.eq("situacao", filtro);
  const { data: animais } = await q;

  return (
    <>
      <Titulo
        sub="Quem aparece no site é só quem está Disponível."
        acao={<BotaoLink href="/admin/animais/novo" mais>Novo animal</BotaoLink>}
      >
        Animais
      </Titulo>

      {sp.excluido && <Aviso>Animal excluído.</Aviso>}

      <div className="mb-7 flex flex-wrap gap-2">
        {[undefined, ...SITUACOES].map((s) => (
          <Link
            key={s ?? "todos"}
            href={s ? `/admin/animais?situacao=${s}` : "/admin/animais"}
            className={`rounded-full border px-5 py-2.5 text-sm font-bold transition-colors ${
              filtro === s
                ? "border-rosa bg-rosa text-white shadow-[0_8px_18px_rgba(201,81,138,.28)]"
                : "border-borda bg-white text-texto hover:border-rosa/50 hover:text-rosa-escuro"
            }`}
          >
            {s ?? "Todos"}
          </Link>
        ))}
      </div>

      {!animais?.length ? (
        <Vazio>Nenhum animal por aqui ainda.</Vazio>
      ) : (
        <ul className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {animais.map((a) => {
            const foto = [...(a.fotos ?? [])].sort((x, y) => x.ordem - y.ordem)[0]?.caminho;
            return (
              <li key={a.codigo}>
                <Link
                  href={`/admin/animais/${a.codigo}`}
                  className={`group block overflow-hidden ${caixa} transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_48px_rgba(201,81,138,.2)] active:scale-[0.98]`}
                >
                  <div className="relative aspect-square overflow-hidden bg-rosa-suave">
                    {foto ? (
                      <Image
                        src={urlFoto(foto)}
                        alt=""
                        fill
                        sizes="(min-width:1280px) 22vw, (min-width:1024px) 30vw, 48vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <span aria-hidden className="absolute inset-0 grid place-items-center text-5xl opacity-40">🐾</span>
                    )}
                    <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[0.7rem] font-extrabold tracking-wider text-rosa-escuro backdrop-blur">
                      {a.codigo}
                    </span>
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <p className="truncate font-display text-xl font-bold text-tinta">{a.nome}</p>
                    </div>
                    <p className="mt-0.5 text-sm text-sutil">{a.especie} · {a.porte} · {a.idade}</p>
                    <div className="mt-3"><Etiqueta valor={a.situacao} /></div>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
