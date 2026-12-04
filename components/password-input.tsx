"use client";

import { useState, type ComponentProps } from "react";
import styles from "./form.module.css";

// Campo de senha com botão para mostrar/ocultar o que foi digitado.
export function PasswordInput(props: ComponentProps<"input">) {
  const [visible, setVisible] = useState(false);

  return (
    <div className={styles.passwordWrapper}>
      <input {...props} type={visible ? "text" : "password"} />
      <button
        type="button"
        className={styles.toggle}
        onClick={() => setVisible((current) => !current)}
        aria-controls={props.id}
        aria-label={visible ? "Ocultar senha" : "Mostrar senha"}
      >
        {visible ? "Ocultar" : "Mostrar"}
      </button>
    </div>
  );
}
