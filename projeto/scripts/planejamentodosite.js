const menuCelular = document.querySelector("#menu-celular");
const menu = document.querySelector(".menu");

if (menuCelular && menu) {
    menuCelular.addEventListener("click", () => {
        menu.classList.toggle("aberto");
        const estaAberto = menu.classList.contains("aberto");
        menuCelular.textContent = estaAberto ? "✖" : "☰";
        menuCelular.setAttribute("aria-label", estaAberto ? "Fechar menu" : "Abrir menu");
    });

    const menuLinks = document.querySelectorAll(".menu a");
    menuLinks.forEach(link => {
        link.addEventListener("click", () => {
            menu.classList.remove("aberto");
            menuCelular.textContent = "☰";
            menuCelular.setAttribute("aria-label", "Abrir menu");
        });
    });
}

const anoAtualSpan = document.querySelector("#anoatual");
const hoje = new Date();
anoAtualSpan.textContent = hoje.getFullYear();


const ultimaModificacaoP = document.querySelector("#ultimaModificacao");
ultimaModificacaoP.textContent = `Última Modificação: ${document.lastModified}`;

const contadorElemento = document.querySelector("#contador-denuncias");

if (contadorElemento) {
    let totalDenuncias = Number(localStorage.getItem("totalDenuncias")) || 0;
    totalDenuncias++;
    localStorage.setItem("totalDenuncias", totalDenuncias);
    contadorElemento.textContent = totalDenuncias;
}