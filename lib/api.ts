import "server-only";

// Resultado de uma chamada ao backend: ou os dados, ou o erro já pronto para mostrar na tela.
export type ApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; status: number; message: string; fields?: Record<string, string> };

type RequestOptions = {
  method?: "GET" | "POST";
  body?: unknown;
  token?: string;
};

// Única porta de saída do front para a API. Roda só no servidor do Next (por isso o
// "server-only" ali em cima): o navegador nunca fala direto com a API nem conhece o endereço dela.
export async function callApi<T>(path: string, options: RequestOptions = {}): Promise<ApiResult<T>> {
  // Sem o prefixo NEXT_PUBLIC_, a variável existe só no servidor.
  const apiUrl = process.env.API_URL;
  if (!apiUrl) {
    throw new Error("API_URL não foi definida nas variáveis de ambiente.");
  }

  let response: Response;
  try {
    response = await fetch(new URL(path, apiUrl), {
      method: options.method ?? "GET",
      // Se a API responder com um redirecionamento, falha em vez de segui-lo: assim o token
      // e a senha só vão para o endereço do API_URL.
      redirect: "error",
      headers: {
        "Content-Type": "application/json",
        ...(options.token && { Authorization: `Bearer ${options.token}` }),
      },
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
      // Se a API não responder em 10 segundos, desiste em vez de deixar a tela travada.
      signal: AbortSignal.timeout(10_000),
    });
  } catch (error) {
    // Cai aqui quando não há resposta que sirva: API fora do ar, endereço errado,
    // timeout ou redirecionamento. A tela recebe uma mensagem genérica; o motivo fica no log.
    console.error(`Falha ao chamar a API (${path}):`, error);
    return {
      ok: false,
      status: 503,
      message: "Não foi possível falar com o servidor. Tente de novo em instantes.",
    };
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    return {
      ok: false,
      status: response.status,
      message: data?.error ?? "Algo deu errado. Tente de novo.",
      fields: data?.fields,
    };
  }

  return { ok: true, data };
}
