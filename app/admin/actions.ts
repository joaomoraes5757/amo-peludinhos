"use server";

import { randomInt } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { supabaseAdmin, temChaveAdmin } from "@/lib/supabase-admin";
import { supabaseServidor, usuarioDaEquipe } from "@/lib/supabase-server";

const ESPECIES = ["Cão", "Gato"];
const SEXOS = ["Macho", "Fêmea"];
const PORTES = ["Pequeno", "Médio", "Grande"];
const SITUACOES = ["Disponível", "Em processo", "Adotado"];

async function equipe() {
  const u = await usuarioDaEquipe();
  if (!u) redirect("/admin/login");
  return u;
}

function atualizarTelas() {
  revalidatePath("/");
  revalidatePath("/animais");
  revalidatePath("/admin", "layout");
}

const texto = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();

/* ---------------- Entrar / sair (RF19) ---------------- */

export type EstadoLogin = { erro?: string };

export async function entrar(_: EstadoLogin, fd: FormData): Promise<EstadoLogin> {
  const email = texto(fd, "email");
  const senha = String(fd.get("senha") ?? "");
  if (!email || !senha) return { erro: "Informe e-mail e senha." };

  const db = await supabaseServidor();
  const { error } = await db.auth.signInWithPassword({ email, password: senha });
  if (error) return { erro: "E-mail ou senha inválidos." };

  const u = await usuarioDaEquipe();
  if (!u) {
    await db.auth.signOut();
    return { erro: "Este usuário não tem acesso à área da equipe." };
  }
  redirect("/admin");
}

export async function sair() {
  const db = await supabaseServidor();
  await db.auth.signOut();
  redirect("/admin/login");
}

/* ---------------- Animais (RF01–RF07, RF21) ---------------- */

export type EstadoAnimal = {
  erros: Partial<Record<"nome" | "especie" | "sexo" | "idade" | "porte" | "situacao" | "geral", string>>;
  valores: Record<string, string>;
};

export async function salvarAnimal(_: EstadoAnimal, fd: FormData): Promise<EstadoAnimal> {
  await equipe();
  const codigo = texto(fd, "codigo");
  const v = {
    nome: texto(fd, "nome"),
    especie: texto(fd, "especie"),
    sexo: texto(fd, "sexo"),
    idade: texto(fd, "idade"),
    porte: texto(fd, "porte"),
    caracteristicas: texto(fd, "caracteristicas"),
    saude: texto(fd, "saude"),
    situacao: texto(fd, "situacao") || "Disponível",
  };

  const erros: EstadoAnimal["erros"] = {};
  if (v.nome.length < 2) erros.nome = "Informe o nome do animal.";
  if (!ESPECIES.includes(v.especie)) erros.especie = "Escolha cão ou gato.";
  if (!SEXOS.includes(v.sexo)) erros.sexo = "Escolha o sexo.";
  if (!v.idade) erros.idade = "Informe a idade aproximada. Ex.: 2 anos.";
  if (!PORTES.includes(v.porte)) erros.porte = "Escolha o porte.";
  if (!SITUACOES.includes(v.situacao)) erros.situacao = "Escolha a situação.";
  if (Object.keys(erros).length) return { erros, valores: v };

  const db = await supabaseServidor();
  let codigoFinal = codigo;

  if (codigo) {
    const { error } = await db.from("animais").update(v).eq("codigo", codigo);
    if (error) return { erros: { geral: "Não foi possível salvar. Tente de novo." }, valores: v };
  } else {
    const { data, error } = await db.from("animais").insert(v).select("codigo").single();
    if (error || !data) return { erros: { geral: "Não foi possível cadastrar. Tente de novo." }, valores: v };
    codigoFinal = data.codigo;
  }

  atualizarTelas();
  redirect(`/admin/animais/${codigoFinal}?salvo=1`);
}

export async function mudarSituacaoAnimal(codigo: string, situacao: string) {
  await equipe();
  if (!SITUACOES.includes(situacao)) return;
  const db = await supabaseServidor();
  await db.from("animais").update({ situacao }).eq("codigo", codigo);
  atualizarTelas();
}

export async function excluirAnimal(codigo: string) {
  await equipe();
  const db = await supabaseServidor();
  const { data: animal } = await db.from("animais").select("id,situacao").eq("codigo", codigo).maybeSingle();
  if (!animal) redirect("/admin/animais");
  // Quem está como Adotado fica guardado no histórico (RN02). Para excluir, mude antes a situação.
  if (animal.situacao === "Adotado") redirect(`/admin/animais/${codigo}?erro=adotado`);

  // Adoção antiga de um animal que voltou a outra situação não pode travar a exclusão: sai junto.
  await db.from("adocoes").delete().eq("animal_id", animal.id);

  const { data: fotos } = await db.from("fotos").select("caminho").eq("animal_id", animal.id);
  const arquivos = (fotos ?? []).map((f) => f.caminho).filter((c: string) => !c.startsWith("/") && !c.startsWith("http"));
  if (arquivos.length) await db.storage.from("fotos").remove(arquivos);

  const { error } = await db.from("animais").delete().eq("id", animal.id);
  if (error) redirect(`/admin/animais/${codigo}?erro=excluir`);

  atualizarTelas();
  redirect("/admin/animais?excluido=1");
}

/* ---------------- Fotos (RF03) ---------------- */

export async function registrarFoto(codigo: string, caminho: string) {
  await equipe();
  const db = await supabaseServidor();
  const { data: animal } = await db.from("animais").select("id").eq("codigo", codigo).maybeSingle();
  if (!animal) return { ok: false };
  const { count } = await db.from("fotos").select("id", { count: "exact", head: true }).eq("animal_id", animal.id);
  const { error } = await db.from("fotos").insert({ animal_id: animal.id, caminho, ordem: count ?? 0 });
  atualizarTelas();
  return { ok: !error };
}

export async function excluirFoto(id: string) {
  await equipe();
  const db = await supabaseServidor();
  const { data: foto } = await db.from("fotos").select("caminho").eq("id", id).maybeSingle();
  if (foto && !foto.caminho.startsWith("/") && !foto.caminho.startsWith("http")) {
    await db.storage.from("fotos").remove([foto.caminho]);
  }
  await db.from("fotos").delete().eq("id", id);
  atualizarTelas();
}

/* ---------------- Solicitações (RF14, RF15, RF22, RF23) ---------------- */

export async function atualizarSolicitacao(id: string, situacao: "Pendente" | "Adotou" | "Não adotou") {
  await equipe();
  const db = await supabaseServidor();
  await db.from("solicitacoes").update({ situacao }).eq("id", id);
  atualizarTelas();
}

export async function excluirSolicitacao(id: string) {
  await equipe();
  const db = await supabaseServidor();
  await db.from("solicitacoes").delete().eq("id", id);
  atualizarTelas();
}

export type EstadoSolicitacao = { ok?: boolean; erro?: string };

export async function editarSolicitacao(_: EstadoSolicitacao, fd: FormData): Promise<EstadoSolicitacao> {
  await equipe();
  const dados = {
    nome: texto(fd, "nome"),
    telefone: texto(fd, "telefone"),
    email: texto(fd, "email"),
    cidade: texto(fd, "cidade"),
  };
  if (dados.nome.length < 2 || dados.cidade.length < 2) return { erro: "Confira nome e cidade." };
  if (dados.telefone.replace(/\D/g, "").length < 10) return { erro: "Telefone com DDD, por favor." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dados.email)) return { erro: "E-mail inválido." };

  const db = await supabaseServidor();
  const { error } = await db.from("solicitacoes").update(dados).eq("id", texto(fd, "id"));
  if (error) return { erro: "Não foi possível salvar." };
  atualizarTelas();
  return { ok: true };
}

/* ---------------- Adoções (RF16, RF17, RN01, RN02) ---------------- */

export type EstadoAdocao = { erro?: string };

export async function registrarAdocao(_: EstadoAdocao, fd: FormData): Promise<EstadoAdocao> {
  await equipe();
  const codigo = texto(fd, "animal");
  const solicitacao = texto(fd, "solicitacao");
  const data = texto(fd, "data");
  if (!codigo) return { erro: "Escolha o animal adotado." };
  if (!data) return { erro: "Informe a data da adoção." };

  const db = await supabaseServidor();
  const { data: animal } = await db.from("animais").select("id,situacao").eq("codigo", codigo).maybeSingle();
  if (!animal) return { erro: "Animal não encontrado." };
  if (animal.situacao === "Adotado") return { erro: "Este animal já consta como adotado." };

  const { error } = await db.from("adocoes").insert({
    animal_id: animal.id,
    solicitacao_id: solicitacao || null,
    concluida_em: data,
    observacoes: texto(fd, "observacoes"),
  });
  if (error) return { erro: "Não foi possível registrar a adoção." };

  await db.from("animais").update({ situacao: "Adotado" }).eq("id", animal.id); // RN02
  if (solicitacao) await db.from("solicitacoes").update({ situacao: "Adotou" }).eq("id", solicitacao);

  atualizarTelas();
  redirect("/admin/adocoes?registrada=1");
}

/* ---------------- Equipe (RF20: só o Responsável) ---------------- */

export type EstadoColaborador = {
  erro?: string;
  criado?: { nome: string; email: string; senha: string; perfil: string };
};

async function soResponsavel() {
  const u = await usuarioDaEquipe();
  if (!u || u.perfil.perfil !== "Responsável") redirect("/admin");
  return u;
}

// Senha fácil de ditar: sem letras que se confundem (0/O, 1/l/I).
function gerarSenha() {
  const letras = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({ length: 10 }, () => letras[randomInt(letras.length)]).join("");
}

export async function criarColaborador(_: EstadoColaborador, fd: FormData): Promise<EstadoColaborador> {
  await soResponsavel();
  const nome = texto(fd, "nome");
  const email = texto(fd, "email").toLowerCase();
  const perfil = texto(fd, "perfil") === "Responsável" ? "Responsável" : "Colaborador";
  const digitada = String(fd.get("senha") ?? "");

  if (nome.length < 2) return { erro: "Informe o nome da pessoa." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { erro: "Informe um e-mail válido." };
  if (digitada && digitada.length < 8) return { erro: "A senha precisa ter pelo menos 8 caracteres." };
  if (!temChaveAdmin()) return { erro: "Falta configurar a chave de administrador do servidor." };

  const senha = digitada || gerarSenha();
  const admin = supabaseAdmin();

  const { data, error } = await admin.auth.admin.createUser({ email, password: senha, email_confirm: true });
  if (error || !data.user) {
    const jaExiste = /already|registered|exists/i.test(error?.message ?? "");
    return { erro: jaExiste ? "Já existe um acesso com este e-mail." : "Não foi possível criar o acesso. Tente de novo." };
  }

  const { error: erroPerfil } = await admin.from("perfis").insert({ id: data.user.id, nome, perfil });
  if (erroPerfil) {
    await admin.auth.admin.deleteUser(data.user.id); // não deixa acesso "sem perfil" para trás
    return { erro: "Não foi possível salvar a pessoa. Tente de novo." };
  }

  revalidatePath("/admin/equipe");
  return { criado: { nome, email, senha, perfil } };
}

export async function removerAcesso(id: string) {
  const eu = await soResponsavel();
  if (id === eu.perfil.id) return; // ninguém remove o próprio acesso

  const db = await supabaseServidor();
  const { data: alvo } = await db.from("perfis").select("perfil").eq("id", id).maybeSingle();
  if (!alvo) return;
  if (alvo.perfil === "Responsável") {
    const { count } = await db.from("perfis").select("id", { count: "exact", head: true }).eq("perfil", "Responsável");
    if ((count ?? 0) <= 1) return; // sempre sobra pelo menos um Responsável
  }

  await supabaseAdmin().auth.admin.deleteUser(id); // o perfil some junto (ON DELETE CASCADE)
  revalidatePath("/admin/equipe");
}

/* ---------------- Minha conta: trocar a própria senha ---------------- */

export type EstadoSenha = { ok?: boolean; erro?: string };

export async function trocarSenha(_: EstadoSenha, fd: FormData): Promise<EstadoSenha> {
  await equipe();
  const atual = String(fd.get("atual") ?? "");
  const nova = String(fd.get("nova") ?? "");
  const confirmar = String(fd.get("confirmar") ?? "");

  if (!atual) return { erro: "Informe a senha atual." };
  if (nova.length < 8) return { erro: "A nova senha precisa ter pelo menos 8 caracteres." };
  if (nova !== confirmar) return { erro: "A confirmação não é igual à nova senha." };
  if (nova === atual) return { erro: "Escolha uma senha diferente da atual." };

  const db = await supabaseServidor();
  const { data } = await db.auth.getUser();
  if (!data.user?.email) redirect("/admin/login");

  // Confere a senha atual antes de trocar (protege se alguém usar o computador emprestado).
  const { error: erroAtual } = await db.auth.signInWithPassword({ email: data.user.email, password: atual });
  if (erroAtual) return { erro: "A senha atual está incorreta." };

  const { error } = await db.auth.updateUser({ password: nova });
  if (error) return { erro: "Não foi possível trocar a senha. Tente de novo." };
  return { ok: true };
}

/* ---------------- Adoção direto do cartão do interessado ---------------- */

// Uma ação só: registra a adoção, o animal vira Adotado (RN02) e a solicitação vira Concluída.
export async function adotarDaSolicitacao(id: string) {
  await equipe();
  const db = await supabaseServidor();

  const { data: s } = await db.from("solicitacoes").select("id,animal_id").eq("id", id).maybeSingle();
  if (!s?.animal_id) redirect("/admin/solicitacoes?erro=sem-animal");
  const { data: animal } = await db.from("animais").select("id,situacao").eq("id", s.animal_id).maybeSingle();
  if (!animal) redirect("/admin/solicitacoes?erro=sem-animal");
  if (animal.situacao === "Adotado") redirect("/admin/solicitacoes?erro=ja-adotado");

  // Sobra de uma adoção antiga (animal que voltou a Disponível) bloquearia o novo registro.
  await db.from("adocoes").delete().eq("animal_id", animal.id);

  const hoje = new Date().toLocaleDateString("sv-SE", { timeZone: "America/Sao_Paulo" }); // AAAA-MM-DD
  const { error } = await db
    .from("adocoes")
    .insert({ animal_id: animal.id, solicitacao_id: s.id, concluida_em: hoje, observacoes: "" });
  if (error) redirect("/admin/solicitacoes?erro=falhou");

  await db.from("animais").update({ situacao: "Adotado" }).eq("id", animal.id);
  await db.from("solicitacoes").update({ situacao: "Adotou" }).eq("id", s.id);
  atualizarTelas();
}
