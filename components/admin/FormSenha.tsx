"use client";

import { useActionState, useRef } from "react";
import { trocarSenha, type EstadoSenha } from "@/app/admin/actions";
import { caixa, entradaAdmin } from "./ui";

export default function FormSenha() {
  const [estado, acao, salvando] = useActionState<EstadoSenha, FormData>(async (anterior, fd) => {
    const r = await trocarSenha(anterior, fd);
    if (r.ok) formulario.current?.reset();
    return r;
  }, {});
  const formulario = useRef<HTMLFormElement>(null);

  return (
    <form ref={formulario} action={acao} className={`${caixa} space-y-4 p-5 sm:p-7`}>
      {estado.erro && <p role="alert" className="rounded-2xl bg-red-50 p-3.5 text-sm font-bold text-red-800">{estado.erro}</p>}
      {estado.ok && <p role="status" className="rounded-2xl bg-green-50 p-3.5 text-sm font-bold text-green-800">Senha trocada! Use a nova senha na próxima vez que entrar.</p>}

      <div>
        <label htmlFor="atual" className="mb-1.5 block text-sm font-bold text-tinta">Senha atual</label>
        <input id="atual" name="atual" type="password" autoComplete="current-password" className={entradaAdmin} />
      </div>
      <div>
        <label htmlFor="nova" className="mb-1.5 block text-sm font-bold text-tinta">Nova senha</label>
        <input id="nova" name="nova" type="password" autoComplete="new-password" className={entradaAdmin} />
        <p className="mt-1.5 text-xs text-sutil">Pelo menos 8 caracteres.</p>
      </div>
      <div>
        <label htmlFor="confirmar" className="mb-1.5 block text-sm font-bold text-tinta">Repita a nova senha</label>
        <input id="confirmar" name="confirmar" type="password" autoComplete="new-password" className={entradaAdmin} />
      </div>
      <button
        disabled={salvando}
        className="rounded-full bg-rosa px-8 py-3.5 font-bold text-white shadow-[0_10px_24px_rgba(201,81,138,.3)] hover:bg-rosa-escuro disabled:opacity-60"
      >
        {salvando ? "Trocando…" : "Trocar senha"}
      </button>
    </form>
  );
}
