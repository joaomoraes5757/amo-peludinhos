import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "/animais", rotulo: "Animais" },
  { href: "/#como-funciona", rotulo: "Como adotar" },
  { href: "/#sobre", rotulo: "Sobre" },
];

export default function Cabecalho() {
  return (
    <header className="sticky top-0 z-30 border-b border-borda bg-creme/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-[min(1120px,100%-32px)] items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 text-tinta">
          <Image
            src="/ong/perfil.jpg"
            alt=""
            width={44}
            height={44}
            className="size-11 rounded-full"
          />
          <span className="font-display text-lg font-bold leading-none">
            Amo Peludinhos
            <small className="block font-sans text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-rosa">
              Itajaí · SC
            </small>
          </span>
        </Link>

        <nav className="flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="hidden rounded-full px-3.5 py-2 text-sm font-semibold hover:bg-rosa-suave hover:text-rosa-escuro sm:block"
            >
              {l.rotulo}
            </Link>
          ))}
          <Link
            href="/quero-adotar"
            className="rounded-full bg-rosa px-4 py-2 text-sm font-bold text-white transition hover:bg-rosa-escuro"
          >
            Quero adotar
          </Link>
        </nav>
      </div>
    </header>
  );
}
