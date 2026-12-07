import "server-only";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "session";

// O token que a API devolve no login e no cadastro fica num cookie que o JavaScript
// do navegador não consegue ler (httpOnly). Assim, mesmo que alguém injete um script
// na página, não tem como roubar o token.
export async function saveSession(token: string, maxAgeInSeconds: number) {
  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    // Em produção o cookie só trafega por HTTPS.
    secure: process.env.NODE_ENV === "production",
    // Lax: quando o pedido vem de outro site (fetch, iframe, formulário com POST), o cookie
    // não vai junto. A exceção é clicar num link de outro site para cá: aí vai, e a pessoa
    // chega já logada.
    sameSite: "lax",
    path: "/",
    // Expira junto com o token.
    maxAge: maxAgeInSeconds,
  });
}

export async function getSessionToken() {
  const cookieStore = await cookies();
  return cookieStore.get(SESSION_COOKIE)?.value;
}
