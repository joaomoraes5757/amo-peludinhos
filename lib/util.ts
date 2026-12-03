// O Supabase devolve uma relação "um-para-um" ora como objeto, ora como lista de 1 item.
// Isto normaliza para objeto (ou null).
export function um<T>(x: T | T[] | null | undefined): T | null {
  if (Array.isArray(x)) return x[0] ?? null;
  return x ?? null;
}
