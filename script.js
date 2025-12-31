const perguntas = [
    {
        pergunta: "Qual é o seu primeiro nome?",
        resposta: "Nome bonito… desses que dá vontade de repetir 😌"
    },
    {
        pergunta: "Qual a sua idade?",
        resposta: "Novinha(o) né? kaka 😏"
    },
    {
        pergunta: "Você costuma causar problemas sem perceber?",
        resposta: "Achei que sim… tem cara de quem bagunça sem esforço 👀"
    },
    {
        pergunta: "Você se considera mais perigosa ou mais charmosa?",
        resposta: "Spoiler: geralmente é as duas coisas juntas."
    },
    {
        pergunta: "Você gosta de atenção ou finge que não?",
        resposta: "Querendo ou não, já roubou a minha😌"
    },
    {
        pergunta: "Você costuma mexer com a cabeça das pessoas?",
        resposta: "Pois eu digo que com a minha você... esquece kaka."
    },
    {
        pergunta: "Você acredita em coincidências?",
        resposta: "Pois eu creio, que tal sermos uma coincidência?"
    },
    {
        pergunta: "Você tem noção do efeito que causa?",
        resposta: "Perigoso… quem sabe, sabe."
    },
    {
        pergunta: "Última pergunta: você clicaria aqui de novo?",
        resposta: "Eu sabia. Algumas curiosidades são irresistíveis."
    }
];

let indice = 0;

const perguntaEl = document.getElementById("pergunta");
const respostaInput = document.getElementById("respostaInput");
const respostaTexto = document.getElementById("respostaTexto");
const responderBtn = document.getElementById("responderBtn");
const proximoBtn = document.getElementById("proximoBtn");

function carregarPergunta() {
    perguntaEl.innerText = perguntas[indice].pergunta;
    respostaTexto.innerText = "";
    respostaInput.value = "";
    proximoBtn.classList.add("hidden");
}

responderBtn.addEventListener("click", () => {
    respostaTexto.innerText = perguntas[indice].resposta;
    proximoBtn.classList.remove("hidden");
});

proximoBtn.addEventListener("click", () => {
    indice++;
    if (indice < perguntas.length) {
        carregarPergunta();
    } else {
        perguntaEl.innerText = "Fim das perguntas 😌";
        respostaInput.style.display = "none";
        responderBtn.style.display = "none";
        proximoBtn.style.display = "none";
        respostaTexto.innerText =
            "Obrigada por jogar… algumas experiências são melhores quando não têm explicação, ou quando sentimos algo muito bom, e eu nem estou falando que é no coração haha 😏";
    }
});

carregarPergunta();

