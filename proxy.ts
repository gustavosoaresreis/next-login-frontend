import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/session";

// O proxy roda antes de a página ser renderizada. Aqui ele faz só uma checagem rápida:
// sem o cookie de sessão, nem tenta abrir o painel e manda direto para o login.
// Se o token é válido ou não, quem decide é a API, quando o painel busca os dados.
export function proxy(request: NextRequest) {
  if (!request.cookies.has(SESSION_COOKIE)) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/painel/:path*"],
};
