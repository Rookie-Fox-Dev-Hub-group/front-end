/* Carregamento da Pagina */
document.addEventListener("DOMContentLoaded", () => {

    /* Verificacao de Autenticacao */
    const nome = localStorage.getItem("usuarioNome");
    const email = localStorage.getItem("usuarioEmail");

    if (!nome || !email) {
        window.location.href = "../Login/index.html";
        return;
    }

    /* Preenchimento de Dados na Tela */
    const nomeEl = document.getElementById("nomeUsuario");
    const emailEl = document.getElementById("emailUsuario");

    if (nomeEl) {
        nomeEl.innerText = nome;
    }

    if (emailEl) {
        emailEl.innerText = email;
    }

    /* Inicializacoes */
    prepararUsuarioAtual();
    configurarPesquisa();

});

/* Filtro de Pesquisa */
function configurarPesquisa() {

    const searchInput = document.getElementById("searchInput");

    if (!searchInput) {
        return;
    }

    searchInput.addEventListener("input", () => {

        const searchValue = searchInput.value.toLowerCase().trim();
        const cards = document.querySelectorAll(".profile-card");

        cards.forEach(card => {

            const nomeCard = card.dataset.userName;

            if (!nomeCard) {
                return;
            }

            if (nomeCard.toLowerCase().includes(searchValue)) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }

        });

    });

}

/* Navegacao para Perfil */
function abrirPerfil(idUsuario) {

    if (!idUsuario) {
        return;
    }

    localStorage.setItem("usuarioPerfilVisualizado", idUsuario);
    window.location.href = `../Perfil/PerfilUser/perfil.html?id=${encodeURIComponent(idUsuario)}`;

}

/* Navegacao para Projetos */
function abrirProjetos(idUsuario) {

    if (!idUsuario) {
        return;
    }

    localStorage.setItem("usuarioProjetosVisualizado", idUsuario);
    window.location.href = `../Projetos/ProjetosMain/projetos.html?id=${encodeURIComponent(idUsuario)}`;

}

/* Verificacao de Sessao */
function prepararUsuarioAtual() {

    const usuarioId = localStorage.getItem("usuarioId");
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    if (!usuarioId) {
        return;
    }

    const usuario = usuarios.find(item => item.id === usuarioId);

    if (!usuario) {
        return;
    }

    localStorage.setItem("usuarios", JSON.stringify(usuarios));

}

/* Obter Dados do Usuario Atual */
function obterUsuarioAtual() {

    const usuarioId = localStorage.getItem("usuarioId");
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    return usuarios.find(usuario => usuario.id === usuarioId);

}

/* Logout */
function sair() {

    localStorage.removeItem("usuarioId");
    localStorage.removeItem("usuarioNome");
    localStorage.removeItem("usuarioEmail");
    localStorage.removeItem("usuarioLogado");
    localStorage.removeItem("usuarioSenha");
    localStorage.removeItem("usuarioArea");
    localStorage.removeItem("usuarioPerfilVisualizado");
    localStorage.removeItem("usuarioProjetosVisualizado");

    window.location.href = "../Login/index.html";

}

/* Abrir Menu Lateral */
function openSideMenu() {

    const sideMenu = document.getElementById("sideMenu");
    const sideOverlay = document.getElementById("sideOverlay");

    if (sideMenu) {
        sideMenu.classList.add("active");
    }

    if (sideOverlay) {
        sideOverlay.classList.add("active");
    }

}

/* Fechar Menu Lateral */
function closeSideMenu() {

    const sideMenu = document.getElementById("sideMenu");
    const sideOverlay = document.getElementById("sideOverlay");

    if (sideMenu) {
        sideMenu.classList.remove("active");
    }

    if (sideOverlay) {
        sideOverlay.classList.remove("active");
    }

}