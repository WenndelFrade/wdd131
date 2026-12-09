const canaisDenuncia = [
    {
        nome: "Disque 100",
        descricao: "Disque Direitos Humanos"
    },
    {
        nome: "Polícia Civil",
        descricao: "Boletim de Ocorrência"
    },
    {
        nome: "Polícia Militar (190)",
        descricao: "Situações de Emergência"
    }
];

function configurarMenu() {
    const menuCelular = document.querySelector("#menu-celular");
    const menu = document.querySelector(".menu");

    if (menuCelular && menu) {
        menuCelular.addEventListener("click", () => {
            menu.classList.toggle("aberto");
            const estaAberto = menu.classList.contains("aberto");
            menuCelular.textContent = estaAberto ? `✖` : `☰`;
            menuCelular.setAttribute("aria-label", estaAberto ? `Fechar menu` : `Abrir menu`);
        });

        const menuLinks = document.querySelectorAll(".menu a");
        menuLinks.forEach((link) => {
            link.addEventListener("click", () => {
                menu.classList.remove("aberto");
                menuCelular.textContent = `☰`;
                menuCelular.setAttribute("aria-label", `Abrir menu`);
            });
        });
    }
}

function atualizarRodape() {
    const anoAtualSpan = document.querySelector("#anoatual");
    const ultimaModificacaoP = document.querySelector("#ultimaModificacao");
    const hoje = new Date();

    if (anoAtualSpan) {
        anoAtualSpan.textContent = `${hoje.getFullYear()}`;
    }

    if (ultimaModificacaoP) {
        ultimaModificacaoP.textContent = `Última Modificação: ${document.lastModified}`;
    }
}

function exibirCanaisDenuncia() {
    const listaCanais = document.querySelector("#lista-canais");

    if (listaCanais) {
        const itensHTML = canaisDenuncia.map(
            (canal) => `<li><strong>${canal.nome}:</strong> ${canal.descricao}</li>`
        );
        listaCanais.innerHTML = itensHTML.join(``);
    }
}

function atualizarContadorDenuncias() {
    const contadorElemento = document.querySelector("#contador-denuncias");

    if (contadorElemento) {
        let totalDenuncias = Number(localStorage.getItem("totalDenuncias")) || 0;
        totalDenuncias++;
        localStorage.setItem("totalDenuncias", `${totalDenuncias}`);
        contadorElemento.textContent = `${totalDenuncias}`;
    }
}

configurarMenu();
atualizarRodape();
exibirCanaisDenuncia();
atualizarContadorDenuncias();