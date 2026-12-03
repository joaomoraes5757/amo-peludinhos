"use client";

import Link from "next/link";
import { useActionState } from "react";
import { enviarInteresse, type EstadoForm } from "./actions";

const inicial: EstadoForm = { ok: false, erros: {}, valores: {} };

function Campo({
  id,
  rotulo,
  erro,
  opcional,
  children,
}: {
  id: string;
  rotulo: string;
  erro?: string;
  opcional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold text-tinta">
        {rotulo}{" "}
        {opcional ? (
          <span className="font-normal text-sutil">(opcional)</span>
        ) : (
          <span aria-hidden className="text-rosa">*</span>
        )}
      </label>
      {children}
      {erro && (
        <p id={`${id}-erro`} role="alert" className="mt-1.5 text-sm font-semibold text-red-700">
          {erro}
        </p>
      )}
    </div>
  );
}

const entrada =
  "w-full rounded-2xl border border-borda bg-white px-4 py-3 text-base text-tinta outline-none transition placeholder:text-neutral-400 focus:border-rosa focus:ring-4 focus:ring-rosa/15 aria-[invalid=true]:border-red-500";

export default function FormInteresse({ codigoInicial }: { codigoInicial: string }) {
  const [estado, acao, enviando] = useActionState(enviarInteresse, inicial);

  if (estado.ok) {
    return (
      <div role="status" className="rounded-3xl bg-white p-10 text-center shadow-sm">
        <p className="text-5xl">🐾</p>
        <h2 className="mt-4 text-2xl font-bold">Interesse enviado!</h2>
        <p className="mt-2 text-sutil">
          Obrigado. A equipe da Amo Peludinhos vai entrar em contato com você em breve.
        </p>
        <Link href="/animais" className="mt-6 inline-block font-bold text-rosa-escuro hover:underline">
          Ver outros animais
        </Link>
      </div>
    );
  }

  const e = estado.erros;
  const val = (k: string, padrao = "") => estado.valores[k] ?? padrao;

  return (
    <form action={acao} noValidate className="space-y-5 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
      {e.geral && (
        <p role="alert" className="rounded-2xl bg-red-50 p-4 text-sm font-bold text-red-800">
          {e.geral}
        </p>
      )}
      <Campo id="nome" rotulo="Nome completo" erro={e.nome}>
        <input id="nome" name="nome" autoComplete="name" defaultValue={val("nome")}
          aria-invalid={!!e.nome} aria-describedby={e.nome ? "nome-erro" : undefined} className={entrada} />
      </Campo>
      <div className="grid gap-5 sm:grid-cols-2">
        <Campo id="telefone" rotulo="Telefone / WhatsApp" erro={e.telefone}>
          <input id="telefone" name="telefone" type="tel" autoComplete="tel" placeholder="(47) 99999-9999"
            defaultValue={val("telefone")} aria-invalid={!!e.telefone}
            aria-describedby={e.telefone ? "telefone-erro" : undefined} className={entrada} />
        </Campo>
        <Campo id="email" rotulo="E-mail" erro={e.email}>
          <input id="email" name="email" type="email" autoComplete="email" defaultValue={val("email")}
            aria-invalid={!!e.email} aria-describedby={e.email ? "email-erro" : undefined} className={entrada} />
        </Campo>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Campo id="cidade" rotulo="Cidade" erro={e.cidade}>
          <input id="cidade" name="cidade" autoComplete="address-level2" defaultValue={val("cidade")}
            aria-invalid={!!e.cidade} aria-describedby={e.cidade ? "cidade-erro" : undefined} className={entrada} />
        </Campo>
        <Campo id="codigo" rotulo="Código do animal" opcional erro={e.codigo}>
          <input id="codigo" name="codigo" placeholder="Ex.: AP-0001" defaultValue={val("codigo", codigoInicial)}
            aria-invalid={!!e.codigo} aria-describedby={e.codigo ? "codigo-erro" : undefined} className={entrada} />
        </Campo>
      </div>
      <button
        type="submit"
        disabled={enviando}
        className="w-full rounded-full bg-rosa px-7 py-4 font-bold text-white shadow-[0_10px_24px_rgba(201,81,138,.35)] transition hover:bg-rosa-escuro disabled:opacity-60"
      >
        {enviando ? "Enviando…" : "Enviar interesse"}
      </button>
      <p className="text-xs leading-relaxed text-sutil">
        Seus dados ficam disponíveis só para a equipe autorizada e são usados apenas para o contato sobre a adoção.
      </p>
    </form>
  );
}
