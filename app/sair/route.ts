import { NextResponse } from "next/server";
import { SESSION_COOKIE } from "@/lib/session";

// POST /sair
// Apaga o cookie da sessão e manda para o login.
//
// O botão Sair é um <form method="post"> comum apontando para cá, e não uma Server Action,
// de propósito: o 303 faz o navegador carregar o /login do zero. Com cacheComponents,
// o Next guarda páginas já visitadas na memória (Activity); a recarga completa garante
// que nada da sessão anterior (dados do painel, campos preenchidos) continue na tela.
export function POST(request: Request) {
  // Ao contrário das Server Actions, Route Handlers não checam de onde veio o pedido.
  // O navegador informa isso no header Sec-Fetch-Site: se veio de outro site, não desloga.
  if (request.headers.get("sec-fetch-site") === "cross-site") {
    return new Response(null, { status: 403 });
  }

  const response = NextResponse.redirect(new URL("/login", request.url), 303);
  response.cookies.delete(SESSION_COOKIE);
  return response;
}
