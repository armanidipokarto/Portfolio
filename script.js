// ===========================================================
// Autor: [Armani Gabriel Gomes Dipokarto]
// Ano: 2026
// Direitos: Copyright © 2026 [Armani Gabriel Gomes Dipokarto]. Todos os direitos reservados.
// Proibida a reprodução ou uso sem autorização.
// ===========================================================



// ==========================================================
// 1. Ano automático no rodapé
// ==========================================================
document.getElementById("ano").textContent = new Date().getFullYear();

// ==========================================================
// 2. Envio do formulário sem sair da página
// ==========================================================
const form = document.querySelector(".form");
const botao = form.querySelector("button");
const status = form.querySelector(".status");

form.addEventListener("submit", async (evento) => {
  evento.preventDefault(); // impede a página de recarregar

  botao.disabled = true;
  botao.textContent = "Enviando...";
  status.textContent = "";
  status.className = "status";

  try {
    const resposta = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    });

    if (resposta.ok) {
      form.reset();
      status.textContent = "Mensagem enviada! Obrigado pelo contato.";
      status.classList.add("ok");
    } else {
      throw new Error("Falha no envio");
    }
  } catch (erro) {
    status.textContent = "Não foi possível enviar. Tente novamente em instantes.";
    status.classList.add("erro");
  } finally {
    botao.disabled = false;
    botao.textContent = "Enviar mensagem";
  }
});
