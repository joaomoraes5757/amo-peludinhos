import Link from "next/link";
import { IconeCarta, IconeCasa, IconePata } from "@/components/admin/Icones";
import { BotaoLink, Etiqueta, Vazio, caixa } from "@/components/admin/ui";
import { supabaseServidor, usuarioDaEquipe } from "@/lib/supabase-server";
import { um } from "@/lib/util";

export const dynamic = "force-dynamic";

export default async function Inicio() {
  const u = await usuarioDaEquipe();
  const db = await supabaseServidor();
  const { data: animais } = await db.from("animais").select("situacao");
  const { data: pendentes } = await db
    .from("solicitacoes")
    .select("id,nome,cidade,criado_em,animais(codigo,nome)")
    .eq("situacao", "Pendente")
    .order("criado_em", { ascending: false })
    .limit(5);
  const { count: totalPendentes } = await db
    .from("solicitacoes")
    .select("id", { count: "exact", head: true })
    .eq("situacao", "Pendente");

  const conta = (s: string) => (animais ?? []).filter((a) => a.situacao === s).length;
  const primeiroNome = (u?.perfil.nome ?? "").split(" ")[0];

  const cartoes = [
    { rotulo: "Disponíveis", n: conta("Disponível"), href: "/admin/animais?situacao=Disponível", Icone: IconePata, cor: "from-green-100 to-white", icone: "bg-green-500", txt: "no site agora" },
    { rotulo: "Em processo", n: conta("Em processo"), href: "/admin/animais?situacao=Em processo", Icone: IconePata, cor: "from-amber-100 to-white", icone: "bg-amber-500", txt: "em conversa" },
    { rotulo: "Adotados", n: conta("Adotado"), href: "/admin/animais?situacao=Adotado", Icone: IconeCasa, cor: "from-azul-suave to-white", icone: "bg-azul", txt: "com família" },
    { rotulo: "Pendentes", n: totalPendentes ?? 0, href: "/admin/solicitacoes?situacao=Pendente", Icone: IconeCarta, cor: "from-rosa-suave to-white", icone: "bg-rosa", txt: "esperando resposta" },
  ];

  return (
    <>
      {/* Boas-vindas */}
      <section className="relative mb-8 overflow-hidden rounded-[2rem] bg-gradient-to-br from-rosa to-rosa-escuro p-7 text-white shadow-[0_20px_50px_rgba(168,60,112,.3)] sm:p-10">
        <span aria-hidden className="absolute -right-6 -top-6 select-none text-[9rem] leading-none opacity-15">🐾</span>
        <span aria-hidden className="absolute -bottom-10 right-24 hidden select-none text-[6rem] leading-none opacity-10 sm:block">🐾</span>
        <div className="relative">
          <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-white/75">Área da equipe</p>
          <h1 className="mt-2 text-3xl font-extrabold !text-white sm:text-5xl">
            Olá{primeiroNome ? `, ${primeiroNome}` : ""}! 👋
          </h1>
          <p className="mt-3 max-w-lg text-white/85">
            Tudo o que você cadastrar aqui aparece para todo mundo no site, na hora.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/admin/animais/novo"
              className="rounded-full bg-white px-6 py-3 text-sm font-bold text-rosa-escuro shadow-lg hover:-translate-y-0.5"
            >
              + Cadastrar animal
            </Link>
            <Link
              href="/admin/solicitacoes?situacao=Pendente"
              className="rounded-full border-2 border-white/50 px-6 py-3 text-sm font-bold text-white hover:bg-white/10"
            >
              Ver interessados
            </Link>
          </div>
        </div>
      </section>

      {/* Números */}
      <div className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-4">
        {cartoes.map(({ rotulo, n, href, Icone, cor, icone, txt }) => (
          <Link
            key={rotulo}
            href={href}
            className={`group ${caixa} bg-gradient-to-br ${cor} p-5 transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(201,81,138,.16)] active:scale-[0.98]`}
          >
            <span className={`grid size-11 place-items-center rounded-2xl text-white shadow-md ${icone}`}>
              <Icone />
            </span>
            <p className="mt-5 font-display text-5xl font-extrabold leading-none text-tinta">{n}</p>
            <p className="mt-2 font-bold text-tinta">{rotulo}</p>
            <p className="text-xs text-sutil">{txt}</p>
          </Link>
        ))}
      </div>

      {/* Pendentes */}
      <section className="mt-10">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold">Interessados esperando resposta</h2>
          <Link href="/admin/solicitacoes" className="text-sm font-bold text-rosa-escuro hover:underline">
            Ver todos →
          </Link>
        </div>
        {!pendentes?.length ? (
          <Vazio>Nenhum interessado pendente. Tudo respondido!</Vazio>
        ) : (
          <ul className="space-y-3">
            {pendentes.map((s) => {
              const an = um(s.animais);
              return (
                <li key={s.id} className={`${caixa} flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5`}>
                  <div className="flex items-center gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-rosa-suave font-display text-lg font-bold text-rosa-escuro">
                      {s.nome.charAt(0).toUpperCase()}
                    </span>
                    <div>
                      <p className="font-bold text-tinta">{s.nome}</p>
                      <p className="text-sm text-sutil">
                        {s.cidade} · {new Date(s.criado_em).toLocaleDateString("pt-BR")}
                        {an && ` · quer ${an.nome} (${an.codigo})`}
                      </p>
                    </div>
                  </div>
                  <Etiqueta valor="Pendente" />
                </li>
              );
            })}
          </ul>
        )}
      </section>
      <div className="mt-8 sm:hidden"><BotaoLink href="/admin/animais/novo" mais>Novo animal</BotaoLink></div>
    </>
  );
}
