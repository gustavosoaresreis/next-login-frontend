import formStyles from "@/components/form.module.css";
import styles from "./painel.module.css";

// O cabeçalho não depende de quem está logado, então fica no layout e aparece na hora.
// Só o conteúdo da página (page.tsx) espera a resposta da API.
export default function DashboardLayout({ children }: LayoutProps<"/painel">) {
  return (
    <>
      <header className={styles.header}>
        <span className={styles.brand}>Imobiliária Noruega</span>

        {/* Form HTML comum, e não Server Action, para o logout recarregar a página inteira (ver app/sair/route.ts). */}
        <form action="/sair" method="post">
          <button type="submit" className={formStyles.buttonSecondary}>
            Sair
          </button>
        </form>
      </header>

      <main className={styles.main}>{children}</main>
    </>
  );
}
