const quadrados = document.querySelectorAll(".quadrado");
const resetBtn = document.getElementById("reset");
const mensagem = document.getElementById("mensagem");
let turnoX = Math.random() >= 0.5;

quadrados.forEach((botao) => {
    botao.addEventListener("click", () => {
        if (botao.textContent === "") {
            botao.textContent = turnoX ? "X" : "O";
            turnoX = !turnoX;

            const vencedor = checarVitoria();
            if (vencedor) {
                mensagem.textContent = vencedor + " venceu!";
                desativarTabuleiro();
            } else if (checarEmpate()) {
                mensagem.textContent = "Empate!";
            }
        }
    });
});

function checarVitoria() {
    const combinacoes = [
        [0,1,2],[3,4,5],[6,7,8], // linhas
        [0,3,6],[1,4,7],[2,5,8], // colunas
        [0,4,8],[2,4,6]           // diagonais
    ];

    for (let [a,b,c] of combinacoes) {
        if (
            quadrados[a].textContent !== "" &&
            quadrados[a].textContent === quadrados[b].textContent &&
            quadrados[a].textContent === quadrados[c].textContent
        ) {
            return quadrados[a].textContent;
        }
    }
    return null;
}

function checarEmpate() {
    return [...quadrados].every(botao => botao.textContent !== "");
}

function desativarTabuleiro() {
    quadrados.forEach(botao => botao.disabled = true);
}

resetBtn.addEventListener("click", () => {
    quadrados.forEach(botao => {
        botao.textContent = "";
        botao.disabled = false;
    });
    mensagem.textContent = "";
    turnoX = true;
});
