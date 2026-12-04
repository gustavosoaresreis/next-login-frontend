import styles from "./painel.module.css";

// Mostrado enquanto o page.tsx espera a resposta da API.
export default function Loading() {
  return (
    <div role="status">
      <span className={styles.srOnly}>Carregando seus dados...</span>
      <div className={styles.skeleton} style={{ width: "40%", height: "1.75rem" }} />
      <div className={styles.skeleton} style={{ width: "70%", margin: "12px 0 28px" }} />
      <div className={styles.card}>
        <div className={styles.skeleton} style={{ width: "60%" }} />
        <div className={styles.skeleton} style={{ width: "75%" }} />
        <div className={styles.skeleton} style={{ width: "50%" }} />
      </div>
    </div>
  );
}
