import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// Cliente do servidor COM a sessão de quem está logado (cookies).
// As regras de segurança do banco (RLS) valem para essa pessoa.
export async function supabaseServidor() {
  const jar = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => jar.getAll(),
        setAll: (lista) => {
          try {
            lista.forEach(({ name, value, options }) => jar.set(name, value, options));
          } catch {
            // Chamado de um Server Component: o proxy já renova a sessão.
          }
        },
      },
    },
  );
}

export type Perfil = { id: string; nome: string; perfil: "Responsável" | "Colaborador" };

// Quem está logado E é da equipe autorizada (existe em "perfis"). Senão, null.
export async function usuarioDaEquipe(): Promise<{ email: string; perfil: Perfil } | null> {
  const db = await supabaseServidor();
  const { data } = await db.auth.getUser();
  if (!data.user) return null;
  const { data: perfil } = await db
    .from("perfis")
    .select("id,nome,perfil")
    .eq("id", data.user.id)
    .maybeSingle();
  if (!perfil) return null;
  return { email: data.user.email ?? "", perfil: perfil as Perfil };
}
