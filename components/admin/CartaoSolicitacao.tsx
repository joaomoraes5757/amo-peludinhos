"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState, useState } from "react";
import { urlFoto } from "@/lib/supabase";
import {
  adotarDaSolicitacao,
  atualizarSolicitacao,
  editarSolicitacao,
  excluirSolicitacao,
  type EstadoSolicitacao,
} from "@/app/admin/actions";
import BotaoConfirmar from "./BotaoConfirmar";
import { Etiqueta, entradaAdmin } from "./ui";

export type Solicitacao = {
  id: string;
  nome: string;
  telefone: string;
  email: string;
  cidade: string;
  situacao: "Pendente" | "Adotou" | "Não adotou" | "Concluído"; // "Concluído" é legado
  criado_em: string;
  animais: { codigo: string; nome: string; fotos?: { caminho: string; ordem: number }[] } | null;
};

export default function CartaoSolicitacao({ s }: { s: Solicitacao }) {
  const [editando, setEditando] = useState(false);
  const [estado, acao, salvando] = useActionState<EstadoSolicitacao, FormData>(editarSolicitacao, {});
  const pendente = s.situacao === "Pendente";
  const foto = [...(s.animais?.fotos ?? [])].sort((a, b) => a.ordem - b.ordem)[0]?.caminho;
  const zap = s.telefone.replace(/\D/g, "");
  // Telefone já com 55 (ex.: +55 47 9...) não leva outro 55 na frente.
  const numeroZap = zap.length >= 12 && zap.startsWith("55") ? zap : `55${zap}`;
  const primeiroNome = s.nome.trim().split(/\s+/)[0];
  const mensagem = s.animais
    ? `Olá, ${primeiroNome}! Aqui é da Amo Peludinhos Itajaí. Vimos que você tem interesse em adotar ${s.animais.nome} (código ${s.animais.codigo}). Podemos conversar sobre a adoção?`
    : `Olá, ${primeiroNome}! Aqui é da Amo Peludinhos Itajaí. Recebemos o seu interesse em adotar um de nossos peludinhos. Podemos conversar sobre a adoção?`;

  return (
    <li className="rounded-3xl border border-borda bg-white shadow-[0_1px_2px_rgba(38,25,31,.04),0_12px_32px_rgba(201,81,138,.07)] p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-display text-xl font-bold text-tinta">{s.nome}</p>
          <p className="text-sm text-sutil">
            {new Date(s.criado_em).toLocaleDateString("pt-BR")} · {s.cidade}
          </p>
        </div>
        <Etiqueta valor={s.situacao} />
      </div>

      <dl className="mt-4 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
        <div><dt className="font-bold text-sutil">Telefone</dt><dd>{s.telefone}</dd></div>
        <div><dt className="font-bold text-sutil">E-mail</dt><dd className="break-all">{s.email}</dd></div>
        <div className="sm:col-span-2">
          <dt className="font-bold text-sutil">Animal de interesse</dt>
          {s.animais ? (
            <dd className="mt-2">
              <Link
                href={`/admin/animais/${s.animais.codigo}`}
                className="inline-flex items-center gap-3 rounded-2xl border border-borda bg-creme p-2 pr-4 transition-colors hover:border-rosa/50"
              >
                <span className="relative grid size-16 shrink-0 place-items-center overflow-hidden rounded-xl bg-rosa-suave">
                  {foto ? (
                    <Image src={urlFoto(foto)} alt={`Foto de ${s.animais.nome}`} fill sizes="64px" className="object-cover" />
                  ) : (
                    <span aria-hidden className="text-2xl opacity-50">🐾</span>
                  )}
                </span>
                <span>
                  <span className="block font-display text-lg font-bold text-tinta">{s.animais.nome}</span>
                  <span className="block text-xs font-extrabold tracking-wider text-rosa">{s.animais.codigo}</span>
                </span>
              </Link>
            </dd>
          ) : (
            <dd>Não informado</dd>
          )}
        </div>
      </dl>

      <div className="mt-5 flex flex-wrap gap-2">
        {s.animais && pendente && (
          <BotaoConfirmar
            action={adotarDaSolicitacao.bind(null, s.id)}
            mensagem={`Registrar a adoção de ${s.animais.nome} para ${s.nome}? O animal passa a “Adotado” e sai do site.`}
            className="rounded-full bg-azul px-5 py-2.5 text-sm font-bold text-white hover:bg-azul-escuro"
          >
            Registrar adoção
          </BotaoConfirmar>
        )}
        {pendente ? (
          <BotaoConfirmar
            action={atualizarSolicitacao.bind(null, s.id, "Não adotou")}
            mensagem={`Marcar que ${s.nome} NÃO adotou? O animal continua no site.`}
            className="rounded-full bg-rosa px-5 py-2.5 text-sm font-bold text-white hover:bg-rosa-escuro"
          >
            Não adotou
          </BotaoConfirmar>
        ) : (
          <BotaoConfirmar
            action={atualizarSolicitacao.bind(null, s.id, "Pendente")}
            mensagem="Voltar esta solicitação para Pendente? (Se já havia uma adoção registrada, ela continua no histórico.)"
            className="rounded-full border border-borda px-5 py-2.5 text-sm font-bold text-texto hover:bg-neutral-50"
          >
            Reabrir
          </BotaoConfirmar>
        )}
        {zap.length >= 10 && (
          <a
            href={`https://wa.me/${numeroZap}?text=${encodeURIComponent(mensagem)}`}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-green-300 px-5 py-2.5 text-sm font-bold text-green-800 hover:bg-green-50"
          >
            Chamar no WhatsApp
          </a>
        )}
        <button
          type="button"
          onClick={() => setEditando((v) => !v)}
          className="rounded-full border border-borda px-5 py-2.5 text-sm font-bold text-texto hover:bg-neutral-50"
        >
          {editando ? "Fechar" : "Editar dados"}
        </button>
        <BotaoConfirmar
          action={excluirSolicitacao.bind(null, s.id)}
          mensagem={`Excluir a solicitação de ${s.nome}? Isso não pode ser desfeito.`}
          className="rounded-full border border-red-200 px-5 py-2.5 text-sm font-bold text-red-700 hover:bg-red-50"
        >
          Excluir
        </BotaoConfirmar>
      </div>

      {editando && (
        <form action={acao} className="mt-5 grid gap-3 rounded-2xl bg-creme p-4 sm:grid-cols-2">
          <input type="hidden" name="id" value={s.id} />
          <input name="nome" defaultValue={s.nome} aria-label="Nome" className={entradaAdmin} />
          <input name="telefone" defaultValue={s.telefone} aria-label="Telefone" className={entradaAdmin} />
          <input name="email" defaultValue={s.email} aria-label="E-mail" className={entradaAdmin} />
          <input name="cidade" defaultValue={s.cidade} aria-label="Cidade" className={entradaAdmin} />
          <div className="flex items-center gap-3 sm:col-span-2">
            <button disabled={salvando} className="rounded-full bg-rosa px-6 py-2.5 text-sm font-bold text-white hover:bg-rosa-escuro disabled:opacity-60">
              {salvando ? "Salvando…" : "Salvar"}
            </button>
            {estado.erro && <p role="alert" className="text-sm font-bold text-red-700">{estado.erro}</p>}
            {estado.ok && <p role="status" className="text-sm font-bold text-green-700">Salvo!</p>}
          </div>
        </form>
      )}
    </li>
  );
}
