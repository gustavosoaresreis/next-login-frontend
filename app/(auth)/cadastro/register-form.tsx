"use client";

import { useActionState } from "react";
import { register, type AuthFormState } from "@/app/actions/auth";
import { resetOnHide } from "@/components/reset-on-hide";
import { SubmitButton } from "@/components/submit-button";
import { TextField } from "@/components/text-field";
import styles from "@/components/form.module.css";

const initialState: AuthFormState = {};

export function RegisterForm() {
  const [state, formAction] = useActionState(register, initialState);

  return (
    <form action={formAction} ref={resetOnHide} className={styles.form}>
      {state.message && (
        <p role="alert" className={styles.alert}>
          {state.message}
        </p>
      )}

      <TextField
        label="Nome"
        name="name"
        autoComplete="name"
        required
        minLength={2}
        maxLength={100}
        defaultValue={state.values?.name}
        error={state.fields?.name}
      />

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
        autoComplete="new-password"
        required
        minLength={8}
        hint="Use pelo menos 8 caracteres."
        error={state.fields?.password}
      />

      <SubmitButton pendingLabel="Criando conta...">Criar conta</SubmitButton>
    </form>
  );
}
