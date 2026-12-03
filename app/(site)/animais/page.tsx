import Image from "next/image";
import Link from "next/link";
import CartaoAnimal from "@/components/CartaoAnimal";
import { listarDisponiveis } from "@/lib/animais";

export const dynamic = "force-dynamic";
export const metadata = { title: "Animais disponíveis · Amo Peludinhos Itajaí" };

const ESPECIES = ["Cão", "Gato"];
const PORTES = ["Pequeno", "Médio", "Grande"];

function href(especie?: string, porte?: string) {
  const p = new URLSearchParams();
  if (especie) p.set("especie", especie);
  if (porte) p.set("porte", porte);
  const s = p.toString();
  return s ? `/animais?${s}` : "/animais";
}

function Chip({ ativo, to, children }: { ativo: boolean; to: string; children: React.ReactNode }) {
  return (
    <Link
      href={to}
      aria-current={ativo ? "true" : undefined}
      className={`rounded-full border px-4 py-2 text-sm font-bold transition ${
        ativo
          ? "border-rosa bg-rosa text-white"
          : "border-borda bg-white text-texto hover:border-rosa/50 hover:text-rosa-escuro"
      }`}
    >
      {children}
    </Link>
  );
}

export default async function Animais({
  searchParams,
}: {
  searchParams: Promise<{ especie?: string; porte?: string }>;
}) {
  const sp = await searchParams;
  const especie = ESPECIES.includes(sp.especie ?? "") ? sp.especie : undefined;
  const porte = PORTES.includes(sp.porte ?? "") ? sp.porte : undefined;
  const animais = await listarDisponiveis({ especie, porte });

  return (
    <div className="mx-auto w-[min(1120px,100%-32px)] py-12 sm:py-16">
      <div className="relative overflow-hidden rounded-[2rem] bg-rosa-suave px-6 py-10 sm:px-12 sm:py-14">
        <div aria-hidden className="pontilhado absolute inset-0 opacity-70" />
        <Image
          src="/ong/perfil.jpg"
          alt=""
          width={150}
          height={150}
          className="absolute -right-6 top-1/2 hidden size-40 -translate-y-1/2 rotate-6 rounded-full opacity-90 shadow-xl sm:block"
        />
        <div className="relative">
          <h1 className="text-4xl font-extrabold sm:text-5xl">Animais disponíveis</h1>
          <p className="mt-3 max-w-md text-sutil">
            Só aparecem os que ainda procuram um lar. Quem já foi adotado sai da lista
            automaticamente.
          </p>
        </div>
      </div>

      <div className="mt-8 space-y-3" aria-label="Filtros">
        <div className="flex flex-wrap items-center gap-2">
          <span className="w-16 text-sm font-bold text-sutil">Espécie</span>
          <Chip ativo={!especie} to={href(undefined, porte)}>Todas</Chip>
          {ESPECIES.map((e) => (
            <Chip key={e} ativo={especie === e} to={href(e, porte)}>
              {e === "Cão" ? "Cães" : "Gatos"}
            </Chip>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="w-16 text-sm font-bold text-sutil">Porte</span>
          <Chip ativo={!porte} to={href(especie, undefined)}>Todos</Chip>
          {PORTES.map((p) => (
            <Chip key={p} ativo={porte === p} to={href(especie, p)}>{p}</Chip>
          ))}
        </div>
      </div>

      {animais.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-dashed border-rosa/40 bg-white p-10 text-center">
          <p className="font-display text-xl font-bold">Nenhum animal com esses filtros.</p>
          <p className="mt-2 text-sutil">Tente outra espécie ou porte.</p>
          <Link href="/animais" className="mt-5 inline-block font-bold text-rosa-escuro hover:underline">
            Limpar filtros
          </Link>
        </div>
      ) : (
        <>
          <p className="mt-8 text-sm font-bold text-sutil">
            {animais.length} {animais.length === 1 ? "animal" : "animais"}
          </p>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
            {animais.map((a, i) => (
              <CartaoAnimal key={a.codigo} animal={a} indice={i} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
