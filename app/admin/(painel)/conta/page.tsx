import FormSenha from "@/components/admin/FormSenha";
import { Titulo, caixa } from "@/components/admin/ui";
import { usuarioDaEquipe } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

export default async function MinhaConta() {
  const u = await usuarioDaEquipe();

  return (
    <>
      <Titulo sub="Seus dados de acesso e a troca de senha.">Minha conta</Titulo>

      <div className="grid max-w-4xl gap-8 lg:grid-cols-[1fr_1.1fr]">
        <section className={`${caixa} h-fit p-5 sm:p-7`}>
          <span className="grid size-14 place-items-center rounded-full bg-rosa font-display text-2xl font-bold text-white">
            {u?.perfil.nome.charAt(0).toUpperCase()}
          </span>
          <p className="mt-4 font-display text-2xl font-bold text-tinta">{u?.perfil.nome}</p>
          <p className="break-all text-sm text-sutil">{u?.email}</p>
          <span className="mt-3 inline-block rounded-full bg-rosa-suave px-3 py-1 text-xs font-extrabold text-rosa-escuro">
            {u?.perfil.perfil}
          </span>
        </section>

        <section>
          <h2 className="mb-4 text-2xl font-bold">Trocar senha</h2>
          <FormSenha />
        </section>
      </div>
    </>
  );
}
