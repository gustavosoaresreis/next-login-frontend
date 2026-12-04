"use client";

import styles from "./painel.module.css";
import formStyles from "@/components/form.module.css";

// Aparece quando o page.tsx lança um erro (ex.: a API está fora do ar).
export default function DashboardError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <div className={styles.error} role="alert">
      <h1 className={styles.title}>Não foi possível carregar seus dados</h1>
      <p className={styles.subtitle}>Algo deu errado ao buscar seus dados. Tente de novo em instantes.</p>
      <button type="button" className={formStyles.button} onClick={() => retry()}>
        Tentar de novo
      </button>
    </div>
  );
}
