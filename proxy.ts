import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

// RNF03: a área /admin só abre com login. Também renova a sessão a cada visita.
export async function proxy(request: NextRequest) {
  let resposta = NextResponse.next({ request });

  const db = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (lista) => {
          lista.forEach(({ name, value }) => request.cookies.set(name, value));
          resposta = NextResponse.next({ request });
          lista.forEach(({ name, value, options }) => resposta.cookies.set(name, value, options));
        },
      },
    },
  );

  const { data } = await db.auth.getUser();

  if (!data.user && request.nextUrl.pathname !== "/admin/login") {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }
  return resposta;
}

export const config = { matcher: ["/admin", "/admin/:path*"] };
