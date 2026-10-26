const usuarioId = localStorage.getItem("usuarioId");

if (!usuarioId) {
window.location.href = "../../Login/index.html";
}

let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
let usuario = usuarios.find(u => u.id === usuarioId);

if (!usuario) {
localStorage.clear();
window.location.href = "../../Login/index.html";
}

usuario.xp = Number(usuario.xp) || 0;
usuario.nivel = Number(usuario.nivel) || 1;
usuario.projetos = Number(usuario.projetos) || 0;

const form = document.getElementById("criarProjetoForm");
const cancelarBtn = document.getElementById("cancelarBtn");
const mensagemSucesso = document.getElementById("mensagemSucesso");

const adicionarFuncaoBtn = document.getElementById("adicionarFuncaoBtn");
const funcoesContainer = document.getElementById("funcoesContainer");

const sideMenu = document.getElementById("sideMenu");
const menuOverlay = document.getElementById("sideOverlay");

let mensagemTimeout;

/* Cancelar criação */

if (cancelarBtn) {
cancelarBtn.addEventListener("click", () => {
window.location.href = "../ProjetosMain/projetos.html";
});
}

/* Adicionar função */

if (adicionarFuncaoBtn) {
adicionarFuncaoBtn.addEventListener("click", adicionarFuncao);
}

/* Criar nova função */

function adicionarFuncao() {

const quantidadeAtual =
    funcoesContainer.querySelectorAll(".funcao-card").length;

const numeroFuncao = quantidadeAtual + 1;

const funcaoCard = document.createElement("div");

funcaoCard.className = "funcao-card";

funcaoCard.innerHTML = `

    <div class="funcao-topo">

        <h3 class="funcao-titulo">
            Função ${numeroFuncao}
        </h3>

        <button
            type="button"
            class="btn-remover-funcao">

            Remover

        </button>

    </div>

    <div class="funcao-grid">

        <div class="funcao-campo">

            <label>
                Nome da função
            </label>

            <input
                type="text"
                class="nome-funcao"
                placeholder="Ex: Desenvolvedor Front-end"
                required>

        </div>

        <div class="funcao-campo">

            <label>
                Área
            </label>

            <select
                class="area-funcao"
                required>

                <option value="">
                    Selecione uma área
                </option>

                <option value="Frontend">
                    Frontend
                </option>

                <option value="Backend">
                    Backend
                </option>

                <option value="Desenvolvimento Web">
                    Desenvolvimento Web
                </option>

                <option value="Desenvolvimento Mobile">
                    Desenvolvimento Mobile
                </option>

                <option value="Banco de Dados">
                    Banco de Dados
                </option>

                <option value="Dados">
                    Dados
                </option>

                <option value="UI/UX">
                    UI/UX
                </option>

                <option value="QA/Testes">
                    QA/Testes
                </option>

                <option value="DevOps">
                    DevOps
                </option>

                <option value="Outra">
                    Outra
                </option>

            </select>

        </div>

    </div>

    <div class="funcao-grid">

        <div class="funcao-campo">

            <label>
                Quantidade de pessoas
            </label>

            <input
                type="number"
                class="quantidade-funcao"
                min="1"
                value="1"
                required>

        </div>

    </div>

    <div class="funcao-campo">

        <label>
            O que essa pessoa irá fazer?
        </label>

        <textarea
            class="descricao-funcao"
            placeholder="Descreva as atividades dessa função..."
            rows="3"
            required></textarea>

    </div>
`;

const botaoRemover =
    funcaoCard.querySelector(".btn-remover-funcao");

botaoRemover.addEventListener("click", () => {

    funcaoCard.remove();

    atualizarTitulosFuncoes();

});

funcoesContainer.appendChild(funcaoCard);

}

/* Atualizar numeração das funções */

function atualizarTitulosFuncoes() {

const funcoes =
    funcoesContainer.querySelectorAll(".funcao-card");

funcoes.forEach((funcao, indice) => {

    const titulo =
        funcao.querySelector(".funcao-titulo");

    titulo.textContent =
        `Função ${indice + 1}`;

});

}

/* Criar projeto */

if (form) {

form.addEventListener("submit", (event) => {

    event.preventDefault();


    /* Informações do projeto */

    const nome =
        document.getElementById("nomeProjeto").value.trim();

    const descricao =
        document.getElementById("descricaoProjeto").value.trim();

    const categoria =
        document.getElementById("categoriaProjeto").value;

    const tecnologiasTexto =
        document
            .getElementById("tecnologiasProjeto")
            .value
            .trim();

    const github =
        document
            .getElementById("githubProjeto")
            .value
            .trim();

    const link =
        document
            .getElementById("linkProjeto")
            .value
            .trim();


    /* Informações da oportunidade */

    const modalidade =
        document
            .getElementById("modalidadeProjeto")
            .value;

    const remuneracao =
        document
            .getElementById("remuneracaoProjeto")
            .value
            .trim();

    const vagasValor =
        document
            .getElementById("vagasProjeto")
            .value;

    const vagas =
        vagasValor === ""
            ? 0
            : Number(vagasValor);


    /* Validação das informações principais */

    if (!nome) {

        mostrarMensagem(
            "Digite o nome do projeto.",
            "erro"
        );

        return;
    }

    if (!descricao) {

        mostrarMensagem(
            "Digite uma descrição para o projeto.",
            "erro"
        );

        return;
    }

    if (!categoria) {

        mostrarMensagem(
            "Selecione uma categoria.",
            "erro"
        );

        return;
    }

    if (!tecnologiasTexto) {

        mostrarMensagem(
            "Informe as tecnologias utilizadas.",
            "erro"
        );

        return;
    }


    /* Verificar funções */

    const cardsFuncoes =
        funcoesContainer.querySelectorAll(".funcao-card");

    const funcoes = [];

    let totalPessoas = 0;


    cardsFuncoes.forEach((card) => {

        const nomeFuncao =
            card
                .querySelector(".nome-funcao")
                .value
                .trim();

        const areaFuncao =
            card
                .querySelector(".area-funcao")
                .value;

        const quantidade =
            Number(
                card
                    .querySelector(".quantidade-funcao")
                    .value
            );

        const descricaoFuncao =
            card
                .querySelector(".descricao-funcao")
                .value
                .trim();


        if (
            !nomeFuncao ||
            !areaFuncao ||
            !quantidade ||
            !descricaoFuncao
        ) {
            return;
        }


        totalPessoas += quantidade;


        funcoes.push({

            nome: nomeFuncao,

            area: areaFuncao,

            quantidade: quantidade,

            vagasDisponiveis: quantidade,

            descricao: descricaoFuncao

        });

    });


    /* Verificar se as funções foram preenchidas */

    if (funcoes.length !== cardsFuncoes.length) {

        mostrarMensagem(
            "Preencha todas as informações das funções.",
            "erro"
        );

        return;
    }


    /* Verificar quantidade de vagas */

    if (
        vagas > 0 &&
        totalPessoas > vagas
    ) {

        mostrarMensagem(
            "A quantidade de pessoas nas funções não pode ser maior que o número de vagas.",
            "erro"
        );

        return;
    }


    /* Transformar tecnologias em array */

    const tecnologias =
        tecnologiasTexto
            .split(",")
            .map(tecnologia => tecnologia.trim())
            .filter(tecnologia => tecnologia !== "");


    /* Criar ID */

    const id =
        "projeto_" +
        Date.now() +
        "_" +
        Math.random()
            .toString(36)
            .substring(2, 8);


    /* Criar projeto */

    const novoProjeto = {

        id: id,

        nome: nome,

        descricao: descricao,

        categoria: categoria,

        tecnologias: tecnologias,

        github: github,

        link: link,

        modalidade:
            modalidade || "Não informado",

        remuneracao:
            remuneracao || "Não informado",

        vagas: vagas,

        vagasDisponiveis: vagas,

        funcoes: funcoes,

        participantes: [],

        criadorId: usuario.id,

        criador: usuario.nome,

        emailCriador: usuario.email,

        xpGanho: 100,

        dataCriacao:
            new Date().toISOString()

    };


    /* Buscar projetos */

    let projetos =
        JSON.parse(
            localStorage.getItem("projetos")
        ) || [];


    projetos.push(novoProjeto);


    localStorage.setItem(
        "projetos",
        JSON.stringify(projetos)
    );


    /* Atualizar informações do usuário */

    usuario.projetos += 1;

    usuario.xp += 100;


    /* Atualizar usuário */

    usuarios = usuarios.map(u => {

        if (u.id === usuario.id) {
            return usuario;
        }

        return u;

    });


    localStorage.setItem(
        "usuarios",
        JSON.stringify(usuarios)
    );


    /* Atualizar dados atuais */

    localStorage.setItem(
        "usuarioNome",
        usuario.nome
    );

    localStorage.setItem(
        "usuarioEmail",
        usuario.email
    );

    localStorage.setItem(
        "usuarioArea",
        usuario.area || ""
    );


    /* Mensagem de sucesso */

    mostrarMensagem(
        "Projeto criado com sucesso! +100 XP",
        "sucesso"
    );


    /* Voltar para projetos */

    setTimeout(() => {

        window.location.href =
            "../ProjetosMain/projetos.html";

    }, 1500);

});

}

/* Mostrar mensagem */

function mostrarMensagem(texto, tipo) {

if (!mensagemSucesso) {
    return;
}

clearTimeout(mensagemTimeout);

mensagemSucesso.textContent = texto;

mensagemSucesso.className = "";

mensagemSucesso.classList.add(
    "mensagem",
    tipo
);

mensagemSucesso.style.display = "block";


mensagemTimeout = setTimeout(() => {

    mensagemSucesso.style.display = "none";

}, 4000);

}

/* Abrir menu lateral */

function openSideMenu() {

if (sideMenu) {
    sideMenu.classList.add("active");
}

if (menuOverlay) {
    menuOverlay.classList.add("active");
}

}

/* Fechar menu lateral */

function closeSideMenu() {

if (sideMenu) {
    sideMenu.classList.remove("active");
}

if (menuOverlay) {
    menuOverlay.classList.remove("active");
}

}

/* Sair */

function sair() {

localStorage.removeItem("usuarioId");

localStorage.removeItem("usuarioNome");

localStorage.removeItem("usuarioEmail");

localStorage.removeItem("usuarioArea");

localStorage.removeItem("usuarioLogado");

window.location.href =
    "../../Login/index.html";

}
