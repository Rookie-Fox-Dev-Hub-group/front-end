const PONTOS = {
    projeto: 100,
    comentario: 10,
    curtidaRecebida: 3,
    gosteiRecebido: 2,
    amigo: 5,
    seguidor: 3,
    seguindo: 2,
    perfilCompleto: 20
};

const usuariosFixos = [
    {
        id: "demo_1",
        nome: "Lucas Pereira",
        email: "lucas@rookiefox.com",
        area: "Backend Developer",
        pontosRanking: 10000,
        fotoPerfil: "../img/userperfil-removebg-preview-removebg-preview.png"
    },
    {
        id: "demo_2",
        nome: "Amanda Silva",
        email: "amanda@rookiefox.com",
        area: "Frontend Developer",
        pontosRanking: 9250,
        fotoPerfil: "../img/userperfil-removebg-preview-removebg-preview.png"
    },
    {
        id: "demo_3",
        nome: "Gabriel Rocha",
        email: "gabriel@rookiefox.com",
        area: "Full Stack Developer",
        pontosRanking: 8900,
        fotoPerfil: "../img/userperfil-removebg-preview-removebg-preview.png"
    },
    {
        id: "demo_4",
        nome: "Mariana Lima",
        email: "mariana@rookiefox.com",
        area: "UI/UX Designer",
        pontosRanking: 8500,
        fotoPerfil: "../img/userperfil-removebg-preview-removebg-preview.png"
    },
    {
        id: "demo_5",
        nome: "Rafael Souza",
        email: "rafael@rookiefox.com",
        area: "DevOps",
        pontosRanking: 8200,
        fotoPerfil: "../img/userperfil-removebg-preview-removebg-preview.png"
    },
    {
        id: "demo_6",
        nome: "Bruno Lima",
        email: "bruno@rookiefox.com",
        area: "Frontend",
        pontosRanking: 7900,
        fotoPerfil: "../img/userperfil-removebg-preview-removebg-preview.png"
    },
    {
        id: "demo_7",
        nome: "Felipe Martins",
        email: "felipe@rookiefox.com",
        area: "Mobile Developer",
        pontosRanking: 7700,
        fotoPerfil: "../img/userperfil-removebg-preview-removebg-preview.png"
    },
    {
        id: "demo_8",
        nome: "Juliana Alves",
        email: "juliana@rookiefox.com",
        area: "Data Analyst",
        pontosRanking: 7300,
        fotoPerfil: "../img/userperfil-removebg-preview-removebg-preview.png"
    },
    {
        id: "demo_9",
        nome: "Marcos Silva",
        email: "marcos@rookiefox.com",
        area: "Machine Learning",
        pontosRanking: 7000,
        fotoPerfil: "../img/userperfil-removebg-preview-removebg-preview.png"
    },
    {
        id: "demo_10",
        nome: "Eduarda Lima",
        email: "eduarda@rookiefox.com",
        area: "Suporte TI",
        pontosRanking: 6800,
        fotoPerfil: "../img/userperfil-removebg-preview-removebg-preview.png"
    }
];

const imagemPadrao =
    "../img/userperfil-removebg-preview-removebg-preview.png";

let usuarios = [];
let usuarioAtual = null;
let ranking = [];

document.addEventListener("DOMContentLoaded", () => {

    carregarUsuarios();

    obterUsuarioAtual();

    calcularRanking();

    renderizarRanking();

    configurarPesquisa();

});

/* Carregar usuários reais */

function carregarUsuarios() {

    usuarios =
        JSON.parse(localStorage.getItem("usuarios")) || [];

}

/* Encontrar usuário atual */

function obterUsuarioAtual() {

    const usuarioId =
        localStorage.getItem("usuarioId");

    const usuarioEmail =
        localStorage.getItem("usuarioEmail");

    const usuarioNome =
        localStorage.getItem("usuarioNome");

    if (usuarioId) {

        usuarioAtual =
            usuarios.find(
                usuario =>
                    String(usuario.id) === String(usuarioId)
            );

    }

    if (!usuarioAtual && usuarioEmail) {

        usuarioAtual =
            usuarios.find(
                usuario =>
                    usuario.email === usuarioEmail
            );

    }

    if (!usuarioAtual && usuarioNome) {

        usuarioAtual =
            usuarios.find(
                usuario =>
                    usuario.nome === usuarioNome
            );

    }

}

/* Contar projetos */

function contarProjetos(usuario) {

    const projetos =
        JSON.parse(localStorage.getItem("projetos")) || [];

    if (!Array.isArray(projetos)) {
        return 0;
    }

    return projetos.filter(projeto => {

        const criadorId =
            projeto.criadorId ??
            projeto.usuarioId ??
            projeto.idUsuario ??
            projeto.usuario;

        return (
            String(criadorId) === String(usuario.id)
        );

    }).length;

}

/* Contar comentários */

function contarComentarios(usuario) {

    if (
        Array.isArray(usuario.comentarios)
    ) {
        return usuario.comentarios.length;
    }

    const comentarios =
        JSON.parse(localStorage.getItem("comentarios")) || [];

    if (!Array.isArray(comentarios)) {
        return 0;
    }

    return comentarios.filter(comentario => {

        const autorId =
            comentario.usuarioId ??
            comentario.criadorId ??
            comentario.idUsuario ??
            comentario.autorId;

        return (
            String(autorId) === String(usuario.id)
        );

    }).length;

}

/* Calcular pontos do usuário real */

function calcularPontosUsuario(usuario) {

    const projetos =
        contarProjetos(usuario);

    const comentarios =
        contarComentarios(usuario);

    const curtidas =
        Number(usuario.curtidas) || 0;

    const curtidasThumb =
        Number(usuario.curtidasThumb) || 0;

    const amigos =
        Array.isArray(usuario.amigos)
            ? usuario.amigos.length
            : 0;

    const seguidores =
        Array.isArray(usuario.seguidores)
            ? usuario.seguidores.length
            : 0;

    const seguindo =
        Array.isArray(usuario.seguindo)
            ? usuario.seguindo.length
            : 0;

    let pontos = 0;

    pontos +=
        projetos *
        PONTOS.projeto;

    pontos +=
        comentarios *
        PONTOS.comentario;

    pontos +=
        curtidas *
        PONTOS.curtidaRecebida;

    pontos +=
        curtidasThumb *
        PONTOS.gosteiRecebido;

    pontos +=
        amigos *
        PONTOS.amigo;

    pontos +=
        seguidores *
        PONTOS.seguidor;

    pontos +=
        seguindo *
        PONTOS.seguindo;

    /* Perfil completo */

    const perfilCompleto =
        Boolean(
            usuario.nome &&
            usuario.email &&
            usuario.area
        );

    if (perfilCompleto) {

        pontos +=
            PONTOS.perfilCompleto;

    }

    return pontos;

}

/* Calcular ranking */

function calcularRanking() {

    const rankingReal =
        usuarios.map(usuario => {

            const pontos =
                calcularPontosUsuario(usuario);

            const projetos =
                contarProjetos(usuario);

            const comentarios =
                contarComentarios(usuario);

            return {
                ...usuario,

                pontosRanking: pontos,

                projetosRanking: projetos,

                comentariosRanking: comentarios,

                tipo: "real"
            };

        });

    ranking =
        [...usuariosFixos, ...rankingReal];

    ranking.sort((a, b) => {

        return (
            Number(b.pontosRanking) -
            Number(a.pontosRanking)
        );

    });

    ranking.forEach((usuario, index) => {

        usuario.posicaoRanking =
            index + 1;

    });

    /* Salvar posição e pontos somente dos usuários reais */

    usuarios.forEach(usuario => {

        const item =
            ranking.find(
                rankingUsuario =>
                    rankingUsuario.tipo === "real" &&
                    String(rankingUsuario.id) === String(usuario.id)
            );

        if (!item) {
            return;
        }

        usuario.pontosRanking =
            item.pontosRanking;

        usuario.posicaoRanking =
            item.posicaoRanking;

    });

    localStorage.setItem(
        "usuarios",
        JSON.stringify(usuarios)
    );

}

/* Renderizar */

function renderizarRanking() {

    const podium =
        document.getElementById("podium");

    const rankingList =
        document.getElementById("rankingList");

    const emptyRank =
        document.getElementById("emptyRank");

    podium.innerHTML = "";

    rankingList.innerHTML = "";

    if (ranking.length === 0) {

        podium.style.display = "none";

        rankingList.style.display = "none";

        emptyRank.style.display = "flex";

        return;

    }

    podium.style.display = "flex";

    rankingList.style.display = "flex";

    emptyRank.style.display = "none";

    ranking.slice(0, 3).forEach(usuario => {

        podium.appendChild(
            criarCardPodio(usuario)
        );

    });

    ranking.slice(3).forEach(usuario => {

        rankingList.appendChild(
            criarCardRanking(usuario)
        );

    });

}

/* Card do pódio */

function criarCardPodio(usuario) {

    const card =
        document.createElement("div");

    let classe = "third";

    if (usuario.posicaoRanking === 1) {
        classe = "first";
    }

    if (usuario.posicaoRanking === 2) {
        classe = "second";
    }

    card.className =
        `podium-card ${classe}`;

    if (
        usuario.tipo === "real" &&
        usuarioAtual &&
        String(usuario.id) === String(usuarioAtual.id)
    ) {

        card.classList.add(
            "current-user"
        );

    }

    const nome =
        usuario.nome || "Usuário";

    const area =
        usuario.area || "Desenvolvedor";

    const foto =
        obterFoto(usuario);

    card.innerHTML = `
        <div class="rank-crown">
            <i class="fa-solid fa-crown"></i>
        </div>

        <img
            src="${foto}"
            alt="Foto de ${escapeHtml(nome)}">

        <h3>
            ${escapeHtml(nome)}
        </h3>

        <span class="rank-position">
            ${usuario.posicaoRanking}º Lugar
        </span>

        <p>
            ${escapeHtml(area)}
        </p>

        <strong>
            ${formatarPontos(usuario.pontosRanking)} pts
        </strong>
    `;

    return card;

}

/* Card da lista */

function criarCardRanking(usuario) {

    const card =
        document.createElement("div");

    card.className = "rank-card";

    if (
        usuario.tipo === "real" &&
        usuarioAtual &&
        String(usuario.id) === String(usuarioAtual.id)
    ) {

        card.classList.add(
            "current-user"
        );

    }

    const nome =
        usuario.nome || "Usuário";

    const area =
        usuario.area || "Desenvolvedor";

    const foto =
        obterFoto(usuario);

    let etiquetaVoce = "";

    if (
        usuario.tipo === "real" &&
        usuarioAtual &&
        String(usuario.id) === String(usuarioAtual.id)
    ) {

        etiquetaVoce = `
            <span class="you-label">
                Você
            </span>
        `;

    }

    card.innerHTML = `
        <span class="position">
            ${usuario.posicaoRanking}
        </span>

        <img
            src="${foto}"
            alt="Foto de ${escapeHtml(nome)}">

        <div class="info">

            <h3>
                ${escapeHtml(nome)}
            </h3>

            <p>
                ${escapeHtml(area)}
            </p>

            ${etiquetaVoce}

        </div>

        <div class="rank-score">

            <strong>
                ${formatarPontos(usuario.pontosRanking)} pts
            </strong>

            ${
                usuario.tipo === "real"
                    ? `
                        <span>
                            ${usuario.projetosRanking} projeto(s)
                        </span>
                    `
                    : `
                        <span>
                            Usuário destaque
                        </span>
                    `
            }

        </div>
    `;

    return card;

}

/* Foto */

function obterFoto(usuario) {

    return (
        usuario.fotoPerfil ||
        usuario.perfilFoto ||
        usuario.foto ||
        imagemPadrao
    );

}

/* Formatar pontos */

function formatarPontos(pontos) {

    return Number(
        pontos || 0
    ).toLocaleString("pt-BR");

}

/* Pesquisa */

function configurarPesquisa() {

    const searchInput =
        document.getElementById("rankSearch");

    if (!searchInput) {
        return;
    }

    searchInput.addEventListener(
        "input",
        () => {

            const valor =
                searchInput.value
                    .trim()
                    .toLowerCase();

            const cards =
                document.querySelectorAll(
                    ".podium-card, .rank-card"
                );

            cards.forEach(card => {

                const nome =
                    card.querySelector("h3");

                if (!nome) {
                    return;
                }

                const texto =
                    nome.innerText
                        .toLowerCase();

                if (
                    texto.includes(valor)
                ) {

                    card.style.display = "";

                } else {

                    card.style.display = "none";

                }

            });

        }
    );

}

/* Escape */

function escapeHtml(texto) {

    return String(texto)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}

/* Menu lateral */

function openSideMenu() {

    const sideMenu =
        document.getElementById("sideMenu");

    const sideOverlay =
        document.getElementById("sideOverlay");

    sideMenu.classList.add(
        "active"
    );

    sideOverlay.classList.add(
        "active"
    );

}

function closeSideMenu() {

    const sideMenu =
        document.getElementById("sideMenu");

    const sideOverlay =
        document.getElementById("sideOverlay");

    sideMenu.classList.remove(
        "active"
    );

    sideOverlay.classList.remove(
        "active"
    );

}

/* Sair */

function sair() {

    localStorage.removeItem(
        "usuarioNome"
    );

    localStorage.removeItem(
        "usuarioEmail"
    );

    localStorage.removeItem(
        "usuarioSenha"
    );

    localStorage.removeItem(
        "usuarioArea"
    );

    localStorage.removeItem(
        "usuarioId"
    );

    window.location.href =
        "../../Login_Cadastro/Login/index.html";

}