# next-login-frontend

Telas de login, cadastro e área logada, feitas com Next.js 16 (App Router).
A API fica em outro repositório: [next-login-backend](https://github.com/gustavosoaresreis/next-login-backend).

**No ar:** https://next-login-frontend.vercel.app

## Como funciona

1. Os formulários de `/login` e `/cadastro` chamam Server Actions (`app/actions/auth.ts`), que rodam no servidor do Next e chamam a API.
2. No login e no cadastro, o token que a API devolve vai para um cookie `httpOnly`. O JavaScript do navegador não consegue ler esse cookie, e o endereço da API (`API_URL`) também não vai para o navegador.
3. O `proxy.ts` barra quem tenta abrir `/painel` sem o cookie e manda para `/login`.
4. O `/painel` é um Server Component: lê o cookie, chama `GET /api/auth/me` e mostra os dados. Se a API disser que o token não vale mais, volta para o login.
5. O botão Sair faz um POST para `/sair`, que apaga o cookie (e recusa pedidos vindos de outros sites).

## Rodando localmente

Precisa do backend rodando (veja o README dele).

```bash
npm install
cp .env.example .env.local   # API_URL=http://localhost:3001
npm run dev                  # http://localhost:3000
```

## Deploy

Também está na Vercel, num projeto separado do backend. A única variável é `API_URL=https://next-login-backend.vercel.app`,
que só o servidor do Next enxerga. Cada push na `main` publica uma versão nova.

## Organização

```
app/(auth)/login/        tela de login
app/(auth)/cadastro/     tela de cadastro
app/painel/              área logada (layout com o botão Sair, page, loading e error)
app/actions/auth.ts      Server Actions de login e cadastro
app/sair/route.ts        logout
lib/api.ts               chamadas à API (só no servidor)
lib/session.ts           cookie da sessão
components/              campo, botão e estilos dos formulários
proxy.ts                 proteção do /painel
```

## Sobre o cacheComponents

O projeto mantém o `cacheComponents` que o `create-next-app` 16.5 liga por padrão. Com ele, o cabeçalho e o esqueleto de carregamento do `/painel` (`loading.tsx`) viram uma parte estática, gerada no build, que aparece na hora. Só os dados do usuário são buscados a cada acesso e chegam por streaming.

Ele também faz o Next esconder as páginas visitadas em vez de desmontá-las. Por isso, quando a tela de login ou de cadastro é escondida, a senha digitada é apagada (`components/reset-on-hide.ts`). E o logout recarrega a página inteira, para não sobrar nada da sessão anterior na tela.
