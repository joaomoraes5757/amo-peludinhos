import Image from "next/image";
import Link from "next/link";
import type { Animal } from "@/lib/animais";
import { urlFoto } from "@/lib/supabase";

const COM_MOUSE = "[@media(hover:hover)]";

export default function CartaoAnimal({ animal, indice = 0 }: { animal: Animal; indice?: number }) {
  return (
    <Link
      href={`/animais/${animal.codigo}`}
      style={{ "--i": indice } as React.CSSProperties}
      className={`entra group block overflow-hidden rounded-3xl border border-borda bg-white shadow-[0_1px_2px_rgba(38,25,31,.04),0_12px_32px_rgba(201,81,138,.08)] transition-[transform,box-shadow] duration-300 ease-[var(--ease-out)] active:scale-[0.98] ${COM_MOUSE}:hover:-translate-y-1.5 ${COM_MOUSE}:hover:shadow-[0_22px_48px_rgba(201,81,138,.22)]`}
    >
      <div className="relative aspect-square overflow-hidden bg-rosa-suave">
        {animal.fotos[0] && (
          <Image
            src={urlFoto(animal.fotos[0])}
            alt={`Foto de ${animal.nome}, ${animal.especie.toLowerCase()} para adoção`}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className={`object-cover transition-transform duration-500 ease-[var(--ease-out)] ${COM_MOUSE}:group-hover:scale-105`}
          />
        )}
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[0.7rem] font-extrabold tracking-wider text-rosa-escuro backdrop-blur">
          {animal.codigo}
        </span>
        {/* Aparece ao passar o mouse (só em computador) */}
        <span
          aria-hidden
          className={`absolute inset-x-0 bottom-0 hidden translate-y-2 bg-gradient-to-t from-tinta/70 to-transparent px-4 pb-3 pt-10 text-sm font-bold text-white opacity-0 transition-[opacity,transform] duration-300 ease-[var(--ease-out)] ${COM_MOUSE}:block ${COM_MOUSE}:group-hover:translate-y-0 ${COM_MOUSE}:group-hover:opacity-100`}
        >
          Conhecer {animal.nome} →
        </span>
      </div>
      <div className="p-4 sm:p-5">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-display text-xl font-bold">{animal.nome}</h3>
          <span className="text-sm text-sutil">{animal.idade}</span>
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5 text-xs font-bold">
          <span className="rounded-full bg-azul-suave px-2.5 py-1 text-azul-escuro">{animal.especie}</span>
          <span className="rounded-full bg-rosa-suave px-2.5 py-1 text-rosa-escuro">{animal.porte}</span>
          <span className="rounded-full bg-neutral-100 px-2.5 py-1 text-texto">{animal.sexo}</span>
        </div>
      </div>
    </Link>
  );
}
