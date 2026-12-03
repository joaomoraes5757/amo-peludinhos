import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buscarDisponivel } from "@/lib/animais";
import { linkWhatsApp } from "@/lib/config";
import { urlFoto } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export default async function Ficha({ params }: { params: Promise<{ codigo: string }> }) {
  const { codigo } = await params;
  const a = await buscarDisponivel(codigo);
  if (!a) notFound();

  const whats = linkWhatsApp(
    `Olá! Tenho interesse em adotar ${a.nome} (código ${a.codigo}). Pode me passar mais informações?`,
  );

  const dados: [string, string][] = [
    ["Espécie", a.especie],
    ["Sexo", a.sexo],
    ["Idade", a.idade],
    ["Porte", a.porte],
  ];

  return (
    <div className="mx-auto w-[min(1120px,100%-32px)] py-10 sm:py-14">
      <Link href="/animais" className="text-sm font-bold text-rosa-escuro hover:underline">
        ← Voltar aos animais
      </Link>

      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <div className="space-y-3">
          {a.fotos.map((f, i) => (
            <div
              key={f}
              className={`relative overflow-hidden rounded-3xl bg-rosa-suave ${i === 0 ? "aspect-square" : "aspect-video"}`}
            >
              <Image
                src={urlFoto(f)}
                alt={`Foto ${i + 1} de ${a.nome}`}
                fill
                priority={i === 0}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        <div className="md:sticky md:top-24 md:self-start">
          <p className="text-sm font-extrabold tracking-widest text-rosa">CÓDIGO {a.codigo}</p>
          <h1 className="mt-1 text-5xl font-extrabold">{a.nome}</h1>

          <dl className="mt-6 grid grid-cols-2 gap-3">
            {dados.map(([k, v]) => (
              <div key={k} className="rounded-2xl bg-white p-4">
                <dt className="text-xs font-bold uppercase tracking-wider text-sutil">{k}</dt>
                <dd className="mt-1 text-lg font-bold text-tinta">{v}</dd>
              </div>
            ))}
          </dl>

          {a.caracteristicas && (
            <section className="mt-8">
              <h2 className="text-xl font-bold">Como é</h2>
              <p className="mt-2 leading-relaxed text-sutil">{a.caracteristicas}</p>
            </section>
          )}
          {a.saude && (
            <section className="mt-6">
              <h2 className="text-xl font-bold">Saúde e cuidados</h2>
              <p className="mt-2 leading-relaxed text-sutil">{a.saude}</p>
            </section>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={`/quero-adotar?animal=${a.codigo}`}
              className="rounded-full bg-rosa px-7 py-3.5 font-bold text-white shadow-[0_10px_24px_rgba(201,81,138,.35)] transition hover:-translate-y-0.5 hover:bg-rosa-escuro"
            >
              Quero adotar {a.nome}
            </Link>
            {whats ? (
              <a
                href={whats}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[#1f8f4e] px-7 py-3.5 font-bold text-white transition hover:bg-[#18733f]"
              >
                Chamar no WhatsApp
              </a>
            ) : (
              <span className="rounded-full border border-borda bg-white px-7 py-3.5 text-sm font-bold text-sutil">
                WhatsApp em breve
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
