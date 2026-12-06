/* PERGUNTAS EM PORTUGUÊS E INGLÊS */

const perguntas = [

    {
        categoria: "INÍCIO DA COMPUTAÇÃO",
        categoriaEN: "BEGINNING OF COMPUTING",

        pergunta: "Quem é considerada a primeira programadora da história?",
        perguntaEN: "Who is considered the first computer programmer in history?",

        alternativas: [
            "Grace Hopper",
            "Ada Lovelace",
            "Margaret Hamilton",
            "Katherine Johnson"
        ],

        alternativasEN: [
            "Grace Hopper",
            "Ada Lovelace",
            "Margaret Hamilton",
            "Katherine Johnson"
        ],

        correta: 1
    },

    {
        categoria: "PROGRAMAÇÃO",
        categoriaEN: "PROGRAMMING",

        pergunta: "Qual mulher desenvolveu o primeiro compilador de computadores?",
        perguntaEN: "Which woman developed the first computer compiler?",

        alternativas: [
            "Grace Hopper",
            "Hedy Lamarr",
            "Radia Perlman",
            "Carol Shaw"
        ],

        alternativasEN: [
            "Grace Hopper",
            "Hedy Lamarr",
            "Radia Perlman",
            "Carol Shaw"
        ],

        correta: 0
    },

    {
        categoria: "TECNOLOGIA",
        categoriaEN: "TECHNOLOGY",

        pergunta: "Qual dessas mulheres contribuiu para o desenvolvimento de um sistema de comunicação por salto de frequência?",
        perguntaEN: "Which of these women contributed to the development of a frequency-hopping communication system?",

        alternativas: [
            "Mary Jackson",
            "Ada Lovelace",
            "Hedy Lamarr",
            "Frances Allen"
        ],

        alternativasEN: [
            "Mary Jackson",
            "Ada Lovelace",
            "Hedy Lamarr",
            "Frances Allen"
        ],

        correta: 2
    },

    {
        categoria: "CIÊNCIA E TECNOLOGIA",
        categoriaEN: "SCIENCE AND TECHNOLOGY",

        pergunta: "Quem realizou cálculos importantes para as missões espaciais da NASA?",
        perguntaEN: "Who performed important calculations for NASA space missions?",

        alternativas: [
            "Carol Shaw",
            "Katherine Johnson",
            "Grace Hopper",
            "Radia Perlman"
        ],

        alternativasEN: [
            "Carol Shaw",
            "Katherine Johnson",
            "Grace Hopper",
            "Radia Perlman"
        ],

        correta: 1
    },

    {
        categoria: "PROGRAMAÇÃO",
        categoriaEN: "PROGRAMMING",

        pergunta: "Quem liderou a equipe responsável pelo software de voo da missão Apollo 11?",
        perguntaEN: "Who led the team responsible for the Apollo 11 mission flight software?",

        alternativas: [
            "Margaret Hamilton",
            "Hedy Lamarr",
            "Mary Jackson",
            "Ada Lovelace"
        ],

        alternativasEN: [
            "Margaret Hamilton",
            "Hedy Lamarr",
            "Mary Jackson",
            "Ada Lovelace"
        ],

        correta: 0
    },

    {
        categoria: "REDES DE COMPUTADORES",
        categoriaEN: "COMPUTER NETWORKS",

        pergunta: "Qual mulher criou o protocolo Spanning Tree, importante para o funcionamento de redes?",
        perguntaEN: "Which woman created the Spanning Tree Protocol, essential for computer networks?",

        alternativas: [
            "Frances Allen",
            "Radia Perlman",
            "Carol Shaw",
            "Katherine Johnson"
        ],

        alternativasEN: [
            "Frances Allen",
            "Radia Perlman",
            "Carol Shaw",
            "Katherine Johnson"
        ],

        correta: 1
    },

    {
        categoria: "JOGOS DIGITAIS",
        categoriaEN: "VIDEO GAMES",

        pergunta: "Quem foi uma das primeiras mulheres a trabalhar profissionalmente com desenvolvimento de jogos eletrônicos?",
        perguntaEN: "Who was one of the first women to work professionally in video game development?",

        alternativas: [
            "Mary Jackson",
            "Grace Hopper",
            "Carol Shaw",
            "Hedy Lamarr"
        ],

        alternativasEN: [
            "Mary Jackson",
            "Grace Hopper",
            "Carol Shaw",
            "Hedy Lamarr"
        ],

        correta: 2
    },

    {
        categoria: "ENGENHARIA",
        categoriaEN: "ENGINEERING",

        pergunta: "Quem foi uma das primeiras engenheiras negras a trabalhar na NASA?",
        perguntaEN: "Who was one of the first Black female engineers to work at NASA?",

        alternativas: [
            "Mary Jackson",
            "Margaret Hamilton",
            "Ada Lovelace",
            "Frances Allen"
        ],

        alternativasEN: [
            "Mary Jackson",
            "Margaret Hamilton",
            "Ada Lovelace",
            "Frances Allen"
        ],

        correta: 0
    },

    {
        categoria: "CIÊNCIA DA COMPUTAÇÃO",
        categoriaEN: "COMPUTER SCIENCE",

        pergunta: "Qual pesquisadora foi a primeira mulher a receber o Prêmio Turing?",
        perguntaEN: "Which researcher was the first woman to receive the Turing Award?",

        alternativas: [
            "Radia Perlman",
            "Frances Allen",
            "Carol Shaw",
            "Grace Hopper"
        ],

        alternativasEN: [
            "Radia Perlman",
            "Frances Allen",
            "Carol Shaw",
            "Grace Hopper"
        ],

        correta: 1
    },

    {
        categoria: "TECNOLOGIA NO BRASIL",
        categoriaEN: "TECHNOLOGY IN BRAZIL",

        pergunta: "Qual cientista brasileira se tornou a primeira mulher negra do Brasil a obter doutorado em Física?",
        perguntaEN: "Which Brazilian scientist became the first Black woman in Brazil to earn a PhD in Physics?",

        alternativas: [
            "Nise da Silveira",
            "Sônia Guimarães",
            "Bertha Lutz",
            "Enedina Alves Marques"
        ],

        alternativasEN: [
            "Nise da Silveira",
            "Sônia Guimarães",
            "Bertha Lutz",
            "Enedina Alves Marques"
        ],

        correta: 1
    }

];

/* TEXTOS DA INTERFACE */

const textos = {

    pt: {
        voltar: "Voltar ao site",
        contraste: "Alto contraste",
        contrasteAtivo: "Desativar contraste",
        idioma: "English",

        identificacao: "QUIZ TECHDELAS",
        titulo: "Vamos começar?",
        descricao: "Leia cada pergunta e escolha a alternativa correta.",

        pergunta: "Pergunta",
        pontos: "pontos",

        proximo: "Próxima pergunta",

        acertou: "Muito bem! Você acertou.",
        errou: "Resposta incorreta. A resposta certa é",

        finalizado: "Quiz finalizado!",
        resultado: "Você acertou",
        de: "de",
        perguntas: "perguntas e fez",
        tentar: "Tentar novamente",

        voltarTopo: "Voltar ao topo"
    },

    en: {
        voltar: "Back to website",
        contraste: "High contrast",
        contrasteAtivo: "Disable contrast",
        idioma: "Português",

        identificacao: "TECHDELAS QUIZ",
        titulo: "Let's get started!",
        descricao: "Read each question and choose the correct answer.",

        pergunta: "Question",
        pontos: "points",

        proximo: "Next question",

        acertou: "Well done! You got it right.",
        errou: "Incorrect answer. The correct answer is",

        finalizado: "Quiz completed!",
        resultado: "You got",
        de: "out of",
        perguntas: "questions correct and earned",
        tentar: "Try again",

        voltarTopo: "Back to top"
    }

};

/* VARIÁVEIS */

let atual = 0;
let pontos = 0;
let respondeu = false;
let ultimaEscolha = null;
let idiomaAtual = "pt";

/* TRADUÇÃO */

function alternarIdioma() {

    idiomaAtual = idiomaAtual === "pt" ? "en" : "pt";

    const t = textos[idiomaAtual];

    document.documentElement.lang =
        idiomaAtual === "pt" ? "pt-BR" : "en";

    document.getElementById("linkVoltar").textContent =
        t.voltar;

    document.getElementById("idioma").textContent =
        t.idioma;

    document.getElementById("identificacao").textContent =
        t.identificacao;

    document.getElementById("titulo").textContent =
        t.titulo;

    document.getElementById("descricao").textContent =
        t.descricao;

    document.getElementById("proximo").textContent =
        t.proximo;

    document.getElementById("tituloResultado").textContent =
        t.finalizado;

    document.getElementById("botaoReiniciar").textContent =
        t.tentar;

    document.getElementById("voltarTopo").title =
        t.voltarTopo;

    document.getElementById("voltarTopo").setAttribute(
        "aria-label",
        t.voltarTopo
    );

    const contrasteAtivo =
        document.body.classList.contains("alto-contraste");

    document.getElementById("contraste").textContent =
        contrasteAtivo ? t.contrasteAtivo : t.contraste;

    const resultadoVisivel =
        document.getElementById("resultado").style.display === "block";

    if (resultadoVisivel) {
        mostrarResultado();
    } else {
        mostrarPergunta();

        if (respondeu && ultimaEscolha !== null) {
            restaurarResposta();
        }
    }

}

/* ALTO CONTRASTE */

function alternarContraste() {

    document.body.classList.toggle("alto-contraste");

    const t = textos[idiomaAtual];

    const ativo =
        document.body.classList.contains("alto-contraste");

    document.getElementById("contraste").textContent =
        ativo ? t.contrasteAtivo : t.contraste;

}

/* MOSTRAR PERGUNTA */

function mostrarPergunta() {

    respondeu = false;
    ultimaEscolha = null;

    const p = perguntas[atual];
    const t = textos[idiomaAtual];

    document.getElementById("numero").textContent =
        `${t.pergunta} ${atual + 1} ${idiomaAtual === "pt" ? "de" : "of"} ${perguntas.length}`;

    document.getElementById("pontos").textContent =
        `${pontos * 10} ${t.pontos}`;

    document.getElementById("barra").style.width =
        `${(atual / perguntas.length) * 100}%`;

    document.getElementById("categoria").textContent =
        idiomaAtual === "pt" ? p.categoria : p.categoriaEN;

    document.getElementById("pergunta").textContent =
        idiomaAtual === "pt" ? p.pergunta : p.perguntaEN;

    document.getElementById("feedback").textContent = "";

    document.getElementById("proximo").style.display = "none";

    const alternativas =
        document.getElementById("alternativas");

    alternativas.innerHTML = "";

    const opcoes =
        idiomaAtual === "pt" ? p.alternativas : p.alternativasEN;

    opcoes.forEach((texto, i) => {

        const botao = document.createElement("button");

        botao.className = "alternativa";

        const letra = document.createElement("span");

        letra.className = "letra";

        letra.textContent =
            String.fromCharCode(65 + i);

        botao.appendChild(letra);

        botao.appendChild(
            document.createTextNode(texto)
        );

        botao.onclick = () => responder(i, botao);

        alternativas.appendChild(botao);

    });

}

/* RESTAURAR RESPOSTA APÓS TROCAR IDIOMA */

function restaurarResposta() {

    const p = perguntas[atual];
    const t = textos[idiomaAtual];

    const botoes =
        document.querySelectorAll(".alternativa");

    botoes.forEach((b, i) => {

        b.disabled = true;

        if (i === p.correta) {
            b.classList.add("correta");
        }

        if (i === ultimaEscolha && i !== p.correta) {
            b.classList.add("errada");
        }

    });

    if (ultimaEscolha === p.correta) {

        document.getElementById("feedback").textContent =
            t.acertou;

    } else {

        const resposta =
            idiomaAtual === "pt"
                ? p.alternativas[p.correta]
                : p.alternativasEN[p.correta];

        document.getElementById("feedback").textContent =
            `${t.errou} ${resposta}.`;

    }

    document.getElementById("pontos").textContent =
        `${pontos * 10} ${t.pontos}`;

    document.getElementById("proximo").style.display =
        "block";

}

/* RESPONDER */

function responder(escolha, botao) {

    if (respondeu) return;

    respondeu = true;
    ultimaEscolha = escolha;

    const correta = perguntas[atual].correta;

    const botoes =
        document.querySelectorAll(".alternativa");

    botoes.forEach((b, i) => {

        b.disabled = true;

        if (i === correta) {
            b.classList.add("correta");
        }

    });

    const t = textos[idiomaAtual];

    if (escolha === correta) {

        pontos++;

        document.getElementById("feedback").textContent =
            t.acertou;

    } else {

        botao.classList.add("errada");

        const resposta =
            idiomaAtual === "pt"
                ? perguntas[atual].alternativas[correta]
                : perguntas[atual].alternativasEN[correta];

        document.getElementById("feedback").textContent =
            `${t.errou} ${resposta}.`;

    }

    document.getElementById("pontos").textContent =
        `${pontos * 10} ${t.pontos}`;

    document.getElementById("proximo").style.display =
        "block";

}

/* PRÓXIMA PERGUNTA */

function proximaPergunta() {

    if (!respondeu) return;

    atual++;

    if (atual < perguntas.length) {

        mostrarPergunta();

    } else {

        finalizar();

    }

}

/* RESULTADO */

function mostrarResultado() {

    const t = textos[idiomaAtual];

    document.getElementById("pontuacaoFinal").textContent =
        `${t.resultado} ${pontos} ${t.de} ${perguntas.length} ${t.perguntas} ${pontos * 10} ${t.pontos}!`;

}

function finalizar() {

    document.getElementById("quiz").style.display =
        "none";

    document.getElementById("resultado").style.display =
        "block";

    document.getElementById("barra").style.width =
        "100%";

    mostrarResultado();

}

/* REINICIAR */

function reiniciar() {

    atual = 0;
    pontos = 0;
    respondeu = false;
    ultimaEscolha = null;

    document.getElementById("quiz").style.display =
        "block";

    document.getElementById("resultado").style.display =
        "none";

    mostrarPergunta();

}

/* VOLTAR AO TOPO */

function voltarParaTopo() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

/* CABEÇALHO COMPACTO E BOTÃO */

const cabecalho =
    document.getElementById("cabecalho");

const voltarTopo =
    document.getElementById("voltarTopo");

let modoCompacto = false;
let aguardandoAtualizacao = false;

function atualizarElementosDaPagina() {

    const posicao = window.scrollY;

    if (!modoCompacto && posicao > 180) {

        modoCompacto = true;

        cabecalho.classList.add("compacto");

    }

    if (modoCompacto && posicao < 60) {

        modoCompacto = false;

        cabecalho.classList.remove("compacto");

    }

    if (posicao > 120) {

        voltarTopo.classList.add("visivel");

    } else {

        voltarTopo.classList.remove("visivel");

    }

    aguardandoAtualizacao = false;

}

window.addEventListener("scroll", function () {

    if (!aguardandoAtualizacao) {

        window.requestAnimationFrame(
            atualizarElementosDaPagina
        );

        aguardandoAtualizacao = true;

    }

}, { passive: true });

/* INICIALIZAÇÃO */

atualizarElementosDaPagina();

mostrarPergunta();
