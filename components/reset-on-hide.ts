// Com cacheComponents, o Next não desmonta a página quando a pessoa sai dela: esconde
// com o <Activity> do React e guarda o estado, inclusive o que foi digitado.
// Usada como ref do <form>, a função devolvida aqui roda quando a página é escondida e
// chama form.reset(): os campos voltam ao valor inicial e a senha some. A mensagem de
// erro, que é estado do React, continua na tela.
// Fica fora dos componentes para ser sempre a mesma função. Se fosse recriada a cada
// render, o React trocaria a ref e limparia o formulário a cada render.
export function resetOnHide(form: HTMLFormElement | null) {
  return () => form?.reset();
}
