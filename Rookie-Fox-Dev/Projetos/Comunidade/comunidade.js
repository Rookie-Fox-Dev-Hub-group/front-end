const imagemPadrao =
    "../../img/userperfil-removebg-preview-removebg-preview.png";

let projetos = [];

let usuarios = [];

let usuarioAtual = null;

let projetoComentarioAtual = null;

let projetoDenunciaAtual = null;

let filtroAtual = "todos";


const projetosSimulacao = [

    {
        id: "demo_projeto_1",
        nome: "Sistema de Controle de Estoque",
        descricao: "Sistema desenvolvido para controlar produtos, entradas, saídas e estoque de uma pequena empresa.",
        criadorId: "demo_2",
        criadorNome: "Amanda Silva",
        tecnologias: ["Java", "MySQL"],
        dataCriacao: "2026-09-10T14:30:00",
        curtidasPorUsuarios: [
            "demo_user_1",
            "demo_user_2",
            "demo_user_3"
        ],
        curtidas: 3,
        comentarios: [
            {
                id: "demo_comentario_1",
                usuarioId: "demo_1",
                usuarioNome: "Lucas Pereira",
                texto: "Gostei bastante da ideia do projeto.",
                data: "10/09/2026"
            }
        ],
        denuncias: []
    },

    {
        id: "demo_projeto_2",
        nome: "Rookie Weather",
        descricao: "Aplicação para consultar previsão do tempo de diferentes cidades utilizando uma API.",
        criadorId: "demo_1",
        criadorNome: "Lucas Pereira",
        tecnologias: [
            "JavaScript",
            "HTML",
            "CSS",
            "API"
        ],
        dataCriacao: "2026-09-11T09:20:00",
        curtidasPorUsuarios: [
            "demo_user_1",
            "demo_user_4",
            "demo_user_5",
            "demo_user_6"
        ],
        curtidas: 4,
        comentarios: [
            {
                id: "demo_comentario_2",
                usuarioId: "demo_4",
                usuarioNome: "Mariana Lima",
                texto: "A integração com API ficou muito interessante.",
                data: "11/09/2026"
            },
            {
                id: "demo_comentario_3",
                usuarioId: "demo_5",
                usuarioNome: "Rafael Souza",
                texto: "Projeto simples e bem útil.",
                data: "11/09/2026"
            }
        ],
        denuncias: []
    },

    {
        id: "demo_projeto_3",
        nome: "Task Manager",
        descricao: "Gerenciador de tarefas com criação, edição, exclusão e controle de tarefas concluídas.",
        criadorId: "demo_3",
        criadorNome: "Gabriel Rocha",
        tecnologias: [
            "JavaScript",
            "LocalStorage"
        ],
        dataCriacao: "2026-09-12T16:10:00",
        curtidasPorUsuarios: [
            "demo_user_1",
            "demo_user_7"
        ],
        curtidas: 2,
        comentarios: [],
        denuncias: []
    },

    {
        id: "demo_projeto_4",
        nome: "Dashboard Financeiro",
        descricao: "Dashboard para visualizar receitas, despesas e evolução financeira através de gráficos.",
        criadorId: "demo_4",
        criadorNome: "Mariana Lima",
        tecnologias: [
            "HTML",
            "CSS",
            "JavaScript",
            "Charts"
        ],
        dataCriacao: "2026-09-12T19:45:00",
        curtidasPorUsuarios: [
            "demo_user_2",
            "demo_user_3",
            "demo_user_4",
            "demo_user_8",
            "demo_user_9"
        ],
        curtidas: 5,
        comentarios: [
            {
                id: "demo_comentario_4",
                usuarioId: "demo_6",
                usuarioNome: "Bruno Lima",
                texto: "Os gráficos ficaram muito bons.",
                data: "12/09/2026"
            }
        ],
        denuncias: []
    },

    {
        id: "demo_projeto_5",
        nome: "API de Cadastro de Usuários",
        descricao: "API REST para cadastro, consulta, atualização e exclusão de usuários.",
        criadorId: "demo_5",
        criadorNome: "Rafael Souza",
        tecnologias: [
            "Java",
            "Spring Boot",
            "MySQL"
        ],
        dataCriacao: "2026-09-13T08:15:00",
        curtidasPorUsuarios: [
            "demo_user_3",
            "demo_user_4",
            "demo_user_5"
        ],
        curtidas: 3,
        comentarios: [
            {
                id: "demo_comentario_5",
                usuarioId: "demo_7",
                usuarioNome: "Felipe Martins",
                texto: "Esse projeto vai ficar muito bom quando entrar autenticação.",
                data: "13/09/2026"
            }
        ],
        denuncias: []
    },

    {
        id: "demo_projeto_6",
        nome: "Rookie Notes",
        descricao: "Aplicação simples para criar e organizar anotações de estudos e projetos pessoais.",
        criadorId: "demo_6",
        criadorNome: "Bruno Lima",
        tecnologias: [
            "JavaScript",
            "HTML",
            "CSS"
        ],
        dataCriacao: "2026-09-13T14:40:00",
        curtidasPorUsuarios: [
            "demo_user_1"
        ],
        curtidas: 1,
        comentarios: [],
        denuncias: []
    },

    {
        id: "demo_projeto_7",
        nome: "App de Controle de Hábitos",
        descricao: "Aplicativo para acompanhar hábitos diários e visualizar a evolução do usuário durante a semana.",
        criadorId: "demo_7",
        criadorNome: "Felipe Martins",
        tecnologias: [
            "JavaScript",
            "LocalStorage",
            "CSS"
        ],
        dataCriacao: "2026-09-14T11:00:00",
        curtidasPorUsuarios: [
            "demo_user_2",
            "demo_user_4",
            "demo_user_10"
        ],
        curtidas: 3,
        comentarios: [
            {
                id: "demo_comentario_6",
                usuarioId: "demo_3",
                usuarioNome: "Gabriel Rocha",
                texto: "A ideia de acompanhar hábitos é muito legal.",
                data: "14/09/2026"
            }
        ],
        denuncias: []
    },

    {
        id: "demo_projeto_8",
        nome: "Sistema de Biblioteca",
        descricao: "Sistema para cadastro de livros, autores, empréstimos e devoluções.",
        criadorId: "demo_8",
        criadorNome: "Juliana Alves",
        tecnologias: [
            "Java",
            "MySQL"
        ],
        dataCriacao: "2026-09-14T15:35:00",
        curtidasPorUsuarios: [
            "demo_user_1",
            "demo_user_5",
            "demo_user_8",
            "demo_user_9"
        ],
        curtidas: 4,
        comentarios: [],
        denuncias: []
    },

    {
        id: "demo_projeto_9",
        nome: "Classificador de Imagens",
        descricao: "Projeto experimental de machine learning para classificação básica de imagens.",
        criadorId: "demo_9",
        criadorNome: "Marcos Silva",
        tecnologias: [
            "Python",
            "Machine Learning"
        ],
        dataCriacao: "2026-09-14T18:20:00",
        curtidasPorUsuarios: [
            "demo_user_2",
            "demo_user_6"
        ],
        curtidas: 2,
        comentarios: [
            {
                id: "demo_comentario_7",
                usuarioId: "demo_4",
                usuarioNome: "Mariana Lima",
                texto: "Quero ver como esse projeto vai evoluir.",
                data: "14/09/2026"
            }
        ],
        denuncias: []
    },

    {
        id: "demo_projeto_10",
        nome: "Central de Chamados TI",
        descricao: "Sistema para registrar chamados de suporte, acompanhar o atendimento e controlar prioridades.",
        criadorId: "demo_10",
        criadorNome: "Eduarda Lima",
        tecnologias: [
            "Java",
            "MySQL",
            "HTML",
            "CSS"
        ],
        dataCriacao: "2026-09-15T08:30:00",
        curtidasPorUsuarios: [
            "demo_user_1",
            "demo_user_3",
            "demo_user_4",
            "demo_user_5",
            "demo_user_7"
        ],
        curtidas: 5,
        comentarios: [
            {
                id: "demo_comentario_8",
                usuarioId: "demo_2",
                usuarioNome: "Amanda Silva",
                texto: "Esse sistema seria muito útil em uma empresa.",
                data: "15/09/2026"
            },
            {
                id: "demo_comentario_9",
                usuarioId: "demo_6",
                usuarioNome: "Bruno Lima",
                texto: "Gostei bastante da proposta.",
                data: "15/09/2026"
            }
        ],
        denuncias: []
    }

];


/* Iniciar */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        adicionarProjetosSimulacao();

        carregarDados();

        configurarPesquisa();

        configurarFiltros();

        configurarDenuncia();

        configurarModalComentarios();

        renderizarProjetos();

    }
);


/* Adicionar projetos de simulação */

function adicionarProjetosSimulacao() {

    const projetosSalvos =
        JSON.parse(
            localStorage.getItem("projetos")
        ) || [];

    if (!Array.isArray(projetosSalvos)) {
        return;
    }

    const idsExistentes =
        projetosSalvos.map(
            projeto =>
                String(projeto.id)
        );

    const novosProjetos =
        projetosSimulacao.filter(
            projeto =>
                !idsExistentes.includes(
                    String(projeto.id)
                )
        );

    if (
        novosProjetos.length === 0
    ) {
        return;
    }

    const projetosAtualizados = [
        ...projetosSalvos,
        ...novosProjetos
    ];

    localStorage.setItem(
        "projetos",
        JSON.stringify(
            projetosAtualizados
        )
    );

}


/* Carregar dados */

function carregarDados() {

    projetos =
        JSON.parse(
            localStorage.getItem("projetos")
        ) || [];

    usuarios =
        JSON.parse(
            localStorage.getItem("usuarios")
        ) || [];

    const usuarioId =
        localStorage.getItem("usuarioId");

    if (usuarioId) {

        usuarioAtual =
            usuarios.find(
                usuario =>
                    String(usuario.id) ===
                    String(usuarioId)
            );

    }

    if (
        !Array.isArray(projetos)
    ) {

        projetos = [];

    }

}


/* Garantir dados do projeto */

function prepararProjeto(
    projeto
) {

    if (
        !Array.isArray(
            projeto.curtidasPorUsuarios
        )
    ) {

        projeto.curtidasPorUsuarios = [];

    }

    if (
        !Array.isArray(
            projeto.comentarios
        )
    ) {

        projeto.comentarios = [];

    }

    if (
        !Array.isArray(
            projeto.denuncias
        )
    ) {

        projeto.denuncias = [];

    }

    projeto.curtidas =
        projeto.curtidasPorUsuarios.length;

}


/* Renderizar projetos */

function renderizarProjetos() {

    const container =
        document.getElementById(
            "projetosComunidade"
        );

    const estadoVazio =
        document.getElementById(
            "estadoVazio"
        );

    container.innerHTML =
        "";

    projetos.forEach(
        projeto => {

            prepararProjeto(
                projeto
            );

        }
    );

    let projetosFiltrados =
        [...projetos];

    const pesquisa =
        document.getElementById(
            "pesquisaProjetos"
        );

    const textoPesquisa =
        pesquisa
            ? pesquisa.value
                .trim()
                .toLowerCase()
            : "";

    if (
        textoPesquisa
    ) {

        projetosFiltrados =
            projetosFiltrados.filter(
                projeto => {

                    const nome =
                        String(
                            projeto.nome || ""
                        ).toLowerCase();

                    const descricao =
                        String(
                            projeto.descricao || ""
                        ).toLowerCase();

                    const autor =
                        obterNomeAutor(
                            projeto
                        ).toLowerCase();

                    return (
                        nome.includes(
                            textoPesquisa
                        ) ||

                        descricao.includes(
                            textoPesquisa
                        ) ||

                        autor.includes(
                            textoPesquisa
                        )
                    );

                }
            );

    }

    /* Mais recentes */

    if (
        filtroAtual ===
        "recentes"
    ) {

        projetosFiltrados.sort(
            (a, b) =>
                obterTempo(b) -
                obterTempo(a)
        );

    }

    /* Mais curtidos */

    if (
        filtroAtual ===
        "curtidos"
    ) {

        projetosFiltrados.sort(
            (a, b) =>
                Number(
                    b.curtidas || 0
                ) -
                Number(
                    a.curtidas || 0
                )
        );

    }

    /* Estado vazio */

    if (
        projetosFiltrados.length === 0
    ) {

        estadoVazio.style.display =
            "flex";

        return;

    }

    estadoVazio.style.display =
        "none";

    /* Criar cards */

    projetosFiltrados.forEach(
        projeto => {

            const card =
                criarCardProjeto(
                    projeto
                );

            container.appendChild(
                card
            );

        }
    );

    salvarProjetos();

}


/* Criar card */

function criarCardProjeto(
    projeto
) {

    const card =
        document.createElement(
            "article"
        );

    card.className =
        "project-card";

    const autor =
        obterUsuarioProjeto(
            projeto
        );

    const nomeAutor =
        autor
            ? autor.nome
            : (
                projeto.criadorNome ||
                projeto.usuarioNome ||
                "Usuário"
            );

    const fotoAutor =
        autor
            ? (
                autor.perfil?.foto ||
                autor.fotoPerfil ||
                autor.perfilFoto ||
                imagemPadrao
            )
            : imagemPadrao;

    const usuarioPodeCurtir =
        Boolean(
            usuarioAtual
        );

    const curtido =
        usuarioAtual &&
        projeto.curtidasPorUsuarios.includes(
            String(
                usuarioAtual.id
            )
        );

    const tecnologias =
        obterTecnologias(
            projeto
        );

    const dataProjeto =
        formatarDataProjeto(
            projeto
        );

    card.innerHTML = `

        <div class="project-top">

            <div class="project-author">

                <img
                    class="author-avatar"
                    src="${fotoAutor}"
                    alt="Foto de ${escapeHTML(nomeAutor)}">

                <span class="author-name">
                    ${escapeHTML(nomeAutor)}
                </span>

            </div>

            <span class="project-date">
                ${dataProjeto}
            </span>

        </div>

        <h3 class="project-title">
            ${escapeHTML(
                projeto.nome ||
                "Projeto sem nome"
            )}
        </h3>

        <p class="project-description">
            ${escapeHTML(
                projeto.descricao ||
                "Este projeto ainda não possui uma descrição."
            )}
        </p>

        <div class="project-tech">

            ${
                tecnologias.length > 0
                    ? tecnologias.map(
                        tecnologia => `
                            <span class="tech-tag">
                                ${escapeHTML(
                                    tecnologia
                                )}
                            </span>
                        `
                    ).join("")
                    : `
                        <span class="tech-tag">
                            Projeto
                        </span>
                    `
            }

        </div>

        <div class="project-actions">
    <button
        class="project-action view-action"
        onclick="visualizarProjeto('${escapeJS(
            projeto.id
        )}')">
        <i class="fa-solid fa-eye"></i>
        <span>Visualizar</span>
    </button>

    <button
        class="project-action ${
            curtido
                ? "like-active"
                : ""
        }"
        onclick="curtirProjeto('${escapeJS(
            projeto.id
        )}')">
        <i class="fa-solid fa-heart"></i>
        <span>
            ${projeto.curtidas}
        </span>
    </button>

    <button
        class="project-action comment-action"
        onclick="abrirComentarios('${escapeJS(
            projeto.id
        )}')">
        <i class="fa-solid fa-comment"></i>
        <span>
            ${projeto.comentarios.length}
        </span>
    </button>

    <button
        class="project-action report-action"
        onclick="abrirDenuncia('${escapeJS(
            projeto.id
        )}')">
        <i class="fa-solid fa-flag"></i>
        <span>
            Denunciar
        </span>
    </button>
</div>

    `;

    return card;

}


/* Curtir projeto */

function curtirProjeto(
    projetoId
) {

    if (!usuarioAtual) {

        mostrarMensagem(
            "Faça login para curtir projetos."
        );

        return;

    }

    const projeto =
        encontrarProjeto(
            projetoId
        );

    if (!projeto) {
        return;
    }

    prepararProjeto(
        projeto
    );

    const usuarioId =
        String(
            usuarioAtual.id
        );

    const indice =
        projeto.curtidasPorUsuarios.indexOf(
            usuarioId
        );

    if (
        indice !== -1
    ) {

        projeto.curtidasPorUsuarios.splice(
            indice,
            1
        );

    } else {

        projeto.curtidasPorUsuarios.push(
            usuarioId
        );

    }

    projeto.curtidas =
        projeto.curtidasPorUsuarios.length;

    salvarProjetos();

    renderizarProjetos();

}


/* Abrir comentários */

function abrirComentarios(
    projetoId
) {

    projetoComentarioAtual =
        encontrarProjeto(
            projetoId
        );

    if (
        !projetoComentarioAtual
    ) {

        return;

    }

    prepararProjeto(
        projetoComentarioAtual
    );

    const modal =
        document.getElementById(
            "commentsModal"
        );

    const lista =
        document.getElementById(
            "comentariosLista"
        );

    const textarea =
        document.getElementById(
            "comentarioTexto"
        );

    lista.innerHTML =
        "";

    if (
        projetoComentarioAtual
            .comentarios.length === 0
    ) {

        lista.innerHTML = `
            <div class="no-comments">
                Ainda não há comentários.
            </div>
        `;

    } else {

        projetoComentarioAtual
            .comentarios
            .forEach(
                comentario => {

                    lista.appendChild(
                        criarComentario(
                            comentario
                        )
                    );

                }
            );

    }

    textarea.value =
        "";

    modal.classList.add(
        "active"
    );

}


/* Criar comentário visual */

function criarComentario(
    comentario
) {

    const div =
        document.createElement(
            "div"
        );

    div.className =
        "comment-card";

    const usuario =
        usuarios.find(
            item =>
                String(item.id) ===
                String(comentario.usuarioId)
        );

    const nome =
        usuario
            ? usuario.nome
            : (
                comentario.usuarioNome ||
                "Usuário"
            );

    div.innerHTML = `

        <div class="comment-header">

            <strong>
                ${escapeHTML(nome)}
            </strong>

            <span>
                ${escapeHTML(
                    comentario.data ||
                    ""
                )}
            </span>

        </div>

        <p>
            ${escapeHTML(
                comentario.texto
            )}
        </p>

    `;

    return div;

}


/* Configurar comentários */

function configurarModalComentarios() {

    const btn =
        document.getElementById(
            "btnEnviarComentario"
        );

    if (!btn) {
        return;
    }

    btn.addEventListener(
        "click",
        enviarComentario
    );

}


/* Enviar comentário */

function enviarComentario() {

    if (
        !usuarioAtual
    ) {

        mostrarMensagem(
            "Faça login para comentar."
        );

        return;

    }

    if (
        !projetoComentarioAtual
    ) {

        return;

    }

    const textarea =
        document.getElementById(
            "comentarioTexto"
        );

    const texto =
        textarea.value.trim();

    if (!texto) {

        mostrarMensagem(
            "Digite um comentário."
        );

        return;

    }

    prepararProjeto(
        projetoComentarioAtual
    );

    projetoComentarioAtual
        .comentarios
        .push({

            id:
                `comentario_${Date.now()}`,

            usuarioId:
                String(
                    usuarioAtual.id
                ),

            usuarioNome:
                usuarioAtual.nome,

            texto:
                texto,

            data:
                new Date().toLocaleDateString(
                    "pt-BR"
                )

        });

    salvarProjetos();

    textarea.value =
        "";

    abrirComentarios(
        projetoComentarioAtual.id
    );

    renderizarProjetos();

}


/* Fechar comentários */

function fecharComentarios() {

    const modal =
        document.getElementById(
            "commentsModal"
        );

    if (!modal) {
        return;
    }

    modal.classList.remove(
        "active"
    );

    projetoComentarioAtual =
        null;

}


/* Abrir denúncia */

function abrirDenuncia(
    projetoId
) {

    if (!usuarioAtual) {

        mostrarMensagem(
            "Faça login para denunciar projetos."
        );

        return;

    }

    projetoDenunciaAtual =
        encontrarProjeto(
            projetoId
        );

    if (
        !projetoDenunciaAtual
    ) {

        return;

    }

    const modal =
        document.getElementById(
            "reportModal"
        );

    modal.classList.add(
        "active"
    );

}


/* Configurar denúncia */

function configurarDenuncia() {

    const botoes =
        document.querySelectorAll(
            ".report-options button"
        );

    botoes.forEach(
        botao => {

            botao.addEventListener(
                "click",
                () => {

                    const motivo =
                        botao.dataset.motivo;

                    registrarDenuncia(
                        motivo
                    );

                }
            );

        }
    );

}


/* Registrar denúncia */

function registrarDenuncia(
    motivo
) {

    if (
        !usuarioAtual ||
        !projetoDenunciaAtual
    ) {

        return;

    }

    prepararProjeto(
        projetoDenunciaAtual
    );

    const usuarioId =
        String(
            usuarioAtual.id
        );

    const denunciaExistente =
        projetoDenunciaAtual
            .denuncias
            .some(
                denuncia =>
                    String(
                        denuncia.usuarioId
                    ) === usuarioId
            );

    if (
        denunciaExistente
    ) {

        fecharDenuncia();

        mostrarMensagem(
            "Você já denunciou este projeto."
        );

        return;

    }

    projetoDenunciaAtual
        .denuncias
        .push({

            usuarioId:
                usuarioId,

            motivo:
                motivo,

            data:
                new Date().toLocaleDateString(
                    "pt-BR"
                )

        });

    salvarProjetos();

    fecharDenuncia();

    mostrarMensagem(
        "Projeto denunciado com sucesso."
    );

}


/* Fechar denúncia */

function fecharDenuncia() {

    const modal =
        document.getElementById(
            "reportModal"
        );

    if (!modal) {
        return;
    }

    modal.classList.remove(
        "active"
    );

    projetoDenunciaAtual =
        null;

}


/* Configurar filtros */

function configurarFiltros() {

    const botoes =
        document.querySelectorAll(
            ".filter-btn"
        );

    botoes.forEach(
        botao => {

            botao.addEventListener(
                "click",
                () => {

                    botoes.forEach(
                        item =>
                            item.classList.remove(
                                "active"
                            )
                    );

                    botao.classList.add(
                        "active"
                    );

                    filtroAtual =
                        botao.dataset.filter;

                    renderizarProjetos();

                }
            );

        }
    );

}


/* Configurar pesquisa */

function configurarPesquisa() {

    const input =
        document.getElementById(
            "pesquisaProjetos"
        );

    if (!input) {
        return;
    }

    input.addEventListener(
        "input",
        () => {

            renderizarProjetos();

        }
    );

}


/* Encontrar projeto */

function encontrarProjeto(
    projetoId
) {

    return projetos.find(
        projeto =>
            String(projeto.id) ===
            String(projetoId)
    );

}


/* Encontrar autor */

function obterUsuarioProjeto(
    projeto
) {

    const id =
        projeto.criadorId ??
        projeto.usuarioId ??
        projeto.idUsuario;

    return usuarios.find(
        usuario =>
            String(usuario.id) ===
            String(id)
    );

}


/* Nome do autor */

function obterNomeAutor(
    projeto
) {

    const usuario =
        obterUsuarioProjeto(
            projeto
        );

    if (usuario) {

        return (
            usuario.nome ||
            ""
        );

    }

    return (
        projeto.criadorNome ||
        projeto.usuarioNome ||
        ""
    );

}


/* Tecnologias */

function obterTecnologias(
    projeto
) {

    if (
        Array.isArray(
            projeto.tecnologias
        )
    ) {

        return projeto.tecnologias;

    }

    if (
        Array.isArray(
            projeto.habilidades
        )
    ) {

        return projeto.habilidades;

    }

    if (
        typeof projeto.tecnologias ===
        "string"
    ) {

        return projeto.tecnologias
            .split(",")
            .map(
                item =>
                    item.trim()
            )
            .filter(
                Boolean
            );

    }

    return [];

}


/* Data do projeto */

function formatarDataProjeto(
    projeto
) {

    const data =
        projeto.dataCriacao ??
        projeto.criadoEm ??
        projeto.data;

    if (!data) {

        return "Projeto";

    }

    const dataConvertida =
        new Date(data);

    if (
        Number.isNaN(
            dataConvertida.getTime()
        )
    ) {

        return String(data);

    }

    return dataConvertida.toLocaleDateString(
        "pt-BR"
    );

}


/* Tempo para ordenação */

function obterTempo(
    projeto
) {

    const data =
        projeto.dataCriacao ??
        projeto.criadoEm ??
        projeto.data;

    if (!data) {

        return 0;

    }

    const tempo =
        new Date(data).getTime();

    return Number.isNaN(
        tempo
    )
        ? 0
        : tempo;

}


/* Salvar projetos */

function salvarProjetos() {

    localStorage.setItem(
        "projetos",
        JSON.stringify(
            projetos
        )
    );

}


/* Mostrar mensagem */

function mostrarMensagem(
    mensagem
) {

    const existente =
        document.getElementById(
            "communityNotification"
        );

    if (existente) {

        existente.remove();

    }

    const notification =
        document.createElement(
            "div"
        );

    notification.id =
        "communityNotification";

    notification.innerText =
        mensagem;

    notification.style.position =
        "fixed";

    notification.style.left =
        "50%";

    notification.style.bottom =
        "25px";

    notification.style.transform =
        "translateX(-50%)";

    notification.style.padding =
        "12px 18px";

    notification.style.borderRadius =
        "12px";

    notification.style.background =
        "rgba(20,20,40,0.95)";

    notification.style.border =
        "1px solid rgba(255,255,255,0.18)";

    notification.style.color =
        "#fff";

    notification.style.zIndex =
        "10000";

    notification.style.fontSize =
        "0.85rem";

    document.body.appendChild(
        notification
    );

    setTimeout(
        () => {

            if (notification) {

                notification.remove();

            }

        },
        2500
    );

}


/* Evitar HTML */

function escapeHTML(
    texto
) {

    return String(texto)
        .replace(
            /&/g,
            "&amp;"
        )
        .replace(
            /</g,
            "&lt;"
        )
        .replace(
            />/g,
            "&gt;"
        )
        .replace(
            /"/g,
            "&quot;"
        )
        .replace(
            /'/g,
            "&#039;"
        );

}


/* Escape para JavaScript */

function escapeJS(
    texto
) {

    return String(texto)
        .replace(
            /\\/g,
            "\\\\"
        )
        .replace(
            /'/g,
            "\\'"
        );

}


/* Abrir menu lateral */

function openSideMenu() {

    const sideMenu =
        document.getElementById(
            "sideMenu"
        );

    const sideOverlay =
        document.getElementById(
            "sideOverlay"
        );

    sideMenu.classList.add(
        "active"
    );

    sideOverlay.classList.add(
        "active"
    );

}


/* Fechar menu lateral */

function closeSideMenu() {

    const sideMenu =
        document.getElementById(
            "sideMenu"
        );

    const sideOverlay =
        document.getElementById(
            "sideOverlay"
        );

    sideMenu.classList.remove(
        "active"
    );

    sideOverlay.classList.remove(
        "active"
    );

}


/* Fechar modal clicando fora */

document.addEventListener(
    "click",
    event => {

        const commentsModal =
            document.getElementById(
                "commentsModal"
            );

        const reportModal =
            document.getElementById(
                "reportModal"
            );

        if (
            commentsModal &&
            event.target ===
            commentsModal
        ) {

            fecharComentarios();

        }

        if (
            reportModal &&
            event.target ===
            reportModal
        ) {

            fecharDenuncia();

        }

    }

    
);

function visualizarProjeto(projetoId) {
    const projeto = encontrarProjeto(projetoId);

    if (!projeto) {
        mostrarMensagem("Projeto não encontrado.");
        return;
    }

    window.location.href =
        `../ProjetosDetalhes/projeto.html?id=${encodeURIComponent(projeto.id)}&origem=comunidade`;
}