const traducoes = {
    navInicio: "Home",
    navMulheres: "Women",
    navTimeline: "Timeline",
    navQuiz: "Quiz",

    inicioTitulo: "Women who changed the",
    inicioDestaque: "Computing",
    inicioDescricao: "Meet important women in the history of computing and discover their contributions to technology.",
    inicioBotao: "Click here to meet them",

    mulheresTitulo: "Pioneers in Computing",
    mulheresDescricao: "Meet some of the women who helped shape the history of computing.",

    filtroTodas: "All",
    filtroXIX: "19th Century",
    filtroXX: "20th Century",

    saibaMais: "Learn more",

    adaDescricao: "One of the first people to create an algorithm for a machine.",
    graceDescricao: "Computer scientist who contributed to the development of programming languages.",
    katherineDescricao: "Mathematician who contributed to important calculations for space missions.",
    margaretDescricao: "She led the development of software used in the Apollo missions.",

    categoriasTitulo: "Women in Technology",
    categoriasDescricao: "Discover different fields where women contribute to technology.",

    brasileirasTitulo: "Brazilian Women",
    brasileirasDescricao: "Brazilian women who stand out in the field of technology.",

    mundiaisTitulo: "Around the World",
    mundiaisDescricao: "Women from different countries connected to technology and science.",

    desenvolvedorasTitulo: "Women Developers",
    desenvolvedorasDescricao: "Women who work with programming and software development.",

    iaTitulo: "Artificial Intelligence",
    iaDescricao: "Women researchers working in artificial intelligence.",

    timelineTitulo: "Timeline",
    timelineDescricao: "Discover some milestones in women's participation in the history of computing.",

    eventoAdaTitulo: "Ada Lovelace",
    eventoAda: "Ada published her notes on the Analytical Engine, including an algorithm for calculating Bernoulli numbers, considered a milestone in the history of programming.",

    eventoEniacTitulo: "ENIAC Programmers",
    eventoEniac: "A group of women took part in programming ENIAC, one of the first general-purpose electronic computers.",

    eventoMargaretTitulo: "Margaret Hamilton",
    eventoMargaret: "The guidance software developed by Margaret Hamilton's team played an important role in the Apollo missions, including Apollo 11.",

    hoje: "21st Century",
    mulheresHojeTitulo: "Women in Technology",
    mulheresHojeDescricao: "Women continue to contribute to fields such as artificial intelligence, digital security, engineering, programming, and scientific research.",

    quizDescricao: "Test your knowledge about women in the history of computing.",
    quizBotao: "Start Quiz",

    rodapeDescricao: "A project dedicated to recognizing and presenting women's participation in the history of computing and the development of technology.",
    rodapeNavegacao: "Explore the website",
    rodapeProjeto: "Project developed in 2026.",
    rodapeAutores: "Developed by João Abila, Melissa, and Guilherme Henrique."
};

let idiomaAtual = "pt";
let contrasteAtivo = false;

/* ALTERNAR IDIOMA */

function alternarIdioma() {
    const elementos = document.querySelectorAll("[data-i18n]");

    idiomaAtual = idiomaAtual === "pt" ? "en" : "pt";

    elementos.forEach(elemento => {
        const chave = elemento.getAttribute("data-i18n");

        if (!elemento.hasAttribute("data-original")) {
            elemento.setAttribute("data-original", elemento.textContent);
        }

        if (idiomaAtual === "en") {
            if (traducoes[chave]) {
                elemento.textContent = traducoes[chave];
            }
        } else {
            elemento.textContent = elemento.getAttribute("data-original");
        }
    });

    document.documentElement.lang = idiomaAtual === "en" ? "en" : "pt-BR";

    document.getElementById("idioma-btn").textContent =
        idiomaAtual === "en" ? "Português" : "English";

    atualizarTextoContraste();
    atualizarIdiomaModal();
}

/* ALTO CONTRASTE */

function atualizarTextoContraste() {
    const botao = document.getElementById("contraste-btn");

    if (idiomaAtual === "en") {
        botao.textContent = contrasteAtivo
            ? "Normal contrast"
            : "High contrast";
    } else {
        botao.textContent = contrasteAtivo
            ? "Contraste normal"
            : "Alto contraste";
    }
}

function alternarContraste() {
    contrasteAtivo = !contrasteAtivo;

    document.body.classList.toggle("alto-contraste", contrasteAtivo);

    document.getElementById("contraste-btn").setAttribute(
        "aria-pressed",
        contrasteAtivo
    );

    atualizarTextoContraste();
}

/* FILTRAR CARTÕES */

function filtrar(periodo, botaoSelecionado) {
    const cartoes = document.querySelectorAll(".card");
    const botoes = document.querySelectorAll(".filtros button");

    cartoes.forEach(card => {
        const corresponde =
            periodo === "todos" || card.dataset.periodo === periodo;

        card.hidden = !corresponde;
    });

    botoes.forEach(botao => {
        botao.classList.remove("ativo");
        botao.setAttribute("aria-pressed", "false");
    });

    botaoSelecionado.classList.add("ativo");
    botaoSelecionado.setAttribute("aria-pressed", "true");
}

/* INFORMAÇÕES COMPLETAS */

const informacoesMulheres = {
    "Ada Lovelace": {
        data: "1815 – 1852",
        biografia: {
            pt: "Ada Lovelace foi uma matemática e escritora inglesa. Ela ficou conhecida por seu trabalho com a Máquina Analítica, um projeto de computador mecânico idealizado por Charles Babbage. Ao estudar as possibilidades da máquina, percebeu que ela poderia realizar operações que iam além de cálculos numéricos.",
            en: "Ada Lovelace was an English mathematician and writer. She became known for her work with the Analytical Engine, a mechanical computer project designed by Charles Babbage. While studying the machine's possibilities, she realized that it could perform operations beyond numerical calculations."
        },
        contribuicoes: {
            pt: "Em suas anotações sobre a Máquina Analítica, Ada descreveu um método detalhado para calcular números de Bernoulli. Esse trabalho é frequentemente considerado o primeiro algoritmo publicado destinado a ser executado por uma máquina, razão pela qual ela é lembrada como uma pioneira da programação.",
            en: "In her notes on the Analytical Engine, Ada described a detailed method for calculating Bernoulli numbers. This work is often considered the first published algorithm intended to be carried out by a machine, which is why she is remembered as a pioneer of programming."
        }
    },

    "Grace Hopper": {
        data: "1906 – 1992",
        biografia: {
            pt: "Grace Hopper foi uma matemática, cientista da computação e oficial da Marinha dos Estados Unidos. Trabalhou com os primeiros computadores e defendia que a programação deveria ser mais compreensível e acessível para as pessoas.",
            en: "Grace Hopper was an American mathematician, computer scientist, and United States Navy officer. She worked with early computers and believed that programming should be more understandable and accessible to people."
        },
        contribuicoes: {
            pt: "Grace teve papel importante no desenvolvimento de compiladores, programas que traduzem instruções para a linguagem compreendida pelos computadores. Também participou dos trabalhos que contribuíram para o desenvolvimento da linguagem COBOL, muito utilizada em sistemas comerciais.",
            en: "Grace played an important role in the development of compilers, programs that translate instructions into a language computers can understand. She also contributed to the development of the COBOL programming language, widely used in business systems."
        }
    },

    "Katherine Johnson": {
        data: "1918 – 2020",
        biografia: {
            pt: "Katherine Johnson foi uma matemática norte-americana que trabalhou na NASA. Em uma época marcada pela segregação racial e por barreiras para mulheres na ciência, destacou-se pela precisão de seus cálculos e pela participação em importantes projetos espaciais.",
            en: "Katherine Johnson was an American mathematician who worked at NASA. During a time marked by racial segregation and barriers for women in science, she stood out for the accuracy of her calculations and her participation in important space projects."
        },
        contribuicoes: {
            pt: "Ela calculou trajetórias, órbitas e janelas de lançamento para missões espaciais. Seus cálculos foram importantes para o voo espacial de John Glenn em 1962 e para o planejamento de outras missões do programa espacial norte-americano.",
            en: "She calculated trajectories, orbits, and launch windows for space missions. Her calculations were important for John Glenn's spaceflight in 1962 and for planning other missions in the American space program."
        }
    },

    "Margaret Hamilton": {
        data: "1936 –",
        biografia: {
            pt: "Margaret Hamilton é uma cientista da computação norte-americana. Ela liderou a equipe responsável pelo desenvolvimento do software de voo utilizado no programa Apollo, que levou astronautas à Lua. Seu trabalho ajudou a estabelecer práticas importantes para a criação de sistemas confiáveis.",
            en: "Margaret Hamilton is an American computer scientist. She led the team responsible for developing the flight software used in the Apollo program, which took astronauts to the Moon. Her work helped establish important practices for creating reliable systems."
        },
        contribuicoes: {
            pt: "Sua equipe desenvolveu programas capazes de lidar com situações inesperadas durante as missões Apollo. Margaret também ajudou a consolidar o reconhecimento da engenharia de software como uma área importante da computação.",
            en: "Her team developed programs capable of handling unexpected situations during the Apollo missions. Margaret also helped establish software engineering as an important field of computing."
        }
    },

    "Brasileiras": {
        categoria: true,
        biografia: {
            pt: "Gabriela de Queiroz é uma cientista de dados brasileira, especialista em inteligência artificial e tecnologia. Atuou em grandes empresas como IBM e Microsoft e fundou a R-Ladies e a AI Inclusive, iniciativas que promovem a diversidade, a inclusão e o acesso à tecnologia.",
            en: "Gabriela de Queiroz is a Brazilian data scientist specializing in artificial intelligence and technology. She has worked at major companies such as IBM and Microsoft and founded R-Ladies and AI Inclusive, initiatives that promote diversity, inclusion, and access to technology."
        },
        contribuicoes: {
            pt: "Camila Achutti é uma programadora e empresária brasileira, formada em Ciência da Computação pela USP. Cofundadora da Mastertech e fundadora da SOMAS, atua na educação tecnológica, inclusão digital e promoção da igualdade de gênero, incentivando a participação feminina na tecnologia.",
            en: "Camila Achutti is a Brazilian programmer and entrepreneur with a degree in Computer Science from the University of São Paulo (USP). Co-founder of Mastertech and founder of SOMAS, she works in technology education, digital inclusion, and gender equality, encouraging more women to participate in the tech industry."
        }
    },

    "Pelo mundo": {
        categoria: true,
        biografia: {
            pt: "Radia Perlman é uma cientista da computação norte-americana, especialista em redes de computadores. Ficou conhecida por desenvolver o algoritmo que deu origem ao protocolo STP, fundamental para o funcionamento das redes Ethernet. Seu trabalho contribuiu para tornar as conexões mais eficientes e confiáveis, sendo reconhecida como uma das grandes pioneiras da infraestrutura da internet.",
            en: "Radia Perlman is an American computer scientist specializing in computer networks. She became known for developing the algorithm behind the STP protocol, which is essential for Ethernet networks. Her work helped make connections more efficient and reliable, earning her recognition as one of the pioneers of internet infrastructure."
        },
        contribuicoes: {
            pt: "Hedy Lamarr foi uma atriz e inventora austríaca naturalizada norte-americana. Além de sua carreira no cinema, desenvolveu, junto com George Antheil, uma tecnologia de comunicação por salto de frequência durante a Segunda Guerra Mundial. Sua invenção contribuiu para o desenvolvimento de tecnologias como Wi-Fi, Bluetooth e GPS.",
            en: "Hedy Lamarr was an Austrian-born actress and inventor who later became an American citizen. In addition to her film career, she developed a frequency-hopping communication technology alongside George Antheil during World War II. Her invention contributed to the development of technologies such as Wi-Fi, Bluetooth, and GPS."
        }
    },

    "Desenvolvedoras": {
        categoria: true,
        biografia: {
            pt: "Anita Borg foi uma cientista da computação norte-americana, especialista em sistemas operacionais e arquitetura de computadores. Fundou o Institute for Women and Technology e a Grace Hopper Celebration, iniciativas que incentivam a participação feminina na tecnologia e na programação.",
            en: "Anita Borg was an American computer scientist specializing in operating systems and computer architecture. She founded the Institute for Women and Technology and the Grace Hopper Celebration, initiatives that encourage women's participation in technology and programming."
        },
        contribuicoes: {
            pt: "Sophie Wilson é uma engenheira de computação britânica, reconhecida por projetar a arquitetura ARM, utilizada em bilhões de dispositivos eletrônicos. Seu trabalho foi fundamental para o desenvolvimento de processadores eficientes, presentes em celulares, computadores e outros equipamentos tecnológicos.",
            en: "Sophie Wilson is a British computer engineer known for designing the ARM architecture, which is used in billions of electronic devices. Her work was fundamental to the development of efficient processors found in smartphones, computers, and other technological devices."
        }
    },

    "Inteligência Artificial": {
        categoria: true,
        biografia: {
            pt: "Fei-Fei Li é uma cientista da computação sino-americana, especialista em inteligência artificial e visão computacional. Foi uma das responsáveis pela criação do ImageNet, projeto que impulsionou o desenvolvimento de sistemas capazes de reconhecer e interpretar imagens.",
            en: "Fei-Fei Li is a Chinese-American computer scientist specializing in artificial intelligence and computer vision. She helped create ImageNet, a project that significantly advanced the development of systems capable of recognizing and interpreting images."
        },
        contribuicoes: {
            pt: "Joy Buolamwini é uma pesquisadora ganense-americana que trabalha com inteligência artificial e ética tecnológica. Fundou a Algorithmic Justice League, organização que combate preconceitos e discriminações em sistemas de reconhecimento facial e outras tecnologias de IA.",
            en: "Joy Buolamwini is a Ghanaian-American researcher specializing in artificial intelligence and technology ethics. She founded the Algorithmic Justice League, an organization that fights bias and discrimination in facial recognition systems and other AI technologies."
        }
    }
};

/* ATUALIZAR IDIOMA DA JANELA */

function atualizarIdiomaModal() {
    const modal = document.getElementById("modal");
    const nome = modal.dataset.nome;

    if (!nome) return;

    const informacao = informacoesMulheres[nome];

    if (!informacao) return;

    const idioma = idiomaAtual;

    const nomesEmIngles = {
        "Brasileiras": "Brazilian Women",
        "Pelo mundo": "Around the World",
        "Desenvolvedoras": "Women Developers",
        "Inteligência Artificial": "Artificial Intelligence"
    };

    /* TÍTULOS INDIVIDUAIS DE CADA CATEGORIA */

    const titulosCategorias = {
        "Brasileiras": {
            pt: [
                "Gabriela de Queiroz",
                "Camila Achutti"
            ],
            en: [
                "Gabriela de Queiroz",
                "Camila Achutti"
            ]
        },

        "Pelo mundo": {
            pt: [
                "Radia Perlman",
                "Hedy Lamarr"
            ],
            en: [
                "Radia Perlman",
                "Hedy Lamarr"
            ]
        },

        "Desenvolvedoras": {
            pt: [
                "Anita Borg",
                "Sophie Wilson"
            ],
            en: [
                "Anita Borg",
                "Sophie Wilson"
            ]
        },

        "Inteligência Artificial": {
            pt: [
                "Fei-Fei Li",
                "Joy Buolamwini"
            ],
            en: [
                "Fei-Fei Li",
                "Joy Buolamwini"
            ]
        }
    };

    /* NOME PRINCIPAL DO MODAL */

    document.getElementById("modal-nome").textContent =
        idioma === "en" ? (nomesEmIngles[nome] || nome) : nome;

    /* BIOGRAFIA */

    document.getElementById("modal-biografia").textContent =
        informacao.biografia[idioma];

    /* CONTRIBUIÇÕES */

    document.getElementById("modal-contribuicoes").textContent =
        informacao.contribuicoes[idioma];

    /* PRIMEIRO TÍTULO */

    document.getElementById("modal-quem-foi").textContent =
        informacao.categoria
            ? titulosCategorias[nome][idioma][0]
            : (idioma === "en" ? "Who was she?" : "Quem foi?");

    /* SEGUNDO TÍTULO */

    document.getElementById("modal-contribuicoes-titulo").textContent =
        informacao.categoria
            ? titulosCategorias[nome][idioma][1]
            : (idioma === "en"
                ? "Contributions to computing"
                : "Contribuições para a computação");

    /* ACESSIBILIDADE */

    document.querySelector(".modal-fechar").setAttribute(
        "aria-label",
        idioma === "en" ? "Close window" : "Fechar janela"
    );

    document.getElementById("modal-foto").alt =
        informacao.categoria
            ? (idioma === "en" ? "Image representing " : "Imagem representando ") + nome
            : (idioma === "en" ? "Portrait of " : "Retrato de ") + nome;
}

/* ABRIR JANELA DE DETALHES */

function abrirDetalhes(nome) {
    const informacao = informacoesMulheres[nome];

    if (!informacao) return;

    let fotoSelecionada = "";

    const cartoes = document.querySelectorAll(".card, .categoria");

    cartoes.forEach(cartao => {
        const botao = cartao.querySelector("button");

        if (
            botao &&
            botao.getAttribute("onclick") === `abrirDetalhes('${nome}')`
        ) {
            const imagem = cartao.querySelector("img");

            if (imagem) {
                fotoSelecionada = imagem.currentSrc || imagem.src;
            }
        }
    });

    const modal = document.getElementById("modal");

    modal.dataset.nome = nome;

    const fotoModal = document.getElementById("modal-foto");

    if (fotoSelecionada) {
        fotoModal.src = fotoSelecionada;
        fotoModal.style.visibility = "visible";
    } else {
        fotoModal.removeAttribute("src");
        fotoModal.style.visibility = "hidden";
    }

    document.getElementById("modal-data").textContent =
        informacao.data || "";

    document.getElementById("modal-data").style.display =
        informacao.categoria ? "none" : "block";

    atualizarIdiomaModal();

    modal.classList.add("ativo");
    modal.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-aberto");

    document.querySelector(".modal-fechar").focus();
}

/* FECHAR JANELA */

function fecharDetalhes() {
    const modal = document.getElementById("modal");

    if (!modal.classList.contains("ativo")) return;

    modal.classList.remove("ativo");
    modal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("modal-aberto");
}

/* FECHAR AO CLICAR FORA DA JANELA */

document.getElementById("modal").addEventListener("click", function(event) {
    if (event.target === this) {
        fecharDetalhes();
    }
});

/* FECHAR COM ESC */

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        fecharDetalhes();
    }
});

/* CABEÇALHO MINIMALISTA AO ROLAR A PÁGINA */

const cabecalho = document.getElementById("cabecalho");

let cabecalhoReduzido = false;

function atualizarCabecalho() {
    const posicaoAtual = window.scrollY;

    if (!cabecalhoReduzido && posicaoAtual > 180) {
        cabecalhoReduzido = true;
        cabecalho.classList.add("reduzido");
    } else if (cabecalhoReduzido && posicaoAtual < 60) {
        cabecalhoReduzido = false;
        cabecalho.classList.remove("reduzido");
    }
}

window.addEventListener("scroll", atualizarCabecalho, {
    passive: true
});

/* BOTÃO VOLTAR AO TOPO */

const botaoTopo = document.getElementById("voltar-topo");

function atualizarBotaoTopo() {
    if (window.scrollY > 300) {
        botaoTopo.classList.add("visivel");
    } else {
        botaoTopo.classList.remove("visivel");
    }
}

window.addEventListener("scroll", atualizarBotaoTopo, {
    passive: true
});

function voltarAoTopo() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

/* ESTADO INICIAL */

atualizarCabecalho();
atualizarBotaoTopo();
