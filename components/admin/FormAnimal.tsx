"use client";

import { useActionState } from "react";
import { salvarAnimal, type EstadoAnimal } from "@/app/admin/actions";
import { entradaAdmin } from "./ui";

type Valores = Record<string, string>;

function Campo({ id, rotulo, erro, children }: { id: string; rotulo: string; erro?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold text-tinta">{rotulo}</label>
      {children}
      {erro && <p role="alert" className="mt-1.5 text-sm font-semibold text-red-700">{erro}</p>}
    </div>
  );
}

export default function FormAnimal({ inicial, codigo }: { inicial: Valores; codigo?: string }) {
  const [estado, acao, salvando] = useActionState<EstadoAnimal, FormData>(salvarAnimal, {
    erros: {},
    valores: inicial,
  });
  const e = estado.erros;
  const v = (k: string) => estado.valores[k] ?? "";

  return (
    <form action={acao} noValidate className="space-y-5 rounded-3xl border border-borda bg-white shadow-[0_1px_2px_rgba(38,25,31,.04),0_12px_32px_rgba(201,81,138,.07)] p-5 sm:p-7">
      {codigo && <input type="hidden" name="codigo" value={codigo} />}
      {e.geral && <p role="alert" className="rounded-2xl bg-red-50 p-3.5 text-sm font-bold text-red-800">{e.geral}</p>}

      <Campo id="nome" rotulo="Nome" erro={e.nome}>
        <input id="nome" name="nome" defaultValue={v("nome")} aria-invalid={!!e.nome} className={entradaAdmin} />
      </Campo>

      <div className="grid gap-5 sm:grid-cols-2">
        <Campo id="especie" rotulo="Espécie" erro={e.especie}>
          <select id="especie" name="especie" defaultValue={v("especie")} aria-invalid={!!e.especie} className={entradaAdmin}>
            <option value="">Escolha…</option>
            <option>Cão</option>
            <option>Gato</option>
          </select>
        </Campo>
        <Campo id="sexo" rotulo="Sexo" erro={e.sexo}>
          <select id="sexo" name="sexo" defaultValue={v("sexo")} aria-invalid={!!e.sexo} className={entradaAdmin}>
            <option value="">Escolha…</option>
            <option>Macho</option>
            <option>Fêmea</option>
          </select>
        </Campo>
        <Campo id="idade" rotulo="Idade aproximada" erro={e.idade}>
          <input id="idade" name="idade" placeholder="Ex.: 2 anos, 8 meses" defaultValue={v("idade")} aria-invalid={!!e.idade} className={entradaAdmin} />
        </Campo>
        <Campo id="porte" rotulo="Porte" erro={e.porte}>
          <select id="porte" name="porte" defaultValue={v("porte")} aria-invalid={!!e.porte} className={entradaAdmin}>
            <option value="">Escolha…</option>
            <option>Pequeno</option>
            <option>Médio</option>
            <option>Grande</option>
          </select>
        </Campo>
      </div>

      <Campo id="caracteristicas" rotulo="Como é (personalidade, convivência)">
        <textarea id="caracteristicas" name="caracteristicas" rows={3} defaultValue={v("caracteristicas")} className={entradaAdmin} />
      </Campo>
      <Campo id="saude" rotulo="Saúde e cuidados (vacinas, castração…)">
        <textarea id="saude" name="saude" rows={3} defaultValue={v("saude")} className={entradaAdmin} />
      </Campo>

      <Campo id="situacao" rotulo="Situação" erro={e.situacao}>
        <select id="situacao" name="situacao" defaultValue={v("situacao") || "Disponível"} className={entradaAdmin}>
          <option>Disponível</option>
          <option>Em processo</option>
          <option>Adotado</option>
        </select>
        <p className="mt-1.5 text-xs text-sutil">Só quem está “Disponível” aparece no site.</p>
      </Campo>

      <button
        disabled={salvando}
        className="rounded-full bg-rosa px-8 py-3.5 font-bold text-white shadow-[0_10px_24px_rgba(201,81,138,.3)] hover:bg-rosa-escuro disabled:opacity-60"
      >
        {salvando ? "Salvando…" : codigo ? "Salvar alterações" : "Cadastrar animal"}
      </button>
    </form>
  );
}
