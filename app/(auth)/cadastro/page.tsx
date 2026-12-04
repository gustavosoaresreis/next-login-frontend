import type { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "./register-form";
import styles from "../auth.module.css";

export const metadata: Metadata = {
  title: "Criar conta",
};

export default function RegisterPage() {
  return (
    <>
      <h1 className={styles.title}>Criar conta</h1>
      <p className={styles.subtitle}>Preencha seus dados para acessar o painel.</p>

      <RegisterForm />

      <p className={styles.footer}>
        Já tem conta? <Link href="/login">Entrar</Link>
      </p>
    </>
  );
}
