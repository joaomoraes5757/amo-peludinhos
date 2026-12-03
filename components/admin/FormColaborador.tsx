"use client";

import { useActionState, useState } from "react";
import { criarColaborador, type EstadoColaborador } from "@/app/admin/actions";
import { caixa, entradaAdmin } from "./ui";

export default function FormColaborador({ ativo }: { ativo: boolean }) {
  const [estado, acao, salvando] = useActionState<EstadoColaborador, FormData>(criarColaborador, {});
  const [copiado, setCopiado] = useState(false);

  async function copiar(texto: string) {
    try {
      await navigator.clipboard.writeText(texto);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      /* sem permissão de copiar: a pessoa copia na mão */
    }
  }

  if (estado.criado) {
    const c = estado.criado;
    const msg = `Acesso à área da equipe da Amo Peludinhos\nSite: ${typeof window !== "undefined" ? window.location.origin : ""}/admin\nE-mail: ${c.email}\nSenha: ${c.senha}\n\nDepois de entrar, você pode trocar a senha em "Minha conta".`;
    return (
      <div role="status" className={`${caixa} border-green-200 p-6`}>
        <p className="text-sm font-extrabold uppercase tracking-wider text-green-700">Acesso criado!</p>
        <h3 className="mt-1 text-2xl font-bold">{c.nome} já pode entrar</h3>
        <dl className="mt-4 space-y-2 rounded-2xl bg-creme p-4 text-sm">
          <div><dt className="font-bold text-sutil">E-mail</dt><dd className="break-all font-semibold text-tinta">{c.email}</dd></div>
          <div><dt className="font-bold text-sutil">Senha</dt><dd className="font-mono text-lg font-bold text-tinta">{c.senha}</dd></div>
        </dl>
        <p className="mt-3 text-sm font-bold text-amber-800">
          Anote ou copie agora: por segurança, a senha não aparece de novo.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => copiar(msg)}
            className="rounded-full bg-rosa px-6 py-2.5 text-sm font-bold text-white hover:bg-rosa-escuro"
          >
            {copiado ? "Copiado!" : "Copiar mensagem para enviar"}
          </button>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-full border border-borda px-6 py-2.5 text-sm font-bold text-texto hover:bg-neutral-50"
          >
            Cadastrar outra pessoa
          </button>
        </div>
      </div>
    );
  }

  return (
    <form action={acao} className={`${caixa} space-y-4 p-5 sm:p-7`}>
      {!ativo && (
        <p role="alert" className="rounded-2xl bg-amber-50 p-3.5 text-sm font-bold text-amber-800">
          O cadastro de voluntários ainda não está ativado neste servidor (falta a chave de administrador).
        </p>
      )}
      {estado.erro && (
        <p role="alert" className="rounded-2xl bg-red-50 p-3.5 text-sm font-bold text-red-800">{estado.erro}</p>
      )}

      <div>
        <label htmlFor="nome" className="mb-1.5 block text-sm font-bold text-tinta">Nome</label>
        <input id="nome" name="nome" autoComplete="off" className={entradaAdmin} />
      </div>
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-bold text-tinta">E-mail</label>
        <input id="email" name="email" type="email" autoComplete="off" className={entradaAdmin} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="perfil" className="mb-1.5 block text-sm font-bold text-tinta">Tipo de acesso</label>
          <select id="perfil" name="perfil" defaultValue="Colaborador" className={entradaAdmin}>
            <option>Colaborador</option>
            <option>Responsável</option>
          </select>
        </div>
        <div>
          <label htmlFor="senha" className="mb-1.5 block text-sm font-bold text-tinta">
            Senha <span className="font-normal text-sutil">(opcional)</span>
          </label>
          <input id="senha" name="senha" type="text" autoComplete="off" placeholder="Deixe vazio para gerar" className={entradaAdmin} />
        </div>
      </div>
      <p className="text-xs text-sutil">
        Colaborador cadastra animais e cuida dos interessados. Responsável também gerencia a equipe.
      </p>
      <button
        disabled={salvando || !ativo}
        className="rounded-full bg-rosa px-8 py-3.5 font-bold text-white shadow-[0_10px_24px_rgba(201,81,138,.3)] hover:bg-rosa-escuro disabled:opacity-50"
      >
        {salvando ? "Criando…" : "Criar acesso"}
      </button>
    </form>
  );
}
