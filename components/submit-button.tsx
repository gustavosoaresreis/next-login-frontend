"use client";

import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";
import styles from "./form.module.css";

type SubmitButtonProps = {
  children: ReactNode;
  pendingLabel: string;
};

// useFormStatus lê o estado do <form> em volta: enquanto a Server Action roda,
// o botão fica desabilitado (evita envio duplicado) e mostra outro texto.
export function SubmitButton({ children, pendingLabel }: SubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending} className={styles.button}>
      {pending ? pendingLabel : children}
    </button>
  );
}
