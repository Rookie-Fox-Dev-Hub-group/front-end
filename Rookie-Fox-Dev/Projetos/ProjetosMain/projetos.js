const usuarioId = localStorage.getItem("usuarioId");

if (!usuarioId) {

window.location.href =
    "../../Login/index.html";

}

let usuarios =
JSON.parse(
localStorage.getItem("usuarios")
) || [];

let usuario =
usuarios.find(
u =>
String(u.id) ===
String(usuarioId)
);

if (!usuario) {

localStorage.clear();

window.location.href =
    "../../Login/index.html";

}

const projectGrid =
document.getElementById(
"projectGrid"
);

const emptyState =
document.getElementById(
"emptyState"
);

const projectSearch =
document.getElementById(
"projectSearch"
);

const ProjetoNovoBtn =
document.getElementById(
"ProjetoNovoBtn"
);

const filters =
document.querySelectorAll(
".filter"
);

const deleteModal =
document.getElementById(
"deleteModal"
);

const deleteMessage =
document.getElementById(
"deleteMessage"
);

const cancelDeleteBtn =
document.getElementById(
"cancelDeleteBtn"
);

const confirmDeleteBtn =
document.getElementById(
"confirmDeleteBtn"
);

const mensagemProjeto =
document.getElementById(
"mensagemProjeto"
);

let filtroAtual = "Todos";

let projetoParaExcluir = null;

let mensagemTimeout;

/* Verificar se é dono */

function usuarioEhDono(projeto) {

return (
    String(projeto.criadorId) ===
    String(usuarioId)
);

}

/* Verificar se participa */

function usuarioEhParticipante(projeto) {

if (
    !Array.isArray(
        projeto.participantes
    )
) {

    return false;

}

return projeto.participantes.some(
    participante => {

        if (
            typeof participante ===
                "string" ||
            typeof participante ===
                "number"
        ) {

            return (
                String(participante) ===
                String(usuarioId)
            );

        }

        if (
            participante &&
            participante.usuarioId !==
                undefined
        ) {

            return (
                String(
                    participante.usuarioId
                ) ===
                String(usuarioId)
            );

        }

        if (
            participante &&
            participante.id !==
                undefined
        ) {

            return (
                String(
                    participante.id
                ) ===
                String(usuarioId)
            );

        }

        return false;

    }
);

}

/* Verificar se pertence ao usuário */

function projetoEhDoUsuario(projeto) {

return (
    usuarioEhDono(projeto) ||
    usuarioEhParticipante(projeto)
);

}

/* Sincronizar quantidade de projetos criados */

function sincronizarProjetosUsuario() {

const projetos =
    JSON.parse(
        localStorage.getItem(
            "projetos"
        )
    ) || [];

const quantidadeCriados =
    projetos.filter(
        projeto =>
            usuarioEhDono(projeto)
    ).length;

usuario.projetos =
    quantidadeCriados;

usuarios =
    usuarios.map(u => {

        if (
            String(u.id) ===
            String(usuarioId)
        ) {

            return usuario;

        }

        return u;

    });

localStorage.setItem(
    "usuarios",
    JSON.stringify(
        usuarios
    )
);

}

/* Carregar projetos */

function carregarProjetos() {

const projetos =
    JSON.parse(
        localStorage.getItem(
            "projetos"
        )
    ) || [];

const meusProjetos =
    projetos.filter(
        projeto =>
            projetoEhDoUsuario(
                projeto
            )
    );

const busca =
    projectSearch.value
        .trim()
        .toLowerCase();

const projetosFiltrados =
    meusProjetos.filter(
        projeto => {

            const correspondeCategoria =
                filtroAtual ===
                "Todos" ||
                projeto.categoria ===
                filtroAtual;

            const correspondeBusca =
                !busca ||
                String(
                    projeto.nome || ""
                )
                    .toLowerCase()
                    .includes(busca) ||
                String(
                    projeto.descricao || ""
                )
                    .toLowerCase()
                    .includes(busca) ||
                String(
                    projeto.criador || ""
                )
                    .toLowerCase()
                    .includes(busca);

            return (
                correspondeCategoria &&
                correspondeBusca
            );

        }
    );

projectGrid.innerHTML = "";

if (
    projetosFiltrados.length ===
    0
) {

    emptyState.textContent =
        meusProjetos.length === 0
            ? "Você ainda não possui projetos ou não participa de nenhum projeto."
            : "Nenhum projeto encontrado.";

    emptyState.style.display =
        "block";

    return;

}

emptyState.style.display =
    "none";

projetosFiltrados.forEach(
    projeto => {

        const card =
            document.createElement(
                "article"
            );

        card.className =
            "project-card";

        const corIcone =
            obterCorIcone(
                projeto.categoria
            );

        const icone =
            obterIcone(
                projeto.categoria
            );

        const dono =
            usuarioEhDono(
                projeto
            );

        const vagas =
            Number(
                projeto.vagas
            ) || 0;

        const vagasDisponiveis =
            Number(
                projeto.vagasDisponiveis
            );

        let vagasTexto =
            "Sem vagas";

        if (vagas > 0) {

            vagasTexto =
                `${
                    Number.isNaN(
                        vagasDisponiveis
                    )
                        ? vagas
                        : vagasDisponiveis
                }/${vagas} vagas`;

        }

        let opcoesHTML =
            "";

        if (dono) {

            opcoesHTML = `

                <div class="project-options">

                    <button
                        class="project-options-btn"
                        type="button"
                        title="Opções">

                        <i class="fa-solid fa-ellipsis"></i>

                    </button>

                    <div class="project-options-menu">

                        <button
                            class="project-delete-btn"
                            type="button">

                            <i class="fa-solid fa-trash"></i>

                            Excluir projeto

                        </button>

                    </div>

                </div>

            `;

        }

        card.innerHTML = `

            ${opcoesHTML}

            <div
                class="project-icon ${corIcone}">

                <i
                    class="fa-solid ${icone}">
                </i>

            </div>

            <div class="project-meta">

                <span>
                    ${projeto.categoria || "Projeto"}
                </span>

                <small>
                    +${projeto.xpGanho || 0} XP
                </small>

            </div>

            <h3>
                ${projeto.nome || "Projeto sem nome"}
            </h3>

            <p>
                ${projeto.descricao || "Sem descrição."}
            </p>

            <footer>

                <span>
                    <i class="fa-solid fa-user"></i>

                    ${projeto.criador || "Usuário"}
                </span>

                <strong>
                    ${vagasTexto}
                </strong>

            </footer>

        `;

        const options =
            card.querySelector(
                ".project-options"
            );

        const optionsBtn =
            card.querySelector(
                ".project-options-btn"
            );

        const deleteBtn =
            card.querySelector(
                ".project-delete-btn"
            );

        if (
            options &&
            optionsBtn &&
            deleteBtn
        ) {

            optionsBtn.addEventListener(
                "click",
                event => {

                    event.stopPropagation();

                    document
                        .querySelectorAll(
                            ".project-options.active"
                        )
                        .forEach(
                            menu => {

                                if (
                                    menu !==
                                    options
                                ) {

                                    menu.classList.remove(
                                        "active"
                                    );

                                }

                            }
                        );

                    options.classList.toggle(
                        "active"
                    );

                }
            );

            deleteBtn.addEventListener(
                "click",
                event => {

                    event.stopPropagation();

                    abrirModalExclusao(
                        projeto
                    );

                    options.classList.remove(
                        "active"
                    );

                }
            );

        }

        card.addEventListener(
            "click",
            () => {

                window.location.href =
                    `../ProjetosDetalhes/projeto.html?id=${encodeURIComponent(
                        projeto.id
                    )}`;

            }
        );

        projectGrid.appendChild(
            card
        );

    }
);

}

/* Ícone por categoria */

function obterIcone(categoria) {

switch (categoria) {

    case "Web":
        return "fa-code";

    case "Mobile":
        return "fa-mobile-screen";

    case "Dados":
        return "fa-database";

    case "Desktop":
        return "fa-desktop";

    case "Game":
        return "fa-gamepad";

    default:
        return "fa-folder";

}

}

/* Cor do ícone */

function obterCorIcone(categoria) {

switch (categoria) {

    case "Web":
        return "coral";

    case "Mobile":
        return "mint";

    case "Dados":
        return "yellow";

    case "Desktop":
        return "blue";

    case "Game":
        return "coral";

    default:
        return "blue";

}

}

/* Abrir modal */

function abrirModalExclusao(
projeto
) {

projetoParaExcluir =
    projeto;

deleteMessage.textContent =
    `O projeto "${projeto.nome}" será excluído permanentemente.`;

deleteModal.classList.add(
    "active"
);

}

/* Fechar modal */

function fecharModalExclusao() {

projetoParaExcluir =
    null;

deleteModal.classList.remove(
    "active"
);

}

/* Confirmar exclusão */

function excluirProjeto() {

if (
    !projetoParaExcluir
) {

    return;

}

let projetos =
    JSON.parse(
        localStorage.getItem(
            "projetos"
        )
    ) || [];

projetos =
    projetos.filter(
        projeto =>
            String(projeto.id) !==
            String(
                projetoParaExcluir.id
            )
    );

localStorage.setItem(
    "projetos",
    JSON.stringify(
        projetos
    )
);

/* Não remove XP */

sincronizarProjetosUsuario();

fecharModalExclusao();

mostrarMensagem(
    "Projeto excluído com sucesso!"
);

carregarProjetos();

}

/* Mensagem */

function mostrarMensagem(
texto
) {

clearTimeout(
    mensagemTimeout
);

mensagemProjeto.textContent =
    texto;

mensagemProjeto.classList.add(
    "show"
);

mensagemTimeout =
    setTimeout(
        () => {

            mensagemProjeto.classList.remove(
                "show"
            );

        },
        3000
    );

}

/* Abrir menu lateral */

function openSideMenu() {

document
    .getElementById(
        "sideMenu"
    )
    .classList.add(
        "active"
    );

document
    .getElementById(
        "sideOverlay"
    )
    .classList.add(
        "active"
    );

}

/* Fechar menu lateral */

function closeSideMenu() {

document
    .getElementById(
        "sideMenu"
    )
    .classList.remove(
        "active"
    );

document
    .getElementById(
        "sideOverlay"
    )
    .classList.remove(
        "active"
    );

}

/* Sair */

function sair() {

localStorage.removeItem(
    "usuarioId"
);

localStorage.removeItem(
    "usuarioNome"
);

localStorage.removeItem(
    "usuarioEmail"
);

localStorage.removeItem(
    "usuarioArea"
);

localStorage.removeItem(
    "usuarioLogado"
);

window.location.href =
    "../../Login/index.html";

}

/* Novo projeto */

ProjetoNovoBtn.addEventListener(
"click",
() => {

    window.location.href =
        "../CriarProjeto/criar.html";

}

);

/* Pesquisa */

projectSearch.addEventListener(
"input",
() => {

    carregarProjetos();

}

);

/* Filtros */

filters.forEach(
filter => {

    filter.addEventListener(
        "click",
        () => {

            filters.forEach(
                item => {

                    item.classList.remove(
                        "active"
                    );

                }
            );

            filter.classList.add(
                "active"
            );

            filtroAtual =
                filter.dataset.filter;

            carregarProjetos();

        }
    );

}

);

/* Fechar opções ao clicar fora */

document.addEventListener(
"click",
() => {

    document
        .querySelectorAll(
            ".project-options.active"
        )
        .forEach(
            options => {

                options.classList.remove(
                    "active"
                );

            }
        );

}

);

/* Modal */

cancelDeleteBtn.addEventListener(
"click",
() => {

    fecharModalExclusao();

}

);

confirmDeleteBtn.addEventListener(
"click",
() => {

    excluirProjeto();

}

);

deleteModal.addEventListener(
"click",
event => {

    if (
        event.target ===
        deleteModal
    ) {

        fecharModalExclusao();

    }

}

);

/* Inicialização */

sincronizarProjetosUsuario();

carregarProjetos();
