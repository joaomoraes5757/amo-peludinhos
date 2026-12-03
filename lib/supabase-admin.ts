import { createClient } from "@supabase/supabase-js";

// Cliente com a chave de ADMINISTRADOR (service_role). SECRETA: só no servidor,
// nunca em componente de navegador e nunca com o prefixo NEXT_PUBLIC_.
// Usado apenas para o Responsável criar/remover acessos da equipe (RF20).
export const temChaveAdmin = () => !!process.env.SUPABASE_SERVICE_ROLE_KEY;

export function supabaseAdmin() {
  const chave = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!chave) throw new Error("SUPABASE_SERVICE_ROLE_KEY não configurada");
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, chave, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
