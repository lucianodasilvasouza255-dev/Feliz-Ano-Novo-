// ELEMENTOS
const envelope = document.getElementById("envelope");

const botao = document.getElementById("abrirCarta");

// ESTADO DA CARTA
let aberto = false;

// FUNCAO PARA ABRIR
function abrirEnvelope() {

    aberto = !aberto;

    if (aberto) {

        envelope.classList.add("aberto");

        botao.textContent = "Fechar carta";

    } else {

        envelope.classList.remove("aberto");

        botao.textContent = "Abrir minha carta";

    }

}

// CLIQUE NO BOTAO
botao.addEventListener("click", abrirEnvelope);

// CORACOES FLUTUANTES

const areaCoracoes = document.getElementById("coracoes");

function criarCoracao() {

    const coracao = document.createElement("span");

    coracao.classList.add("coracao");

    coracao.textContent = "💜";

    coracao.style.left = Math.random() * 100 + "%";

    coracao.style.fontSize =
        Math.random() * 15 + 15 + "px";

    areaCoracoes.appendChild(coracao);

    setTimeout(() => {

        coracao.remove();

    }, 7000);

}

setInterval(criarCoracao, 800);