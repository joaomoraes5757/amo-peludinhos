import { createClient } from "@supabase/supabase-js";

// Cliente público (chave anon). Quem manda no que é visível é o RLS do banco.
export function supabasePublico() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false } },
  );
}

// Fotos: caminho local ("/animais/x.jpg"), link completo, ou arquivo no Storage.
export function urlFoto(caminho: string): string {
  if (caminho.startsWith("/") || caminho.startsWith("http")) return caminho;
  return `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/fotos/${caminho}`;
}
