"use server";

import { supabasePublico } from "@/lib/supabase";

export type EstadoForm = {
  ok: boolean;
  erros: Partial<Record<"nome" | "telefone" | "email" | "cidade" | "codigo" | "geral", string>>;
  valores: Record<string, string>;
};

// RF11–RF13: valida os campos, registra a solicitação como "Pendente".
export async function enviarInteresse(_: EstadoForm, dados: FormData): Promise<EstadoForm> {
  const v = (k: string) => String(dados.get(k) ?? "").trim();
  const valores = {
    nome: v("nome"),
    telefone: v("telefone"),
    email: v("email"),
    cidade: v("cidade"),
    codigo: v("codigo").toUpperCase(),
  };
  const erros: EstadoForm["erros"] = {};

  if (valores.nome.length < 2) erros.nome = "Informe seu nome.";
  if (valores.telefone.replace(/\D/g, "").length < 10)
    erros.telefone = "Informe um telefone com DDD. Ex.: (47) 99999-9999.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valores.email)) erros.email = "Informe um e-mail válido.";
  if (valores.cidade.length < 2) erros.cidade = "Informe sua cidade.";

  const db = supabasePublico();
  let animalId: string | null = null;
  if (valores.codigo) {
    const { data } = await db
      .from("animais")
      .select("id")
      .eq("codigo", valores.codigo)
      .eq("situacao", "Disponível")
      .maybeSingle();
    if (!data) erros.codigo = "Código não encontrado entre os disponíveis. Deixe em branco se não souber.";
    else animalId = data.id;
  }

  if (Object.keys(erros).length) return { ok: false, erros, valores };

  const { error } = await db.from("solicitacoes").insert({
    animal_id: animalId,
    nome: valores.nome,
    telefone: valores.telefone,
    email: valores.email,
    cidade: valores.cidade,
  });
  if (error)
    return {
      ok: false,
      erros: { geral: "Não foi possível enviar agora. Tente de novo em instantes." },
      valores,
    };

  return { ok: true, erros: {}, valores: {} };
}
