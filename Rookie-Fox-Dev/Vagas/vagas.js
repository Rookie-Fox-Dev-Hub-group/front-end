/* Verificação de Autenticação */
const usuarioId = localStorage.getItem("usuarioId");

if (!usuarioId) {
    window.location.href = "../Login/index.html";
}

/* Seleção de Elementos do DOM */
const jobsGrid = document.getElementById("jobsGrid");
const emptyState = document.getElementById("emptyState");

const areaFilter = document.getElementById("areaFilter");
const modalityFilter = document.getElementById("modalidadeFilter");
const vagaSearch = document.getElementById("vagaSearch");

const botoesRemuneracao =
    document.querySelectorAll(".filter[data-remuneracao]");

/* Dados Fictícios */
const vagasFicticias = [
    {
        id: "vaga-ficticia-001",
        nome: "Desenvolvedor Frontend Júnior",
        projeto: "Plataforma de Eventos",
        descricao:
            "Auxiliar no desenvolvimento das telas da plataforma, criando interfaces responsivas e integrando páginas com APIs.",
        area: "Frontend",
        modalidade: "Remoto",
        remuneracao: "R$ 1.000,00",
        tipoRemuneracao: "Remunerado",
        vagasDisponiveis: 2,
        criador: "Rookie Fox Dev"
    },
    {
        id: "vaga-ficticia-002",
        nome: "Desenvolvedor Backend Júnior",
        projeto: "Sistema de Gestão Web",
        descricao:
            "Participar do desenvolvimento de APIs, integração com banco de dados e manutenção das funcionalidades do sistema.",
        area: "Backend",
        modalidade: "Híbrido",
        remuneracao: "R$ 1.200,00",
        tipoRemuneracao: "Remunerado",
        vagasDisponiveis: 1,
        criador: "Rookie Fox Dev"
    }
];

let remuneracaoSelecionada = "Todos";

/* Mapeamento de Ícones */
function obterIcone(area) {

    const icones = {
        "Frontend": "fa-code",
        "Backend": "fa-server",
        "Desenvolvimento Web": "fa-globe",
        "Desenvolvimento Mobile": "fa-mobile-screen",
        "Banco de Dados": "fa-database",
        "Dados": "fa-chart-column",
        "UI/UX": "fa-pen-ruler",
        "QA/Testes": "fa-vial",
        "DevOps": "fa-gears",
        "Outra": "fa-briefcase"
    };

    return icones[area] || "fa-briefcase";
}

/* Criação do Card */
function criarCardVaga(vaga) {

    const card = document.createElement("article");

    card.className = "job-card";

    card.innerHTML = `
        <div class="job-header">

            <div class="job-icon">
                <i class="fa-solid ${obterIcone(vaga.area)}"></i>
            </div>

            <div class="job-meta">

                <span>
                    ${vaga.area}
                </span>

                <span>
                    ${vaga.tipoRemuneracao}
                </span>

            </div>

        </div>

        <h3>
            ${vaga.nome}
        </h3>

        <p class="job-project">
            Projeto: ${vaga.projeto}
        </p>

        <p class="job-description">
            ${vaga.descricao}
        </p>

        <div class="job-details">

            <span class="job-tag">
                <i class="fa-solid fa-users"></i>
                ${vaga.vagasDisponiveis}
                vaga${vaga.vagasDisponiveis > 1 ? "s" : ""}
            </span>

            <span class="job-tag">
                <i class="fa-solid fa-location-dot"></i>
                ${vaga.modalidade}
            </span>

            <span class="job-tag">
                <i class="fa-solid fa-money-bill"></i>
                ${vaga.remuneracao}
            </span>

        </div>

        <footer>

            <span>
                <i class="fa-solid fa-user"></i>
                ${vaga.criador}
            </span>

            <strong>
                Ver oportunidade
            </strong>

        </footer>
    `;

    card.addEventListener("click", function() {

        if (vaga.id.startsWith("vaga-ficticia")) {

            alert(
                "Esta é uma vaga fictícia criada apenas para demonstração do sistema."
            );

            return;
        }

        window.location.href =
            `../Projetos/ProjetosDetalhes/projeto.html?id=${encodeURIComponent(vaga.projetoId)}`;
    });

    return card;
}

/* Listagem e Filtro de Vagas */
function carregarVagas() {

    jobsGrid.innerHTML = "";

    const projetos =
        JSON.parse(localStorage.getItem("projetos")) || [];

    const vagasReais = [];

    projetos.forEach(projeto => {

        if (
            !projeto.funcoes ||
            !Array.isArray(projeto.funcoes)
        ) {
            return;
        }

        projeto.funcoes.forEach(funcao => {

            const vagasDisponiveis =
                Number(
                    funcao.vagasDisponiveis ||
                    funcao.quantidade ||
                    0
                );

            if (vagasDisponiveis <= 0) {
                return;
            }

            const remunerado =
                projeto.remuneracao &&
                projeto.remuneracao !== "Não informado";

            vagasReais.push({

                id:
                    `vaga-${projeto.id}-${funcao.nome}`,

                projetoId:
                    projeto.id,

                nome:
                    funcao.nome,

                projeto:
                    projeto.nome,

                descricao:
                    funcao.descricao ||
                    projeto.descricao ||
                    "Oportunidade para participar deste projeto.",

                area:
                    funcao.area ||
                    projeto.categoria ||
                    "Outra",

                modalidade:
                    projeto.modalidade ||
                    "Não informado",

                remuneracao:
                    projeto.remuneracao ||
                    "Não informado",

                tipoRemuneracao:
                    remunerado
                        ? "Remunerado"
                        : "Não remunerado",

                vagasDisponiveis,

                criador:
                    projeto.criador ||
                    "Usuário"
            });
        });
    });

    const todasVagas = [
        ...vagasFicticias,
        ...vagasReais
    ];

    const areaSelecionada =
        areaFilter.value;

    const modalidadeSelecionada =
        modalityFilter.value;

    const busca =
        vagaSearch.value
            .toLowerCase()
            .trim();

    const vagasFiltradas =
        todasVagas.filter(vaga => {

            const correspondeRemuneracao =
                remuneracaoSelecionada === "Todos" ||
                vaga.tipoRemuneracao === remuneracaoSelecionada;

            const correspondeArea =
                areaSelecionada === "Todos" ||
                vaga.area === areaSelecionada;

            const correspondeModalidade =
                modalidadeSelecionada === "Todos" ||
                vaga.modalidade === modalidadeSelecionada;

            const correspondeBusca =
                !busca ||
                vaga.nome
                    .toLowerCase()
                    .includes(busca) ||

                vaga.projeto
                    .toLowerCase()
                    .includes(busca) ||

                vaga.area
                    .toLowerCase()
                    .includes(busca) ||

                vaga.descricao
                    .toLowerCase()
                    .includes(busca);

            return (
                correspondeRemuneracao &&
                correspondeArea &&
                correspondeModalidade &&
                correspondeBusca
            );
        });

    if (vagasFiltradas.length === 0) {

        emptyState.style.display = "block";

        return;
    }

    emptyState.style.display = "none";

    vagasFiltradas.forEach(vaga => {

        const card =
            criarCardVaga(vaga);

        jobsGrid.appendChild(card);
    });
}

/* Eventos dos Filtros */
function configurarEventos() {

    botoesRemuneracao.forEach(botao => {

        botao.addEventListener("click", function() {

            botoesRemuneracao.forEach(item => {
                item.classList.remove("active");
            });

            this.classList.add("active");

            remuneracaoSelecionada =
                this.dataset.remuneracao;

            carregarVagas();
        });
    });

    if (areaFilter) {

        areaFilter.addEventListener(
            "change",
            carregarVagas
        );
    }

    if (modalityFilter) {

        modalityFilter.addEventListener(
            "change",
            carregarVagas
        );
    }

    if (vagaSearch) {

        vagaSearch.addEventListener(
            "input",
            carregarVagas
        );
    }
}

/* Menu Lateral */
function openSideMenu() {

    const sideMenu =
        document.getElementById("sideMenu");

    const sideOverlay =
        document.getElementById("sideOverlay");

    if (sideMenu) {
        sideMenu.classList.add("active");
    }

    if (sideOverlay) {
        sideOverlay.classList.add("active");
    }
}

function closeSideMenu() {

    const sideMenu =
        document.getElementById("sideMenu");

    const sideOverlay =
        document.getElementById("sideOverlay");

    if (sideMenu) {
        sideMenu.classList.remove("active");
    }

    if (sideOverlay) {
        sideOverlay.classList.remove("active");
    }
}

/* Logout */
function sair() {

    localStorage.removeItem("usuarioId");
    localStorage.removeItem("usuarioNome");
    localStorage.removeItem("usuarioEmail");
    localStorage.removeItem("usuarioArea");

    window.location.href =
        "../Login/index.html";
}

/* Inicialização */
configurarEventos();

carregarVagas();