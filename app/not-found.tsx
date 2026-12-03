import Link from "next/link";
import Cabecalho from "@/components/Cabecalho";
import Rodape from "@/components/Rodape";

export default function NaoEncontrado() {
  return (
    <>
      <Cabecalho />
      <main className="flex-1">
        <div className="mx-auto grid w-[min(560px,100%-32px)] place-items-center py-24 text-center">
          <p aria-hidden className="text-6xl">🐾</p>
          <h1 className="mt-4 text-4xl font-extrabold">Página não encontrada</h1>
          <p className="mt-3 text-sutil">
            Essa página não existe, ou o animal já encontrou uma família e saiu da lista.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/animais" className="rounded-full bg-rosa px-7 py-3.5 font-bold text-white hover:bg-rosa-escuro">
              Ver animais disponíveis
            </Link>
            <Link href="/" className="rounded-full border-2 border-rosa/40 px-7 py-3 font-bold text-rosa-escuro hover:bg-white">
              Voltar ao início
            </Link>
          </div>
        </div>
      </main>
      <Rodape />
    </>
  );
}
