"use client";

import { useActionState } from "react";
import { login, type AuthFormState } from "@/app/actions/auth";
import { resetOnHide } from "@/components/reset-on-hide";
import { SubmitButton } from "@/components/submit-button";
import { TextField } from "@/components/text-field";
import styles from "@/components/form.module.css";

const initialState: AuthFormState = {};

export function LoginForm() {
  const [state, formAction] = useActionState(login, initialState);

  return (
    <form action={formAction} ref={resetOnHide} className={styles.form}>
      {state.message && (
        <p role="alert" className={styles.alert}>
          {state.message}
        </p>
      )}

      <TextField
        label="E-mail"
        name="email"
        type="email"
        autoComplete="email"
        required
        defaultValue={state.values?.email}
        error={state.fields?.email}
      />

      <TextField
        label="Senha"
        name="password"
        type="password"
        autoComplete="current-password"
        required
        error={state.fields?.password}
      />

      <SubmitButton pendingLabel="Entrando...">Entrar</SubmitButton>
    </form>
  );
}
