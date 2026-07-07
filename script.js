let posicaoMina;
let fimDeJogo = false;
let pontuacao = 0;
let casasSegurasEncontradas = 0;

const totalCasas = 9;
const totalCasasSeguras = 8;
const pontosPorCasaSegura = 10;

let recorde = Number(localStorage.getItem("recordeCampoMinado")) || 0;

window.addEventListener("DOMContentLoaded", function () {
    atualizarPlacar();
});

function abrirCampoMinado() {
    document
        .getElementById("campoMinado")
        .classList
        .remove("oculto");

    reiniciarJogo();

    document
        .getElementById("campoMinado")
        .scrollIntoView({ behavior: "smooth" });
}

function fecharCampoMinado() {
    document
        .getElementById("campoMinado")
        .classList
        .add("oculto");
}

function reiniciarJogo() {
    fimDeJogo = false;
    pontuacao = 0;
    casasSegurasEncontradas = 0;

    atualizarPlacar();
    atualizarMensagem("Clique em uma célula para começar.", "");

    const tabuleiro = document.getElementById("tabuleiro");
    tabuleiro.innerHTML = "";

    posicaoMina = Math.floor(Math.random() * totalCasas);

    for (let i = 0; i < totalCasas; i++) {
        const botao = document.createElement("button");

        botao.classList.add("celula");
        botao.innerHTML = "?";
        botao.setAttribute("aria-label", "Célula " + (i + 1));

        botao.addEventListener("click", function () {
            jogar(i, botao);
        });

        tabuleiro.appendChild(botao);
    }
}

function jogar(posicao, botao) {
    if (fimDeJogo || botao.disabled) {
        return;
    }

    if (posicao === posicaoMina) {
        botao.innerHTML = "💣";
        botao.classList.add("mina");

        atualizarMensagem("Game Over! Você encontrou a bomba.", "erro");

        fimDeJogo = true;
        revelarMina(false);
        bloquearCelulas();
    } else {
        botao.innerHTML = "✓";
        botao.classList.add("segura");
        botao.disabled = true;

        casasSegurasEncontradas++;
        pontuacao += pontosPorCasaSegura;

        salvarRecorde();
        atualizarPlacar();

        if (casasSegurasEncontradas === totalCasasSeguras) {
            fimDeJogo = true;
            atualizarMensagem("Parabéns! Você venceu e encontrou todas as casas seguras.", "sucesso");
            revelarMina(true);
            bloquearCelulas();
        } else {
            atualizarMensagem(
                "Boa! Você encontrou " + casasSegurasEncontradas + " de " + totalCasasSeguras + " casas seguras.",
                "sucesso"
            );
        }
    }
}

function revelarMina(jogoVencido) {
    const celulas = document.querySelectorAll(".celula");
    const celulaMina = celulas[posicaoMina];

    celulaMina.innerHTML = "💣";

    if (jogoVencido) {
        celulaMina.classList.add("mina-revelada");
    } else {
        celulaMina.classList.add("mina");
    }
}

function bloquearCelulas() {
    const celulas = document.querySelectorAll(".celula");

    celulas.forEach(function (celula) {
        celula.disabled = true;
    });
}

function atualizarPlacar() {
    document.getElementById("pontuacao").innerHTML = pontuacao;
    document.getElementById("casasSeguras").innerHTML = casasSegurasEncontradas;
    document.getElementById("recorde").innerHTML = recorde;
}

function salvarRecorde() {
    if (pontuacao > recorde) {
        recorde = pontuacao;
        localStorage.setItem("recordeCampoMinado", recorde);
    }
}

function atualizarMensagem(texto, tipo) {
    const mensagem = document.getElementById("mensagem");

    mensagem.innerHTML = texto;
    mensagem.className = "mensagem";

    if (tipo !== "") {
        mensagem.classList.add(tipo);
    }
}
