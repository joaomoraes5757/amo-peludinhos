"use client";

import { useActionState } from "react";
import { entrar, type EstadoLogin } from "../actions";

const entrada =
  "w-full rounded-2xl border border-borda bg-white px-4 py-3 text-base text-tinta outline-none transition focus:border-rosa focus:ring-4 focus:ring-rosa/15";

export default function FormLogin() {
  const [estado, acao, enviando] = useActionState<EstadoLogin, FormData>(entrar, {});
  return (
    <form action={acao} className="space-y-4 rounded-3xl bg-white p-6 shadow-sm sm:p-7">
      {estado.erro && (
        <p role="alert" className="rounded-2xl bg-red-50 p-3.5 text-sm font-bold text-red-800">
          {estado.erro}
        </p>
      )}
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-bold text-tinta">E-mail</label>
        <input id="email" name="email" type="email" autoComplete="username" className={entrada} />
      </div>
      <div>
        <label htmlFor="senha" className="mb-1.5 block text-sm font-bold text-tinta">Senha</label>
        <input id="senha" name="senha" type="password" autoComplete="current-password" className={entrada} />
      </div>
      <button
        disabled={enviando}
        className="w-full rounded-full bg-rosa px-7 py-3.5 font-bold text-white shadow-[0_10px_24px_rgba(201,81,138,.3)] hover:bg-rosa-escuro disabled:opacity-60"
      >
        {enviando ? "Entrando…" : "Entrar"}
      </button>
    </form>
  );
}
