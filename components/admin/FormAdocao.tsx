"use client";

import { useActionState } from "react";
import { registrarAdocao, type EstadoAdocao } from "@/app/admin/actions";
import { entradaAdmin } from "./ui";

type Opcao = { valor: string; rotulo: string };

export default function FormAdocao({
  animais,
  solicitacoes,
  animalInicial,
  hoje,
}: {
  animais: Opcao[];
  solicitacoes: Opcao[];
  animalInicial: string;
  hoje: string;
}) {
  const [estado, acao, salvando] = useActionState<EstadoAdocao, FormData>(registrarAdocao, {});

  return (
    <form action={acao} className="space-y-4 rounded-3xl border border-borda bg-white shadow-[0_1px_2px_rgba(38,25,31,.04),0_12px_32px_rgba(201,81,138,.07)] p-5 sm:p-7">
      {estado.erro && <p role="alert" className="rounded-2xl bg-red-50 p-3.5 text-sm font-bold text-red-800">{estado.erro}</p>}

      <div>
        <label htmlFor="animal" className="mb-1.5 block text-sm font-bold text-tinta">Animal adotado</label>
        <select id="animal" name="animal" defaultValue={animalInicial} className={entradaAdmin}>
          <option value="">Escolha…</option>
          {animais.map((a) => <option key={a.valor} value={a.valor}>{a.rotulo}</option>)}
        </select>
      </div>

      <div>
        <label htmlFor="solicitacao" className="mb-1.5 block text-sm font-bold text-tinta">
          Quem adotou <span className="font-normal text-sutil">(opcional)</span>
        </label>
        <select id="solicitacao" name="solicitacao" className={entradaAdmin}>
          <option value="">Não vincular a um interessado</option>
          {solicitacoes.map((s) => <option key={s.valor} value={s.valor}>{s.rotulo}</option>)}
        </select>
      </div>

      <div>
        <label htmlFor="data" className="mb-1.5 block text-sm font-bold text-tinta">Data da adoção</label>
        <input id="data" name="data" type="date" defaultValue={hoje} className={entradaAdmin} />
      </div>

      <div>
        <label htmlFor="observacoes" className="mb-1.5 block text-sm font-bold text-tinta">
          Observações <span className="font-normal text-sutil">(opcional)</span>
        </label>
        <textarea id="observacoes" name="observacoes" rows={3} className={entradaAdmin} />
      </div>

      <button disabled={salvando} className="rounded-full bg-azul px-8 py-3.5 font-bold text-white hover:bg-azul-escuro disabled:opacity-60">
        {salvando ? "Registrando…" : "Registrar adoção"}
      </button>
      <p className="text-xs text-sutil">O animal passa a “Adotado” e sai do catálogo. O cadastro fica guardado no histórico.</p>
    </form>
  );
}
