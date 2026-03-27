let indicePerguntaAtual = 0;
let pontuacao = 0;
let respostaSelecionada = null;

function startQuiz() {
    indicePerguntaAtual = 0;
    pontuacao = 0;
    respostaSelecionada = null;

    document.getElementById("result").textContent = "";
    document.getElementById("restartButton").classList.add("hidden");
    document.getElementById("txtCupom").classList.add("hidden");
    document.getElementById("txtCupom").textContent = "";
    document.getElementById("nextButton").disabled = true;
    document.getElementById("nextButton").classList.remove("hidden");

    mostrarPergunta();
}

function mostrarPergunta() {
    const perguntaAtual = perguntas[indicePerguntaAtual];

    document.getElementById("quizTitle").textContent = "Conhecimentos Bíblicos";
    document.getElementById("questionCount").textContent =
        `Pergunta ${indicePerguntaAtual + 1} de ${perguntas.length}`;
    document.getElementById("questionText").textContent = perguntaAtual.pergunta;

    const optionsContainer = document.getElementById("optionsContainer");
    optionsContainer.innerHTML = "";

    perguntaAtual.opcoes.forEach(opcao => {
        const botao = document.createElement("button");
        botao.classList.add("option");
        botao.textContent = opcao;

        botao.addEventListener("click", () => selecionarResposta(botao, opcao));

        optionsContainer.appendChild(botao);
    });

    document.getElementById("nextButton").disabled = true;
    respostaSelecionada = null;
}

function selecionarResposta(botaoSelecionado, opcaoEscolhida) {
    const perguntaAtual = perguntas[indicePerguntaAtual];
    const botoes = document.querySelectorAll(".option");

    botoes.forEach(botao => {
        botao.disabled = true;

        if (botao.textContent === perguntaAtual.resposta) {
            botao.classList.add("correct");
        }

        if (botao === botaoSelecionado && opcaoEscolhida !== perguntaAtual.resposta) {
            botao.classList.add("incorrect");
        }
    });

    if (opcaoEscolhida === perguntaAtual.resposta) {
        pontuacao++;
    }

    respostaSelecionada = opcaoEscolhida;
    document.getElementById("nextButton").disabled = false;
}

function proximaPergunta() {
    indicePerguntaAtual++;

    if (indicePerguntaAtual < perguntas.length) {
        mostrarPergunta();
    } else {
        mostrarResultado();
    }
}

function mostrarResultado() {
    document.getElementById("quizTitle").textContent = "Resultado Final";
    document.getElementById("questionCount").textContent = "";
    document.getElementById("questionText").textContent = "";
    document.getElementById("optionsContainer").innerHTML = "";
    document.getElementById("nextButton").classList.add("hidden");

    const result = document.getElementById("result");
    result.textContent = `Você acertou ${pontuacao} de ${perguntas.length} perguntas!`;

    const txtCupom = document.getElementById("txtCupom");
    txtCupom.classList.remove("hidden");

    if (pontuacao === perguntas.length) {
        txtCupom.textContent = "🏆 Excelente! Você conhece muito bem a Bíblia!";
    } else if (pontuacao >= 7) {
        txtCupom.textContent = "✨ Muito bem! Seu conhecimento bíblico é ótimo!";
    } else if (pontuacao >= 4) {
        txtCupom.textContent = "📖 Bom trabalho! Continue estudando a Palavra!";
    } else {
        txtCupom.textContent = "🙏 Continue firme! A Palavra de Deus sempre ensina mais.";
    }

    document.getElementById("restartButton").classList.remove("hidden");
}

function reiniciarQuiz() {
    startQuiz();
}