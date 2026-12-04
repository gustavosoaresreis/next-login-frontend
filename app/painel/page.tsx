import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { callApi } from "@/lib/api";
import { getSessionToken } from "@/lib/session";
import styles from "./painel.module.css";

export const metadata: Metadata = {
  title: "Painel",
};

type User = {
  id: number;
  name: string;
  email: string;
  createdAt: string;
};

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "long",
  timeZone: "America/Sao_Paulo",
});

// Busca os dados aqui no servidor, com o token do cookie. O JavaScript do navegador nunca vê o token.
export default async function DashboardPage() {
  const token = await getSessionToken();
  if (!token) redirect("/login");

  // O proxy só olhou se o cookie existe. Quem confere se o token é válido é a API.
  const result = await callApi<{ user: User }>("/api/auth/me", { token });

  // 401 = token expirado ou inválido: volta para o login.
  if (!result.ok && result.status === 401) redirect("/login");
  // Qualquer outro erro (ex.: API fora do ar) vai para o error.tsx desta rota.
  if (!result.ok) throw new Error(result.message);

  const { user } = result.data;
  const firstName = user.name.split(" ")[0];

  return (
    <>
      <h1 className={styles.title}>Olá, {firstName}!</h1>
      <p className={styles.subtitle}>Você entrou com sucesso. Estes são os dados da sua conta:</p>

      <dl className={styles.card}>
        <div>
          <dt>Nome</dt>
          <dd>{user.name}</dd>
        </div>
        <div>
          <dt>E-mail</dt>
          <dd>{user.email}</dd>
        </div>
        <div>
          <dt>Conta criada em</dt>
          <dd>{dateFormatter.format(new Date(user.createdAt))}</dd>
        </div>
      </dl>
    </>
  );
}
