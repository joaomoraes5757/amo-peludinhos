import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { usuarioDaEquipe } from "@/lib/supabase-server";
import FormLogin from "./FormLogin";

export const metadata = { title: "Entrar · Área da equipe" };

export default async function Login() {
  if (await usuarioDaEquipe()) redirect("/admin");

  return (
    <div className="grid min-h-screen bg-creme lg:grid-cols-[1.05fr_1fr]">
      {/* Foto (só em telas grandes) */}
      <div className="relative hidden overflow-hidden bg-rosa-escuro lg:block">
        <Image
          src="/fundos/familia-c.jpg"
          alt=""
          fill
          priority
          sizes="52vw"
          className="object-cover object-[40%_50%]"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-rosa-escuro/90 via-rosa-escuro/30 to-rosa-escuro/20" />
        <div className="absolute inset-x-0 bottom-0 p-12 text-white">
          <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-white/80">Amo Peludinhos Itajaí</p>
          <p className="mt-3 max-w-md font-display text-4xl font-bold leading-tight">
            Cada cadastro aqui é uma chance de um lar.
          </p>
        </div>
      </div>

      {/* Formulário */}
      <div className="patas grid place-items-center px-4 py-10">
        <div className="w-full max-w-sm">
          <div className="mb-7 text-center">
            <Image
              src="/ong/perfil.jpg"
              alt=""
              width={80}
              height={80}
              className="mx-auto size-20 rounded-full shadow-xl ring-4 ring-white"
            />
            <h1 className="mt-5 text-3xl font-extrabold sm:text-4xl">Área da equipe</h1>
            <p className="mt-1.5 text-sm text-sutil">Entre com seu e-mail e senha para cuidar dos peludinhos.</p>
          </div>
          <FormLogin />
          <p className="mt-6 text-center text-sm">
            <Link href="/" className="font-bold text-rosa-escuro hover:underline">← Voltar ao site</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
