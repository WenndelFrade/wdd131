let contador = Number(localStorage.getItem("totalAvaliacoes")) || 0;

contador++;

localStorage.setItem("totalAvaliacoes", contador);

document.getElementById("contador").textContent = contador;

document.getElementById("anoatual").textContent = new Date().getFullYear();
document.getElementById("ultimaModificacao").textContent = "Última modificação: " + document.lastModified;