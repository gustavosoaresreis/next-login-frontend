import styles from "./auth.module.css";

// Cartão centralizado usado por /login e /cadastro.
export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <p className={styles.brand}>Next Login</p>
        {children}
      </div>
    </main>
  );
}
