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

type LoginResponse = {
  token: string;
  expiresIn: number;
};

// Pede o token para a API e guarda no cookie. Se der errado, devolve o erro para a tela.
async function startSession(email: string, password: string): Promise<AuthFormState | null> {
  const result = await callApi<LoginResponse>("/api/auth/login", {
    method: "POST",
    body: { email, password },
  });

  if (!result.ok) {
    return { message: result.message, fields: result.fields, values: { email } };
  }

  await saveSession(result.data.token, result.data.expiresIn);
  return null;
}

export async function login(_previousState: AuthFormState, formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  const error = await startSession(email, password);
  if (error) return error;

  redirect("/painel");
}

export async function register(_previousState: AuthFormState, formData: FormData) {
  const name = String(formData.get("name") ?? "");
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  const result = await callApi("/api/auth/register", {
    method: "POST",
    body: { name, email, password },
  });

  if (!result.ok) {
    return { message: result.message, fields: result.fields, values: { name, email } };
  }

  // Conta criada: já faz o login, sem obrigar a pessoa a digitar tudo de novo.
  const error = await startSession(email, password);
  if (error) {
    // A conta já existe, então cadastrar de novo daria "e-mail já cadastrado".
    return {
      message: "Sua conta foi criada, mas não foi possível entrar agora. Entre pela tela de login.",
      values: { name, email },
    };
  }

  redirect("/painel");
}
