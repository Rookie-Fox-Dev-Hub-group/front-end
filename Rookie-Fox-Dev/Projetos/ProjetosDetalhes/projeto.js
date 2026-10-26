let projetoAtual = null;
let usuarioAtual = null;

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const usuarioId =
            localStorage.getItem("usuarioId");

        if (!usuarioId) {

            window.location.href =
                "../../Login/index.html";

            return;
        }

        usuarioAtual =
            obterUsuario(usuarioId);

        const parametros =
            new URLSearchParams(
                window.location.search
            );

        const projetoId =
            parametros.get("id");

        const origem =
            parametros.get("origem");

        const projetoContainer =
            document.getElementById(
                "projectContainer"
            );

        const notFound =
            document.getElementById(
                "notFound"
            );

        const voltarBtn =
            document.getElementById(
                "voltarBtn"
            );

        projetoAtual =
            obterProjeto(projetoId);

        if (!projetoAtual) {

            projetoContainer.style.display =
                "none";

            notFound.style.display =
                "flex";

            return;
        }

        prepararProjeto(
            projetoAtual
        );

        mostrarProjeto(
            projetoAtual
        );

        if (voltarBtn) {

            voltarBtn.addEventListener(
                "click",
                () => {

                    if (
                        origem ===
                        "comunidade"
                    ) {

                        window.location.href =
                            "../Comunidade/comunidade.html";

                    } else {

                        window.location.href =
                            "../ProjetosMain/projetos.html";

                    }

                }
            );

        }

        configurarParticipacao();

        configurarMenu();

        configurarCompartilhamento();
    }
);

function obterProjeto(projetoId) {

    const projetos =
        JSON.parse(
            localStorage.getItem(
                "projetos"
            )
        ) || [];

    if (!Array.isArray(projetos)) {
        return null;
    }

    return projetos.find(
        projeto =>
            String(projeto.id) ===
            String(projetoId)
    );
}

function prepararProjeto(projeto) {

    if (!Array.isArray(projeto.participantes)) {
        projeto.participantes = [];
    }

    if (!Array.isArray(projeto.candidaturas)) {
        projeto.candidaturas = [];
    }

    salvarProjetos();
}

function salvarProjetos() {

    const projetos =
        JSON.parse(
            localStorage.getItem(
                "projetos"
            )
        ) || [];

    const indice =
        projetos.findIndex(
            projeto =>
                String(projeto.id) ===
                String(projetoAtual.id)
        );

    if (indice !== -1) {

        projetos[indice] =
            projetoAtual;

        localStorage.setItem(
            "projetos",
            JSON.stringify(projetos)
        );
    }
}

function mostrarProjeto(projeto) {

    const categoria =
        projeto.categoria ||
        "Projeto";

    const nomeCriador =
        projeto.criador ||
        projeto.criadorNome ||
        projeto.usuarioNome ||
        obterNomeUsuario(
            projeto.criadorId ||
            projeto.usuarioId ||
            projeto.idUsuario
        ) ||
        "Usuário";

    const xp =
        Number(
            projeto.xpGanho
        ) || 0;

    document.getElementById(
        "projectCategory"
    ).textContent =
        categoria;

    document.getElementById(
        "projectXp"
    ).textContent =
        `+${xp} XP`;

    document.getElementById(
        "projectName"
    ).textContent =
        projeto.nome ||
        "Projeto sem nome";

    document.getElementById(
        "projectCreator"
    ).textContent =
        nomeCriador;

    document.getElementById(
        "projectDescription"
    ).textContent =
        projeto.descricao ||
        "Este projeto ainda não possui uma descrição.";

    carregarIcone(
        projeto
    );

    carregarTecnologias(
        projeto
    );

    carregarInformacoes(
        projeto
    );

    carregarFuncoes(
        projeto
    );

    carregarParticipantes(
        projeto
    );

    carregarCandidaturas(
        projeto
    );

    carregarLinks(
        projeto
    );

    verificarCriador(
        projeto
    );
}

function carregarIcone(projeto) {

    const icon =
        document.getElementById(
            "projectIcon"
        );

    if (!icon) {
        return;
    }

    const categoria =
        String(
            projeto.categoria ||
            ""
        ).toLowerCase();

    let classe =
        "fa-folder";

    if (
        categoria.includes("web")
    ) {
        classe = "fa-globe";
    } else if (
        categoria.includes("mobile")
    ) {
        classe = "fa-mobile-screen";
    } else if (
        categoria.includes("desktop")
    ) {
        classe = "fa-desktop";
    } else if (
        categoria.includes("jogo") ||
        categoria.includes("game")
    ) {
        classe = "fa-gamepad";
    } else if (
        categoria.includes("dados")
    ) {
        classe = "fa-database";
    }

    icon.innerHTML =
        `<i class="fa-solid ${classe}"></i>`;
}

function carregarTecnologias(projeto) {

    const container =
        document.getElementById(
            "projectTechnologies"
        );

    if (!container) {
        return;
    }

    const tecnologias =
        obterTecnologias(
            projeto
        );

    container.innerHTML =
        "";

    if (
        tecnologias.length ===
        0
    ) {

        container.innerHTML = `
            <span class="tech-tag">
                Não informado
            </span>
        `;

        return;
    }

    tecnologias.forEach(
        tecnologia => {

            const span =
                document.createElement(
                    "span"
                );

            span.className =
                "tech-tag";

            span.textContent =
                tecnologia;

            container.appendChild(
                span
            );

        }
    );
}

function carregarInformacoes(projeto) {

    const modalidade =
        document.getElementById(
            "projectModalidade"
        );

    const remuneracao =
        document.getElementById(
            "projectRemuneracao"
        );

    const vagas =
        document.getElementById(
            "projectVagas"
        );

    const modalidadeValor =
        projeto.modalidade ||
        "Não informado";

    const remuneracaoValor =
        projeto.remuneracao ||
        "Não informado";

    let vagasValor =
        "Não informado";

    if (
        projeto.vagasDisponiveis !==
        undefined &&
        projeto.vagasDisponiveis !==
        null
    ) {

        vagasValor =
            projeto.vagasDisponiveis;

    } else if (
        projeto.vagas !==
        undefined &&
        projeto.vagas !==
        null
    ) {

        vagasValor =
            projeto.vagas;
    }

    if (modalidade) {

        modalidade.textContent =
            modalidadeValor;
    }

    if (remuneracao) {

        remuneracao.textContent =
            remuneracaoValor;
    }

    if (vagas) {

        vagas.textContent =
            vagasValor;
    }

    atualizarStatus(
        projeto
    );
}

function atualizarStatus(projeto) {

    const status =
        document.getElementById(
            "projectStatus"
        );

    if (!status) {
        return;
    }

    if (
        projeto.vagasDisponiveis !==
        undefined &&
        Number(
            projeto.vagasDisponiveis
        ) > 0
    ) {

        status.textContent =
            `${projeto.vagasDisponiveis} vaga(s) disponível(is)`;

        return;
    }

    if (
        projeto.vagas !==
        undefined &&
        projeto.vagas !==
        null
    ) {

        status.textContent =
            "Projeto sem vagas disponíveis";

        return;
    }

    status.textContent =
        "Projeto disponível";
}

function carregarFuncoes(projeto) {

    const section =
        document.getElementById(
            "funcoesSection"
        );

    const container =
        document.getElementById(
            "funcoesList"
        );

    if (!section || !container) {
        return;
    }

    container.innerHTML =
        "";

    if (
        !Array.isArray(
            projeto.funcoes
        ) ||
        projeto.funcoes.length ===
        0
    ) {

        section.style.display =
            "none";

        return;
    }

    section.style.display =
        "block";

    projeto.funcoes.forEach(
        funcao => {

            const card =
                document.createElement(
                    "div"
                );

            card.className =
                "funcao-card";

            const nome =
                funcao.nome ||
                "Função";

            const quantidade =
                funcao.quantidade ||
                1;

            const descricao =
                funcao.descricao ||
                "Sem descrição.";

            card.innerHTML = `
                <div class="funcao-header">

                    <h3>
                        ${escaparHTML(nome)}
                    </h3>

                    <span class="funcao-quantidade">
                        ${quantidade} vaga(s)
                    </span>

                </div>

                <p>
                    ${escaparHTML(descricao)}
                </p>
            `;

            container.appendChild(
                card
            );
        }
    );
}

function carregarParticipantes(projeto) {

    const section =
        document.getElementById(
            "participantesSection"
        );

    const container =
        document.getElementById(
            "participantesList"
        );

    if (!section || !container) {
        return;
    }

    container.innerHTML =
        "";

    const lista =
        [];

    const ids =
        new Set();

    const criadorId =
        projeto.criadorId ||
        projeto.usuarioId ||
        projeto.idUsuario;

    const usuarioCriador =
        obterUsuario(
            criadorId
        );

    const nomeCriador =
        projeto.criador ||
        projeto.criadorNome ||
        projeto.usuarioNome ||
        usuarioCriador?.nome ||
        "Criador do projeto";

    adicionarParticipante(
        lista,
        ids,
        {
            id: criadorId,
            nome: nomeCriador,
            foto:
                usuarioCriador?.perfil?.foto ||
                usuarioCriador?.fotoPerfil ||
                usuarioCriador?.perfilFoto ||
                "../../img/userperfil-removebg-preview-removebg-preview.png",
            tipo: "Criador"
        }
    );

    projeto.participantes.forEach(
        participante => {

            let id = "";
            let nome = "";
            let foto = "";

            if (
                typeof participante ===
                "object" &&
                participante !== null
            ) {

                id =
                    participante.usuarioId ||
                    participante.id ||
                    "";

                nome =
                    participante.usuarioNome ||
                    participante.nome ||
                    "";

                foto =
                    participante.foto ||
                    "";

            } else {

                id =
                    participante;
            }

            const usuario =
                obterUsuario(id);

            nome =
                nome ||
                usuario?.nome ||
                "Usuário";

            foto =
                foto ||
                usuario?.perfil?.foto ||
                usuario?.fotoPerfil ||
                usuario?.perfilFoto ||
                "../../img/userperfil-removebg-preview-removebg-preview.png";

            adicionarParticipante(
                lista,
                ids,
                {
                    id,
                    nome,
                    foto,
                    tipo: "Participante"
                }
            );
        }
    );

    if (lista.length === 0) {

        container.innerHTML = `
            <p class="sem-participantes">
                Nenhum integrante informado.
            </p>
        `;

        return;
    }

    lista.forEach(
        pessoa => {

            const card =
                document.createElement(
                    "div"
                );

            card.className =
                "participante-card";

            card.innerHTML = `
                <img
                    src="${escaparAtributo(pessoa.foto)}"
                    alt="Foto de ${escaparHTML(pessoa.nome)}">

                <div class="participante-info">

                    <strong>
                        ${escaparHTML(pessoa.nome)}
                    </strong>

                    <span>
                        ${escaparHTML(pessoa.tipo)}
                    </span>

                </div>
            `;

            container.appendChild(
                card
            );
        }
    );
}

function adicionarParticipante(
    lista,
    ids,
    pessoa
) {

    if (
        pessoa.id !== undefined &&
        pessoa.id !== null &&
        pessoa.id !== ""
    ) {

        const chave =
            String(pessoa.id);

        if (ids.has(chave)) {
            return;
        }

        ids.add(chave);

    } else {

        const chave =
            pessoa.nome
                .toLowerCase();

        if (ids.has(chave)) {
            return;
        }

        ids.add(chave);
    }

    lista.push(
        pessoa
    );
}

function carregarCandidaturas(projeto) {

    const section =
        document.getElementById(
            "candidaturasSection"
        );

    const container =
        document.getElementById(
            "candidaturasList"
        );

    if (!section || !container) {
        return;
    }

    const usuarioId =
        localStorage.getItem(
            "usuarioId"
        );

    const criadorId =
        projeto.criadorId ||
        projeto.usuarioId ||
        projeto.idUsuario;

    if (
        String(usuarioId) !==
        String(criadorId)
    ) {

        section.style.display =
            "none";

        return;
    }

    section.style.display =
        "block";

    container.innerHTML =
        "";

    if (
        projeto.candidaturas.length ===
        0
    ) {

        container.innerHTML = `
            <p class="sem-candidaturas">
                Nenhuma candidatura recebida.
            </p>
        `;

        return;
    }

    projeto.candidaturas.forEach(
        candidatura => {

            const card =
                document.createElement(
                    "div"
                );

            card.className =
                "candidatura-card";

            const statusTexto =
                obterTextoStatus(
                    candidatura.status
                );

            const statusClasse =
                candidatura.status ||
                "pendente";

            card.innerHTML = `
                <div class="candidatura-info">

                    <strong>
                        ${escaparHTML(
                            candidatura.usuarioNome ||
                            obterNomeUsuario(
                                candidatura.usuarioId
                            ) ||
                            "Usuário"
                        )}
                    </strong>

                    <span class="candidatura-status ${statusClasse}">
                        ${statusTexto}
                    </span>

                </div>

                <div class="candidatura-acoes">

                    ${
                        candidatura.status ===
                        "pendente"
                            ? `
                                <button
                                    class="candidatura-btn accept"
                                    onclick="aceitarCandidatura('${escaparAtributo(candidatura.id)}')">

                                    <i class="fa-solid fa-check"></i>

                                    Aceitar

                                </button>

                                <button
                                    class="candidatura-btn reject"
                                    onclick="recusarCandidatura('${escaparAtributo(candidatura.id)}')">

                                    <i class="fa-solid fa-xmark"></i>

                                    Não aceitar

                                </button>
                            `
                            : ""
                    }

                </div>
            `;

            container.appendChild(
                card
            );
        }
    );
}

function configurarParticipacao() {

    const botao =
        document.getElementById(
            "participateBtn"
        );

    if (!botao) {
        return;
    }

    botao.addEventListener(
        "click",
        () => {

            candidatarSe();
        }
    );
}

function candidatarSe() {

    if (!projetoAtual) {
        return;
    }

    const usuarioId =
        localStorage.getItem(
            "usuarioId"
        );

    const criadorId =
        projetoAtual.criadorId ||
        projetoAtual.usuarioId ||
        projetoAtual.idUsuario;

    if (
        String(usuarioId) ===
        String(criadorId)
    ) {

        mostrarMensagem(
            "Você é o criador deste projeto."
        );

        return;
    }

    const candidaturaExistente =
        projetoAtual.candidaturas.find(
            candidatura =>
                String(
                    candidatura.usuarioId
                ) ===
                String(usuarioId)
        );

    if (
        candidaturaExistente
    ) {

        if (
            candidaturaExistente.status ===
            "pendente"
        ) {

            mostrarMensagem(
                "Sua candidatura já está pendente."
            );

        } else if (
            candidaturaExistente.status ===
            "aceita"
        ) {

            mostrarMensagem(
                "Você já foi aceito neste projeto."
            );

        } else {

            mostrarMensagem(
                "Sua candidatura foi recusada."
            );
        }

        return;
    }

    if (
        projetoAtual.vagasDisponiveis !==
        undefined &&
        Number(
            projetoAtual.vagasDisponiveis
        ) <= 0
    ) {

        mostrarMensagem(
            "Este projeto não possui vagas disponíveis."
        );

        return;
    }

    const nome =
        usuarioAtual?.nome ||
        localStorage.getItem(
            "usuarioNome"
        ) ||
        "Usuário";

    const candidatura = {

        id:
            `candidatura_${Date.now()}_${usuarioId}`,

        usuarioId:
            String(usuarioId),

        usuarioNome:
            nome,

        status:
            "pendente",

        data:
            new Date().toISOString()
    };

    projetoAtual.candidaturas.push(
        candidatura
    );

    salvarProjetos();

    atualizarBotaoParticipacao();

    carregarCandidaturas(
        projetoAtual
    );

    mostrarMensagem(
        "Você foi inscrito no projeto! Qualquer atualização será enviada para o seu e-mail."
    );
}

function aceitarCandidatura(
    candidaturaId
) {

    if (!projetoAtual) {
        return;
    }

    const candidatura =
        projetoAtual.candidaturas.find(
            item =>
                String(item.id) ===
                String(candidaturaId)
        );

    if (!candidatura) {
        return;
    }

    if (
        candidatura.status !==
        "pendente"
    ) {
        return;
    }

    if (
        projetoAtual.vagasDisponiveis !==
        undefined &&
        Number(
            projetoAtual.vagasDisponiveis
        ) <= 0
    ) {

        mostrarMensagem(
            "Não há mais vagas disponíveis."
        );

        return;
    }

    candidatura.status =
        "aceita";

    if (
        !Array.isArray(
            projetoAtual.participantes
        )
    ) {

        projetoAtual.participantes =
            [];
    }

    const jaParticipa =
        projetoAtual.participantes.some(
            participante => {

                const id =
                    typeof participante ===
                    "object"
                        ? participante.usuarioId ||
                          participante.id
                        : participante;

                return String(id) ===
                    String(
                        candidatura.usuarioId
                    );
            }
        );

    if (!jaParticipa) {

        projetoAtual.participantes.push({

            usuarioId:
                String(
                    candidatura.usuarioId
                ),

            usuarioNome:
                candidatura.usuarioNome

        });
    }

    if (
        projetoAtual.vagasDisponiveis !==
        undefined
    ) {

        const vagas =
            Number(
                projetoAtual.vagasDisponiveis
            );

        if (!Number.isNaN(vagas)) {

            projetoAtual.vagasDisponiveis =
                Math.max(
                    0,
                    vagas - 1
                );
        }
    }

    salvarProjetos();

    carregarParticipantes(
        projetoAtual
    );

    carregarCandidaturas(
        projetoAtual
    );

    carregarInformacoes(
        projetoAtual
    );

    atualizarBotaoParticipacao();

    mostrarMensagem(
        `${candidatura.usuarioNome || "Candidato"} foi aceito no projeto.`
    );
}

function recusarCandidatura(
    candidaturaId
) {

    if (!projetoAtual) {
        return;
    }

    const candidatura =
        projetoAtual.candidaturas.find(
            item =>
                String(item.id) ===
                String(candidaturaId)
        );

    if (!candidatura) {
        return;
    }

    candidatura.status =
        "recusada";

    salvarProjetos();

    carregarCandidaturas(
        projetoAtual
    );

    mostrarMensagem(
        `${candidatura.usuarioNome || "Candidato"} não foi aceito no projeto.`
    );
}

function atualizarBotaoParticipacao() {

    const botao =
        document.getElementById(
            "participateBtn"
        );

    if (!botao || !projetoAtual) {
        return;
    }

    const usuarioId =
        localStorage.getItem(
            "usuarioId"
        );

    const criadorId =
        projetoAtual.criadorId ||
        projetoAtual.usuarioId ||
        projetoAtual.idUsuario;

    if (
        String(usuarioId) ===
        String(criadorId)
    ) {

        botao.disabled =
            true;

        botao.innerHTML = `
            <i class="fa-solid fa-crown"></i>
            Você é o criador
        `;

        return;
    }

    const candidatura =
        projetoAtual.candidaturas.find(
            item =>
                String(
                    item.usuarioId
                ) ===
                String(usuarioId)
        );

    if (candidatura) {

        botao.disabled =
            true;

        if (
            candidatura.status ===
            "pendente"
        ) {

            botao.innerHTML = `
                <i class="fa-solid fa-clock"></i>
                Candidatura pendente
            `;

        } else if (
            candidatura.status ===
            "aceita"
        ) {

            botao.innerHTML = `
                <i class="fa-solid fa-check"></i>
                Você foi aceito!
            `;

        } else {

            botao.innerHTML = `
                <i class="fa-solid fa-xmark"></i>
                Candidatura recusada
            `;
        }

        return;
    }

    if (
        projetoAtual.vagasDisponiveis !==
        undefined &&
        Number(
            projetoAtual.vagasDisponiveis
        ) <= 0
    ) {

        botao.disabled =
            true;

        botao.innerHTML = `
            <i class="fa-solid fa-ban"></i>
            Sem vagas
        `;

        return;
    }

    botao.disabled =
        false;

    botao.innerHTML = `
        <i class="fa-solid fa-hand"></i>
        Participar do projeto
    `;
}

function verificarCriador(projeto) {

    atualizarBotaoParticipacao(
        projeto
    );
}

function obterTextoStatus(status) {

    if (status === "aceita") {
        return "Aceita";
    }

    if (status === "recusada") {
        return "Não aceita";
    }

    return "Pendente";
}

function obterUsuario(usuarioId) {

    if (
        usuarioId === undefined ||
        usuarioId === null ||
        usuarioId === ""
    ) {
        return null;
    }

    const usuarios =
        JSON.parse(
            localStorage.getItem(
                "usuarios"
            )
        ) || [];

    return usuarios.find(
        usuario =>
            String(usuario.id) ===
            String(usuarioId)
    ) || null;
}

function obterNomeUsuario(usuarioId) {

    const usuario =
        obterUsuario(
            usuarioId
        );

    return usuario?.nome ||
        "";
}

function carregarLinks(projeto) {

    const section =
        document.getElementById(
            "linksSection"
        );

    const container =
        document.getElementById(
            "projectLinks"
        );

    if (!section || !container) {
        return;
    }

    container.innerHTML =
        "";

    let possuiLink =
        false;

    if (projeto.github) {

        possuiLink =
            true;

        const github =
            document.createElement(
                "a"
            );

        github.href =
            projeto.github;

        github.target =
            "_blank";

        github.rel =
            "noopener noreferrer";

        github.className =
            "project-link github-link";

        github.innerHTML = `
            <i class="fa-brands fa-github"></i>
            GitHub
        `;

        container.appendChild(
            github
        );
    }

    if (projeto.link) {

        possuiLink =
            true;

        const link =
            document.createElement(
                "a"
            );

        link.href =
            projeto.link;

        link.target =
            "_blank";

        link.rel =
            "noopener noreferrer";

        link.className =
            "project-link";

        link.innerHTML = `
            <i class="fa-solid fa-arrow-up-right-from-square"></i>
            Ver projeto
        `;

        container.appendChild(
            link
        );
    }

    if (!possuiLink) {

        section.style.display =
            "none";

        return;
    }

    section.style.display =
        "block";
}

function obterTecnologias(projeto) {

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

function escaparHTML(texto) {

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

function escaparAtributo(texto) {

    return escaparHTML(
        texto
    );
}

function mostrarMensagem(mensagem) {

    const existente =
        document.getElementById(
            "projectMessage"
        );

    if (existente) {
        existente.remove();
    }

    const mensagemElemento =
        document.createElement(
            "div"
        );

    mensagemElemento.id =
        "projectMessage";

    mensagemElemento.className =
        "mensagem";

    mensagemElemento.textContent =
        mensagem;

    document.body.appendChild(
        mensagemElemento
    );

    requestAnimationFrame(
        () => {

            mensagemElemento.classList.add(
                "show"
            );

        }
    );

    setTimeout(
        () => {

            mensagemElemento.classList.remove(
                "show"
            );

            setTimeout(
                () => {

                    if (
                        mensagemElemento
                        .parentNode
                    ) {

                        mensagemElemento.remove();
                    }

                },
                300
            );

        },
        3000
    );
}

function configurarMenu() {

    const sideMenu =
        document.getElementById(
            "sideMenu"
        );

    const sideOverlay =
        document.getElementById(
            "sideOverlay"
        );

    window.openSideMenu =
        function () {

            sideMenu.classList.add(
                "active"
            );

            sideOverlay.classList.add(
                "active"
            );
        };

    window.closeSideMenu =
        function () {

            sideMenu.classList.remove(
                "active"
            );

            sideOverlay.classList.remove(
                "active"
            );
        };
}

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

    window.location.href =
        "../../Login/index.html";
}

window.sair =
    sair;

window.aceitarCandidatura =
    aceitarCandidatura;

window.recusarCandidatura =
    recusarCandidatura;

    
function configurarCompartilhamento() {

    const modal = document.getElementById("shareModal");
    const abrirBtn = document.getElementById("compartilharBtn");
    const fecharBtn = document.getElementById("fecharCompartilhamento");
    const copiarBtn = document.getElementById("copiarLinkBtn");
    const whatsappBtn = document.getElementById("whatsappBtn");
    const nativoBtn = document.getElementById("compartilharNativoBtn");
    const convidarBtn = document.getElementById("convidarUsuarioBtn");
    const campoUsuario = document.getElementById("usuarioConvite");

    if (!modal || !abrirBtn) {
        return;
    }

    const conviteSection = document.querySelector(".invite-section");

    const criadorId =
        projetoAtual.criadorId ||
        projetoAtual.usuarioId ||
        projetoAtual.idUsuario;

    if (
        conviteSection &&
        String(criadorId) !== String(localStorage.getItem("usuarioId"))
    ) {
        conviteSection.style.display = "none";
    }

    abrirBtn.addEventListener("click", () => {
        modal.style.display = "flex";
    });

    if (fecharBtn) {
        fecharBtn.addEventListener("click", () => {
            modal.style.display = "none";
        });
    }

    modal.addEventListener("click", (evento) => {
        if (evento.target === modal) {
            modal.style.display = "none";
        }
    });

    document.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape") {
            modal.style.display = "none";
        }
    });

    if (copiarBtn) {
        copiarBtn.addEventListener("click", async () => {
            const link = window.location.href;

            try {
                await navigator.clipboard.writeText(link);
                mostrarMensagem("Link copiado!");
            } catch {
                const campo = document.createElement("textarea");

                campo.value = link;
                campo.style.position = "fixed";
                campo.style.opacity = "0";

                document.body.appendChild(campo);
                campo.select();

                const copiado = document.execCommand("copy");
                campo.remove();

                if (copiado) {
                    mostrarMensagem("Link copiado!");
                } else {
                    mostrarMensagem("Não foi possível copiar o link.");
                }
            }
        });
    }

    if (whatsappBtn) {
        whatsappBtn.addEventListener("click", () => {
            const link = window.location.href;
            const nome = projetoAtual.nome || "projeto";
            const mensagem = `Confira este projeto: ${nome}\n${link}`;

            window.open(
                `https://wa.me/?text=${encodeURIComponent(mensagem)}`,
                "_blank",
                "noopener,noreferrer"
            );
        });
    }

    if (nativoBtn) {
        nativoBtn.addEventListener("click", async () => {
            const dados = {
                title: projetoAtual.nome || "Projeto",
                text: "Confira este projeto!",
                url: window.location.href
            };

            if (navigator.share) {
                try {
                    await navigator.share(dados);
                } catch (erro) {
                    if (erro.name !== "AbortError") {
                        mostrarMensagem("Não foi possível compartilhar.");
                    }
                }
            } else {
                try {
                    await navigator.clipboard.writeText(dados.url);
                    mostrarMensagem("Seu navegador não oferece compartilhamento nativo. Link copiado!");
                } catch {
                    mostrarMensagem("Use a opção Copiar link.");
                }
            }
        });
    }

    if (convidarBtn && campoUsuario) {
        convidarBtn.addEventListener("click", () => {
            convidarColaborador(campoUsuario.value);
        });
    }
}

function convidarColaborador(identificacao) {

    const busca = identificacao.trim().toLowerCase();

    if (!busca) {
        mostrarMensagem("Informe o nome ou e-mail do usuário.");
        return;
    }

    const criadorId =
        projetoAtual.criadorId ||
        projetoAtual.usuarioId ||
        projetoAtual.idUsuario;

    const usuarioId = localStorage.getItem("usuarioId");

    if (String(criadorId) !== String(usuarioId)) {
        mostrarMensagem("Somente o criador pode convidar colaboradores.");
        return;
    }

    const usuarios =
        JSON.parse(localStorage.getItem("usuarios")) || [];

    const convidado = usuarios.find(usuario =>
        String(usuario.nome || "").toLowerCase() === busca ||
        String(usuario.email || "").toLowerCase() === busca
    );

    if (!convidado) {
        mostrarMensagem("Nenhum usuário encontrado com esse nome ou e-mail.");
        return;
    }

    if (String(convidado.id) === String(usuarioId)) {
        mostrarMensagem("Você não pode convidar a si mesmo.");
        return;
    }

    if (!Array.isArray(projetoAtual.convites)) {
        projetoAtual.convites = [];
    }

    const conviteExistente = projetoAtual.convites.some(convite =>
        String(convite.usuarioId) === String(convidado.id) &&
        convite.status === "pendente"
    );

    if (conviteExistente) {
        mostrarMensagem("Esse usuário já possui um convite pendente.");
        return;
    }

    projetoAtual.convites.push({
        id: `convite_${Date.now()}_${convidado.id}`,
        usuarioId: String(convidado.id),
        usuarioNome: convidado.nome || "Usuário",
        status: "pendente",
        data: new Date().toISOString()
    });

    salvarProjetos();

    document.getElementById("usuarioConvite").value = "";

    mostrarMensagem("Convite registrado para " + (convidado.nome || "o usuário") + "!");
}
