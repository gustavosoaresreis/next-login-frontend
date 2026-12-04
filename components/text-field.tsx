import { useId, type ComponentProps } from "react";
import { PasswordInput } from "./password-input";
import styles from "./form.module.css";

type TextFieldProps = ComponentProps<"input"> & {
  label: string;
  name: string;
  hint?: string;
  error?: string;
};

// Junta label, campo e mensagem. Os ids ligam as três partes: clicar no label foca o campo,
// e o leitor de tela lê a dica ou o erro junto com o campo (aria-describedby).
// O id vem do useId, e não do name: o /login e o /cadastro podem estar no HTML ao mesmo
// tempo (o Next deixa a página anterior escondida), e os dois têm campos de e-mail e senha.
export function TextField({ label, name, hint, error, type = "text", ...inputProps }: TextFieldProps) {
  const id = useId();
  const messageId = `${id}-message`;
  const message = error ?? hint;

  const props = {
    ...inputProps,
    id,
    name,
    className: styles.input,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": message ? messageId : undefined,
  };

  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>

      {type === "password" ? <PasswordInput {...props} /> : <input {...props} type={type} />}

      {message && (
        <p id={messageId} className={error ? styles.error : styles.hint}>
          {message}
        </p>
      )}
    </div>
  );
}
