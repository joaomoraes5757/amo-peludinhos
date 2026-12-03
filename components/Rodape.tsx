import Image from "next/image";
import Link from "next/link";
import { INSTAGRAM_URL } from "@/lib/config";

export default function Rodape() {
  return (
    <footer className="mt-24 bg-tinta text-white/80">
      <div className="mx-auto grid w-[min(1120px,100%-32px)] gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Image src="/ong/perfil.jpg" alt="" width={56} height={56} className="mb-4 size-14 rounded-full" />
          <p className="font-display text-2xl font-bold text-white">Amo Peludinhos Itajaí</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed">
            Protetora independente de cães e gatos. Resgate, cuidado e adoção responsável,
            sempre com informação clara sobre cada animal.
          </p>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-rosa">Navegue</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/animais" className="hover:text-white">
                Animais disponíveis
              </Link>
            </li>
            <li>
              <Link href="/quero-adotar" className="hover:text-white">
                Quero adotar
              </Link>
            </li>
            <li>
              <Link href="/admin" className="hover:text-white">
                Área da equipe
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-rosa">Redes</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="hover:text-white">
                Instagram @amopeludinhos_itajai
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
