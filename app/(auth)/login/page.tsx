import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "./login-form";
import styles from "../auth.module.css";

export const metadata: Metadata = {
  title: "Entrar",
};

export default function LoginPage() {
  return (
    <>
      <h1 className={styles.title}>Entrar</h1>
      <p className={styles.subtitle}>Use seu e-mail e senha para acessar o painel.</p>

      <LoginForm />

      <p className={styles.footer}>
        Ainda não tem conta? <Link href="/cadastro">Criar conta</Link>
      </p>
    </>
  );
}
