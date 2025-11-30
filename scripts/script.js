// SCROLL SUAVE DO MENU
const links = document.querySelectorAll("nav a");

links.forEach(link => {
    link.addEventListener("click", function (event) {
        event.preventDefault();

        const id = this.getAttribute("href").substring(1);
        const section = document.getElementById(id);

        window.scrollTo({
            top: section.offsetTop - 20,
            behavior: "smooth"
        });
    });
});

// ANIMAÇÃO DO BOTÃO DE ENVIAR
const botao = document.querySelector("#contato button");

botao.addEventListener("click", function () {
    botao.style.transform = "scale(0.95)";
    setTimeout(() => {
        botao.style.transform = "scale(1)";
    }, 150);
});

// MOSTRAR ALERTA AO ENVIAR FORMULÁRIO
const form = document.querySelector("#contato form");

form.addEventListener("submit", function (event) {
    event.preventDefault(); // impede o reload

    alert("Obrigado! Sua mensagem foi enviada com sucesso! 😊");
});

// ALTERAR TEMA (CLARO ⇄ ESCURO)
const botaoTema = document.getElementById("toggle-theme");

botaoTema.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  // trocar texto do botão
  if (document.body.classList.contains("dark")) {
    botaoTema.textContent = "☀️ Tema Claro";
  } else {
    botaoTema.textContent = "🌙 Tema Escuro";
  }
});

// ANIMAÇÃO DE APARIÇÃO (SCROLL REVEAL)
const elementos = document.querySelectorAll(".fade-in");

function revelar() {
  const triggerBottom = window.innerHeight * 0.85;

  elementos.forEach(el => {
    const boxTop = el.getBoundingClientRect().top;

    if (boxTop < triggerBottom) {
      el.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", revelar);
revelar();
