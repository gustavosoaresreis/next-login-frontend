"use server";

import { redirect } from "next/navigation";
import { callApi } from "@/lib/api";
import { saveSession } from "@/lib/session";

// Login e cadastro: o navegador só envia o formulário; quem chama a API é o servidor do Next.

// O que as telas de login e cadastro recebem de volta quando algo dá errado.
export type AuthFormState = {
  message?: string;
  fields?: Record<string, string>;
  // Devolve o que foi digitado para o formulário não voltar vazio (a senha nunca volta).
  values?: { name?: string; email?: string };
};

// O login e o cadastro respondem com o token e quantos segundos ele vale.
type SessionResponse = {
  token: string;
  expiresIn: number;
};

export async function login(_previousState: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  const result = await callApi<SessionResponse>("/api/auth/login", {
    method: "POST",
    body: { email, password },
  });

  if (!result.ok) {
    return { message: result.message, fields: result.fields, values: { email } };
  }

  await saveSession(result.data.token, result.data.expiresIn);
  redirect("/painel");
}

export async function register(_previousState: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const name = String(formData.get("name") ?? "");
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  const result = await callApi<SessionResponse>("/api/auth/register", {
    method: "POST",
    body: { name, email, password },
  });

  if (!result.ok) {
    return { message: result.message, fields: result.fields, values: { name, email } };
  }

  // A API já devolve o token junto com a conta criada: a pessoa entra direto no painel.
  await saveSession(result.data.token, result.data.expiresIn);
  redirect("/painel");
}
