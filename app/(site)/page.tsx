import Image from "next/image";
import Link from "next/link";
import CartaoAnimal from "@/components/CartaoAnimal";
import Contador from "@/components/Contador";
import Onda from "@/components/Onda";
import Revela from "@/components/Revela";
import { listarDisponiveis } from "@/lib/animais";
import { INSTAGRAM_URL } from "@/lib/config";
import { urlFoto } from "@/lib/supabase";

export const dynamic = "force-dynamic";

const passos = [
  {
    n: "1",
    titulo: "Escolha um animal",
    texto: "Veja só quem está disponível agora, com fotos, idade, porte e cuidados de saúde.",
  },
  {
    n: "2",
    titulo: "Conte um pouco sobre você",
    texto: "Preencha o formulário de interesse ou chame no WhatsApp. É rápido e não custa nada.",
  },
  {
    n: "3",
    titulo: "A protetora conversa com você",
    texto: "A equipe entra em contato, avalia com carinho e combina a adoção responsável.",
  },
];

const frases = [
  "Adote com amor",
  "Adoção responsável",
  "Cães e gatos de Itajaí",
  "Castre, vacine, cuide",
  "Não compre, adote",
  "Todo peludinho merece um lar",
];

const compromissos = [
  { t: "É para a vida toda", d: "Cães e gatos podem viver mais de 10 anos. A adoção é um compromisso longo." },
  { t: "Toda a família concorda", d: "Combine antes quem vai cuidar, passear, alimentar e levar ao veterinário." },
  { t: "Há custos de cuidado", d: "Ração, vacinas, vermífugo e consultas fazem parte da rotina do animal." },
  { t: "Casa segura", d: "Telas em janelas e portões fechados evitam fugas e acidentes, principalmente com gatos." },
];

const perguntas = [
  {
    p: "Como sei se o animal ainda está disponível?",
    r: "O catálogo mostra apenas os animais disponíveis. Quando um animal é adotado, ele sai da lista automaticamente, então você não perde tempo com publicações antigas.",
  },
  {
    p: "O que acontece depois que eu envio meu interesse?",
    r: "Seu pedido chega para a equipe como “pendente”. Alguém entra em contato para conversar. A decisão final sobre cada adoção é sempre da iniciativa.",
  },
  {
    p: "Posso ajudar sem adotar?",
    r: "Pode. Qualquer pessoa pode colaborar: divulgue os animais para amigos e familiares e acompanhe as novidades pelo Instagram.",
  },
  {
    p: "Meus dados ficam seguros?",
    r: "Os dados do formulário ficam disponíveis apenas para a equipe autorizada e são usados só para falar com você sobre a adoção.",
  },
];

function Patinha({ className, d, r }: { className: string; d: string; r: string }) {
  return (
    <span
      aria-hidden
      style={{ "--d": d, "--r": r } as React.CSSProperties}
      className={`patinha pointer-events-none absolute hidden select-none text-3xl md:block ${className}`}
    >
      🐾
    </span>
  );
}

export default async function Home() {
  const disponiveis = await listarDisponiveis();
  const destaque = disponiveis.slice(0, 4);
  const [a, b] = disponiveis;

  return (
    <>
      {/* Capa */}
      <section className="patas relative overflow-hidden">
        <div aria-hidden className="absolute -right-32 -top-32 size-[28rem] rounded-full bg-rosa-suave" />
        <div aria-hidden className="absolute -bottom-24 -left-24 size-72 rounded-full bg-azul-suave" />
        <Patinha className="left-[8%] top-[18%]" d="0s" r="-20deg" />
        <Patinha className="left-[46%] top-[62%]" d="3s" r="15deg" />
        <Patinha className="right-[10%] top-[12%]" d="5s" r="25deg" />
        <div className="relative mx-auto grid w-[min(1120px,100%-32px)] items-center gap-10 py-14 md:grid-cols-[1.15fr_1fr] md:py-24">
          <div>
            <p className="entra inline-block rounded-full bg-azul-suave px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-azul-escuro">
              Protetora independente · Itajaí, SC
            </p>
            <h1
              style={{ "--i": 1 } as React.CSSProperties}
              className="entra mt-5 text-[clamp(2.4rem,6vw,4.4rem)] font-extrabold leading-[1.02]"
            >
              Todo peludinho merece um <span className="rabisco text-rosa">lar com amor</span>.
            </h1>
            <p
              style={{ "--i": 2 } as React.CSSProperties}
              className="entra mt-7 max-w-lg text-lg leading-relaxed text-sutil"
            >
              Aqui você vê, em um só lugar, quais cães e gatos estão{" "}
              <strong className="text-texto">realmente disponíveis</strong> para adoção. Sem
              procurar em postagens antigas.
            </p>
            <div style={{ "--i": 3 } as React.CSSProperties} className="entra mt-8 flex flex-wrap gap-3">
              <Link
                href="/animais"
                className="rounded-full bg-rosa px-7 py-3.5 font-bold text-white shadow-[0_10px_24px_rgba(201,81,138,.35)] transition hover:-translate-y-0.5 hover:bg-rosa-escuro"
              >
                Ver animais disponíveis
              </Link>
              <Link
                href="/quero-adotar"
                className="rounded-full border-2 border-rosa/40 px-7 py-3 font-bold text-rosa-escuro transition hover:bg-white"
              >
                Quero adotar
              </Link>
            </div>
            <p style={{ "--i": 4 } as React.CSSProperties} className="entra mt-8 text-sm font-bold text-sutil">
              <span className="mr-2 text-2xl font-extrabold text-rosa">
                <Contador n={disponiveis.length} />
              </span>
              animais esperando uma família agora
            </p>
          </div>

          <div className="relative mx-auto h-[22rem] w-full max-w-md sm:h-[27rem]">
            {a?.fotos[0] && (
              <div
                style={{ "--r": "-5deg" } as React.CSSProperties}
                className="flutua absolute left-0 top-4 w-[58%] overflow-hidden rounded-[2rem] border-[6px] border-white shadow-2xl"
              >
                <Image
                  src={urlFoto(a.fotos[0])}
                  alt={`${a.nome}, disponível para adoção`}
                  width={500}
                  height={500}
                  priority
                  className="aspect-[4/5] object-cover"
                />
              </div>
            )}
            {b?.fotos[0] && (
              <div
                style={{ "--r": "6deg", animationDelay: "-3s" } as React.CSSProperties}
                className="flutua absolute bottom-0 right-0 w-[56%] overflow-hidden rounded-[2rem] border-[6px] border-white shadow-2xl"
              >
                <Image
                  src={urlFoto(b.fotos[0])}
                  alt={`${b.nome}, disponível para adoção`}
                  width={500}
                  height={500}
                  priority
                  className="aspect-[4/5] object-cover"
                />
              </div>
            )}
            <Image
              src="/ong/perfil.jpg"
              alt="Logo da Amo Peludinhos"
              width={96}
              height={96}
              className="absolute bottom-6 left-3 z-10 size-24 rounded-full border-4 border-white shadow-xl"
            />
            <span
              style={{ "--r": "4deg", animationDelay: "-1.5s" } as React.CSSProperties}
              className="flutua absolute right-0 top-2 z-10 rounded-full bg-white px-4 py-2 text-sm font-extrabold text-azul-escuro shadow-xl"
            >
              <span className="mr-1.5 text-green-600">●</span>Disponível
            </span>
            <span
              style={{ "--r": "-3deg", animationDelay: "-4s" } as React.CSSProperties}
              className="flutua absolute left-[40%] top-0 z-10 hidden rounded-full bg-rosa px-4 py-2 text-sm font-extrabold text-white shadow-xl sm:block"
            >
              💗 Adote
            </span>
          </div>
        </div>
      </section>

      {/* Faixa rolando */}
      <div className="faixa overflow-hidden bg-rosa py-3.5 text-white" aria-hidden>
        <div className="faixa-trilho font-display text-lg font-bold">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center">
              {frases.map((f) => (
                <span key={f + k} className="flex items-center">
                  <span className="px-6">{f}</span>
                  <span className="text-white/60">🐾</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Disponíveis */}
      <section className="mx-auto w-[min(1120px,100%-32px)] py-16">
        <Revela>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold sm:text-4xl">Esperando por você</h2>
              <p className="mt-2 text-sutil">Só aparecem os animais que ainda estão disponíveis.</p>
            </div>
            <Link href="/animais" className="font-bold text-rosa-escuro hover:underline">
              Ver todos →
            </Link>
          </div>
        </Revela>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {destaque.map((an, i) => (
            <CartaoAnimal key={an.codigo} animal={an} indice={i} />
          ))}
        </div>
      </section>

      {/* Antes x agora */}
      <section className="relative mt-10 bg-tinta pb-20 pt-16 text-white sm:mt-16">
        <Onda cor="var(--tinta)" className="absolute inset-x-0 top-0 -translate-y-[calc(100%-1px)]" />
        <div className="mx-auto w-[min(1120px,100%-32px)]">
          <Revela>
            <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-rosa">Por que este site existe</p>
            <h2 className="mt-3 max-w-2xl !text-white text-3xl font-bold sm:text-4xl">
              Chega de procurar em postagens antigas.
            </h2>
          </Revela>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Revela>
              <div className="h-full rounded-3xl border border-white/10 bg-white/5 p-8">
                <p className="text-sm font-extrabold uppercase tracking-widest text-white/50">Antes</p>
                <ul className="mt-4 space-y-3 text-white/80">
                  <li>• Informações espalhadas entre Instagram, plataforma de adoção e conversas</li>
                  <li>• Sem como saber se o animal de uma postagem antiga ainda está disponível</li>
                  <li>• Interessados perdendo tempo e descobrindo só no contato que já foi adotado</li>
                </ul>
              </div>
            </Revela>
            <Revela atraso={120}>
              <div className="h-full rounded-3xl bg-rosa p-8">
                <p className="text-sm font-extrabold uppercase tracking-widest text-white/70">Agora</p>
                <ul className="mt-4 space-y-3 font-semibold">
                  <li>✓ Um lugar único com cada animal, foto, código e situação</li>
                  <li>✓ Só aparecem os disponíveis, sempre atualizados pela equipe</li>
                  <li>✓ Interesse enviado direto para quem cuida das adoções</li>
                </ul>
              </div>
            </Revela>
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section id="como-funciona" className="patas relative scroll-mt-20 bg-white pb-20 pt-28">
        <Onda cor="var(--tinta)" inverte className="absolute inset-x-0 top-0" />
        <div className="mx-auto w-[min(1120px,100%-32px)]">
          <Revela>
            <h2 className="text-3xl font-bold sm:text-4xl">Como adotar</h2>
          </Revela>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {passos.map((p, i) => (
              <li key={p.n}>
                <Revela atraso={i * 120} className="h-full">
                  <div className="h-full rounded-3xl bg-creme p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <span className="grid size-11 place-items-center rounded-full bg-rosa font-display text-xl font-bold text-white">
                      {p.n}
                    </span>
                    <h3 className="mt-5 text-xl font-bold">{p.titulo}</h3>
                    <p className="mt-2 leading-relaxed text-sutil">{p.texto}</p>
                  </div>
                </Revela>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Adoção responsável */}
      <section className="pontilhado py-20">
       <div className="mx-auto w-[min(1120px,100%-32px)]">
        <Revela>
          <h2 className="text-3xl font-bold sm:text-4xl">Antes de adotar, pense nisto</h2>
          <p className="mt-2 max-w-xl text-sutil">
            Adotar é um gesto lindo e também uma responsabilidade. Conversar em casa antes ajuda a
            adoção a dar certo.
          </p>
        </Revela>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {compromissos.map((c, i) => (
            <Revela key={c.t} atraso={(i % 2) * 120}>
              <div className="flex h-full gap-4 rounded-3xl border border-borda bg-white p-6">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-azul-suave font-bold text-azul-escuro">
                  ✓
                </span>
                <div>
                  <h3 className="text-lg font-bold">{c.t}</h3>
                  <p className="mt-1 leading-relaxed text-sutil">{c.d}</p>
                </div>
              </div>
            </Revela>
          ))}
        </div>
       </div>
      </section>

      {/* Faixa com foto de família */}
      <section className="patas overflow-hidden bg-rosa-escuro text-white">
        <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* Foto inteira, aparece primeiro no celular */}
          <div className="relative order-first aspect-[3/2] md:order-last md:aspect-auto md:min-h-[34rem]">
            <Image
              src="/fundos/familia-c.jpg"
              alt="Família sentada na grama fazendo carinho em um cachorro, todos sorrindo"
              fill
              sizes="(min-width: 768px) 58vw, 100vw"
              className="object-cover object-[45%_50%]"
            />
            <div
              aria-hidden
              className="absolute inset-y-0 left-0 hidden w-1/3 bg-gradient-to-r from-rosa-escuro to-transparent md:block"
            />
          </div>
          <div className="flex items-center px-[max(1rem,calc((100vw-1120px)/2))] py-14 md:pr-10">
            <Revela>
              <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-white/80">
                O final feliz
              </p>
              <h2 className="mt-3 max-w-md !text-white text-3xl font-extrabold leading-tight sm:text-5xl">
                Um lar mais feliz começa com uma adoção.
              </h2>
              <p className="mt-4 max-w-sm leading-relaxed text-white/85">
                Cada animal adotado abre espaço para a protetora ajudar outro.
              </p>
              <Link
                href="/animais"
                className="mt-7 inline-block rounded-full bg-white px-7 py-3.5 font-bold text-rosa-escuro shadow-xl transition hover:-translate-y-0.5"
              >
                Encontrar meu peludinho
              </Link>
            </Revela>
          </div>
        </div>
      </section>

      {/* Perguntas */}
      <section className="patas bg-rosa-suave py-20">
        <div className="mx-auto w-[min(760px,100%-32px)]">
          <Revela>
            <h2 className="text-3xl font-bold sm:text-4xl">Perguntas frequentes</h2>
          </Revela>
          <div className="mt-8 space-y-3">
            {perguntas.map((q) => (
              <details key={q.p} className="group rounded-2xl bg-white p-5 open:shadow-md">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-tinta">
                  {q.p}
                  <span aria-hidden className="text-xl text-rosa transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 leading-relaxed text-sutil">{q.r}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Sobre */}
      <section id="sobre" className="mx-auto w-[min(1120px,100%-32px)] scroll-mt-20 py-20">
        <div className="grid gap-10 md:grid-cols-[auto_1fr] md:items-center">
          <Revela>
            <Image
              src="/ong/perfil.jpg"
              alt="Logo da Amo Peludinhos Itajaí"
              width={150}
              height={150}
              className="mx-auto size-36 rounded-full shadow-xl md:size-40"
            />
          </Revela>
          <Revela atraso={120}>
            <h2 className="text-3xl font-bold sm:text-4xl">Quem somos</h2>
            <p className="mt-5 max-w-2xl leading-relaxed text-sutil">
              Somos a Amo Peludinhos Itajaí, uma iniciativa independente de proteção animal.
              Resgatamos, cuidamos e encaminhamos cães e gatos para adoção responsável. Não somos
              uma empresa: qualquer pessoa pode ajudar.
            </p>
            <p className="mt-4 max-w-2xl leading-relaxed text-sutil">
              Neste site você encontra, em um só lugar, os animais que ainda procuram um lar, com a
              situação sempre atualizada.
            </p>
          </Revela>
        </div>

        <Revela>
          <div
            style={{
              backgroundImage:
                "linear-gradient(100deg, rgba(168,60,112,.92), rgba(201,81,138,.55)), url(/animais/cao3.jpg)",
              backgroundSize: "cover",
              backgroundPosition: "center 30%",
            }}
            className="mt-14 flex flex-wrap items-center justify-between gap-6 overflow-hidden rounded-3xl bg-rosa p-8 text-white sm:p-10"
          >
            <p className="max-w-md font-display text-2xl font-bold leading-snug">
              Adoção responsável é compromisso para toda a vida do animal.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/quero-adotar"
                className="rounded-full bg-white px-6 py-3 font-bold text-rosa-escuro transition hover:-translate-y-0.5"
              >
                Quero adotar
              </Link>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border-2 border-white/60 px-6 py-3 font-bold transition hover:bg-white/10"
              >
                Seguir no Instagram
              </a>
            </div>
          </div>
        </Revela>
      </section>
    </>
  );
}
