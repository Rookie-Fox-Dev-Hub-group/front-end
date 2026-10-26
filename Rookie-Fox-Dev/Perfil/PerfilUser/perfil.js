document.addEventListener("DOMContentLoaded", () => {

    const usuarioId =
        localStorage.getItem("usuarioId");


    if (!usuarioId) {

        window.location.href =
            "../../Login/index.html";

        return;

    }


    const usuarios =
        JSON.parse(
            localStorage.getItem("usuarios")
        ) || [];


    const usuario =
        usuarios.find(
            usuarioItem =>
                String(usuarioItem.id) ===
                String(usuarioId)
        );


    if (!usuario) {

        localStorage.removeItem(
            "usuarioId"
        );

        window.location.href =
            "../../Login/index.html";

        return;

    }


    if (
        !localStorage.getItem(
            "curtidasZeradas"
        )
    ) {

        usuarios.forEach(
            usuarioItem => {

                usuarioItem.curtidas = 0;

                usuarioItem.curtidasPorUsuarios = [];

                usuarioItem.curtidasThumb = 0;

                usuarioItem.curtidasThumbPorUsuarios = [];

            }
        );


        localStorage.setItem(
            "usuarios",
            JSON.stringify(usuarios)
        );


        localStorage.setItem(
            "curtidasZeradas",
            "true"
        );

    }


    if (
        typeof usuario.xp !==
        "number"
    ) {

        usuario.xp = 0;

    }


    if (
        typeof usuario.nivel !==
        "number"
    ) {

        usuario.nivel = 1;

    }


    if (
        typeof usuario.projetos !==
        "number"
    ) {

        usuario.projetos = 0;

    }


    if (!Array.isArray(usuario.amigos)) {

        usuario.amigos = [];

    }


    if (!Array.isArray(usuario.seguidores)) {

        usuario.seguidores = [];

    }


    if (!Array.isArray(usuario.seguindo)) {

        usuario.seguindo = [];

    }


    if (!Array.isArray(usuario.solicitacoesEnviadas)) {

        usuario.solicitacoesEnviadas = [];

    }


    if (!Array.isArray(usuario.solicitacoesRecebidas)) {

        usuario.solicitacoesRecebidas = [];

    }


    if (
        !Array.isArray(
            usuario.curtidasPorUsuarios
        )
    ) {

        usuario.curtidasPorUsuarios = [];

    }


    if (
        !Array.isArray(
            usuario.curtidasThumbPorUsuarios
        )
    ) {

        usuario.curtidasThumbPorUsuarios = [];

    }


    if (!usuario.perfil) {

        usuario.perfil = {};

    }


    usuario.curtidas =
        usuario.curtidasPorUsuarios.length;


    usuario.curtidasThumb =
        usuario.curtidasThumbPorUsuarios.length;


    const nomePerfil =
        document.getElementById(
            "nomePerfil"
        );


    const emailPerfil =
        document.getElementById(
            "emailPerfil"
        );


    const areaPerfil =
        document.getElementById(
            "areaPerfil"
        );


    const nivelPerfil =
        document.getElementById(
            "nivelPerfil"
        );


    const projetosCount =
        document.getElementById(
            "projetosCount"
        );


    const amigosCount =
        document.getElementById(
            "amigosCount"
        );


    const curtidasCount =
        document.getElementById(
            "curtidasCount"
        );


    const sobrePerfil =
        document.getElementById(
            "sobrePerfil"
        );


    const habilidadesLista =
        document.getElementById(
            "habilidadesLista"
        );


    const interessesLista =
        document.getElementById(
            "interessesLista"
        );


    const experienciasPerfil =
        document.getElementById(
            "experienciasPerfil"
        );


    const objetivosLista =
        document.getElementById(
            "objetivosLista"
        );


    const fotoPerfilUsuario =
        document.getElementById(
            "fotoPerfilUsuario"
        );


    const heartBtn =
        document.getElementById(
            "heartBtn"
        );


    const thumbBtn =
        document.getElementById(
            "thumbBtn"
        );


    const heartCount =
        document.getElementById(
            "heartCount"
        );


    const thumbCount =
        document.getElementById(
            "thumbCount"
        );


    const btnProjetosPerfil =
        document.getElementById(
            "btnProjetosPerfil"
        );


    const projectsPanel =
        document.getElementById(
            "projectsPanel"
        );


    const meusProjetosLista =
        document.getElementById(
            "meusProjetosLista"
        );


    const projetoDestaqueNome =
        document.getElementById(
            "projetoDestaqueNome"
        );


    const projetoDestaqueDescricao =
        document.getElementById(
            "projetoDestaqueDescricao"
        );


    const atividadeLista =
        document.getElementById(
            "atividadeLista"
        );


    nomePerfil.innerText =
        usuario.nome ||
        "Usuário Rookie Fox";


    emailPerfil.innerText =
        usuario.email ||
        "email@rookiefox.com";


    areaPerfil.innerText =
        usuario.area ||
        "Desenvolvedor Rookie Fox";


    const projetos =
        JSON.parse(
            localStorage.getItem("projetos")
        ) || [];


    const meusProjetos =
        projetos.filter(
            projeto =>
                String(
                    projeto.criadorId
                ) === String(usuarioId)
        );


    usuario.projetos =
        meusProjetos.length;


    projetosCount.innerText =
        meusProjetos.length;


    /*
    ==================================================
    SISTEMA DE XP E NÍVEL - CONGELADO
    ==================================================

    Mantido para uso futuro.

    */

    /*
    
    const xpPorNivelBase =
        200;


    const xpTotal =
        Number(usuario.xp) || 0;


    let nivel =
        1;


    let xpAnterior =
        0;


    let xpMeta =
        xpPorNivelBase;


    while (
        xpTotal >= xpMeta
    ) {

        nivel++;

        xpAnterior =
            xpMeta;

        xpMeta +=
            xpPorNivelBase * nivel;

    }


    const xpAtual =
        xpTotal - xpAnterior;


    const xpNecessario =
        xpMeta - xpAnterior;


    const porcentagemXP =
        (xpAtual / xpNecessario) * 100;


    usuario.nivel =
        nivel;


    nivelPerfil.innerText =
        `Nível ${nivel}`;


    const nivelXp =
        document.getElementById(
            "nivelXp"
        );


    if (nivelXp) {

        nivelXp.innerText =
            `Nível ${nivel} · ${xpAtual} / ${xpNecessario} XP`;

    }


    const xpFill =
        document.getElementById(
            "xpFill"
        );


    if (xpFill) {

        xpFill.style.setProperty(
            "width",
            `${porcentagemXP}%`,
            "important"
        );

    }

    */


    /*
    ==================================================
    NÍVEL
    ==================================================

    O XP foi congelado.

    O nível atual continua sendo exibido
    através do valor salvo no usuário.

    */


    nivelPerfil.innerText =
        `Nível ${Number(usuario.nivel) || 1}`;


    /*
    ==================================================
    SISTEMA DE AMIGOS
    ==================================================

    Continua congelado.

    A estrutura dos dados permanece para não quebrar
    outras partes do projeto.

    */


    amigosCount.innerText =
        usuario.amigos.length;


    /*
    ==================================================
    CURTIDAS
    ==================================================
    */


    usuario.curtidas =
        usuario.curtidasPorUsuarios.length;


    usuario.curtidasThumb =
        usuario.curtidasThumbPorUsuarios.length;


    curtidasCount.innerText =
        usuario.curtidas;


    heartCount.innerText =
        usuario.curtidas;


    thumbCount.innerText =
        usuario.curtidasThumb;


    /*
    ==================================================
    SISTEMA DE RANKING CONGELADO
    ==================================================

    O cálculo continua guardado abaixo para uso futuro.

    Não é executado atualmente.

    */


    /*
    
    const ranking =
        calcularRanking(
            usuarios
        );


    const usuarioRanking =
        ranking.find(
            item =>
                item.tipo === "real" &&
                String(item.id) === String(usuarioId)
        );


    if (usuarioRanking) {

        usuario.pontosRanking =
            usuarioRanking.pontosRanking;


        usuario.posicaoRanking =
            usuarioRanking.posicaoRanking;


        rankingPerfil.innerText =
            `#${usuarioRanking.posicaoRanking} Rookie Fox`;

    } else {

        rankingPerfil.innerText =
            "--";

    }

    */


    /*
    ==================================================
    SISTEMA DE CONQUISTAS CONGELADO
    ==================================================

    Não será executado por enquanto.

    A função permanece abaixo para uso futuro.

    */


    /*
    
    atualizarConquistas(
        usuario,
        meusProjetos
    );

    */


    const indiceUsuario =
        usuarios.findIndex(
            usuarioItem =>
                String(usuarioItem.id) ===
                String(usuarioId)
        );


    if (indiceUsuario !== -1) {

        usuarios[indiceUsuario] =
            usuario;


        localStorage.setItem(
            "usuarios",
            JSON.stringify(usuarios)
        );

    }


    if (
        usuario.perfil.foto
    ) {

        fotoPerfilUsuario.src =
            usuario.perfil.foto;

    }


    sobrePerfil.innerText =
        usuario.perfil.sobre ||
        "Nenhuma informação adicionada ainda.";


    habilidadesLista.innerHTML =
        "";


    if (
        usuario.perfil.habilidades
    ) {

        usuario.perfil.habilidades
            .split(",")
            .forEach(
                habilidade => {

                    const texto =
                        habilidade.trim();


                    if (!texto) {
                        return;
                    }


                    const span =
                        document.createElement(
                            "span"
                        );


                    span.innerText =
                        texto;


                    habilidadesLista.appendChild(
                        span
                    );

                }
            );

    } else {

        habilidadesLista.innerHTML =
            "<span>Nenhuma habilidade adicionada.</span>";

    }


    interessesLista.innerHTML =
        "";


    if (
        usuario.perfil.interesses
    ) {

        usuario.perfil.interesses
            .split(",")
            .forEach(
                interesse => {

                    const texto =
                        interesse.trim();


                    if (!texto) {
                        return;
                    }


                    const span =
                        document.createElement(
                            "span"
                        );


                    span.innerText =
                        texto;


                    interessesLista.appendChild(
                        span
                    );

                }
            );

    } else {

        interessesLista.innerHTML =
            "<span>Nenhuma área adicionada.</span>";

    }


    experienciasPerfil.innerText =
        usuario.perfil.experiencias ||
        "Nenhuma experiência adicionada ainda.";


    objetivosLista.innerHTML =
        "";


    if (
        usuario.perfil.objetivos
    ) {

        usuario.perfil.objetivos
            .split(",")
            .forEach(
                objetivo => {

                    const texto =
                        objetivo.trim();


                    if (!texto) {
                        return;
                    }


                    const li =
                        document.createElement(
                            "li"
                        );


                    li.innerText =
                        texto;


                    objetivosLista.appendChild(
                        li
                    );

                }
            );

    } else {

        objetivosLista.innerHTML =
            "<li>Nenhum objetivo adicionado.</li>";

    }


    meusProjetosLista.innerHTML =
        "";


    if (
        meusProjetos.length === 0
    ) {

        const li =
            document.createElement(
                "li"
            );


        li.innerHTML = `
            <i class="fa-solid fa-folder-open"></i>
            Você ainda não criou nenhum projeto.
        `;


        meusProjetosLista.appendChild(
            li
        );

    } else {

        meusProjetos.forEach(
            projeto => {

                const li =
                    document.createElement(
                        "li"
                    );


                li.innerHTML = `
                    <i class="fa-solid fa-code"></i>
                    ${escapeHTML(projeto.nome)}
                `;


                meusProjetosLista.appendChild(
                    li
                );

            }
        );

    }


    if (
        meusProjetos.length > 0
    ) {

        const projetoDestaque =
            meusProjetos[
                meusProjetos.length - 1
            ];


        projetoDestaqueNome.innerText =
            projetoDestaque.nome;


        projetoDestaqueDescricao.innerText =
            projetoDestaque.descricao ||
            "Sem descrição.";

    }


    atividadeLista.innerHTML =
        "";


    if (
        meusProjetos.length > 0
    ) {

        const ultimoProjeto =
            meusProjetos[
                meusProjetos.length - 1
            ];


        const li =
            document.createElement(
                "li"
            );


        li.innerHTML = `
            <i class="fa-solid fa-folder-plus"></i>
            Publicou ${escapeHTML(ultimoProjeto.nome)}
        `;


        atividadeLista.appendChild(
            li
        );

    } else {

        const li =
            document.createElement(
                "li"
            );


        li.innerText =
            "Ainda não há atividades registradas.";


        atividadeLista.appendChild(
            li
        );

    }


    if (
        usuario.curtidasPorUsuarios.includes(
            usuarioId
        )
    ) {

        heartBtn.classList.add(
            "heart-active"
        );

    }


    if (
        usuario.curtidasThumbPorUsuarios.includes(
            usuarioId
        )
    ) {

        thumbBtn.classList.add(
            "thumb-active"
        );

    }


    heartBtn.addEventListener(
        "click",
        () => {

            const indiceCurtida =
                usuario.curtidasPorUsuarios.indexOf(
                    usuarioId
                );


            if (
                indiceCurtida !== -1
            ) {

                usuario.curtidasPorUsuarios.splice(
                    indiceCurtida,
                    1
                );


                usuario.curtidas =
                    usuario.curtidasPorUsuarios.length;


                heartCount.innerText =
                    usuario.curtidas;


                curtidasCount.innerText =
                    usuario.curtidas;


                heartBtn.classList.remove(
                    "heart-active"
                );

            } else {

                usuario.curtidasPorUsuarios.push(
                    usuarioId
                );


                usuario.curtidas =
                    usuario.curtidasPorUsuarios.length;


                heartCount.innerText =
                    usuario.curtidas;


                curtidasCount.innerText =
                    usuario.curtidas;


                heartBtn.classList.add(
                    "heart-active"
                );

            }


            salvarUsuario();

        }
    );


    thumbBtn.addEventListener(
        "click",
        () => {

            const indiceGostei =
                usuario.curtidasThumbPorUsuarios.indexOf(
                    usuarioId
                );


            if (
                indiceGostei !== -1
            ) {

                usuario.curtidasThumbPorUsuarios.splice(
                    indiceGostei,
                    1
                );


                usuario.curtidasThumb =
                    usuario.curtidasThumbPorUsuarios.length;


                thumbCount.innerText =
                    usuario.curtidasThumb;


                thumbBtn.classList.remove(
                    "thumb-active"
                );

            } else {

                usuario.curtidasThumbPorUsuarios.push(
                    usuarioId
                );


                usuario.curtidasThumb =
                    usuario.curtidasThumbPorUsuarios.length;


                thumbCount.innerText =
                    usuario.curtidasThumb;


                thumbBtn.classList.add(
                    "thumb-active"
                );

            }


            salvarUsuario();

        }
    );


    btnProjetosPerfil.addEventListener(
        "click",
        () => {

            projectsPanel.classList.add(
                "active"
            );

        }
    );


    projectsPanel.addEventListener(
        "click",
        event => {

            if (
                event.target ===
                projectsPanel
            ) {

                projectsPanel.classList.remove(
                    "active"
                );

            }

        }
    );


    function salvarUsuario() {

        const indice =
            usuarios.findIndex(
                usuarioItem =>
                    String(usuarioItem.id) ===
                    String(usuarioId)
            );


        if (
            indice === -1
        ) {

            return;

        }


        usuarios[indice] =
            usuario;


        localStorage.setItem(
            "usuarios",
            JSON.stringify(usuarios)
        );

    }

});


/*
==================================================
SISTEMA DE RANKING - CONGELADO
==================================================

Todo o sistema permanece guardado para implementação
futura.

*/


/*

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
        area: "Backend Developer",
        pontosRanking: 10000,
        tipo: "fixo"
    },

    {
        id: "demo_2",
        nome: "Amanda Silva",
        area: "Frontend Developer",
        pontosRanking: 9250,
        tipo: "fixo"
    },

    {
        id: "demo_3",
        nome: "Gabriel Rocha",
        area: "Full Stack Developer",
        pontosRanking: 8900,
        tipo: "fixo"
    },

    {
        id: "demo_4",
        nome: "Mariana Lima",
        area: "UI/UX Designer",
        pontosRanking: 8500,
        tipo: "fixo"
    },

    {
        id: "demo_5",
        nome: "Rafael Souza",
        area: "DevOps",
        pontosRanking: 8200,
        tipo: "fixo"
    },

    {
        id: "demo_6",
        nome: "Bruno Lima",
        area: "Frontend",
        pontosRanking: 7900,
        tipo: "fixo"
    },

    {
        id: "demo_7",
        nome: "Felipe Martins",
        area: "Mobile Developer",
        pontosRanking: 7700,
        tipo: "fixo"
    },

    {
        id: "demo_8",
        nome: "Juliana Alves",
        area: "Data Analyst",
        pontosRanking: 7300,
        tipo: "fixo"
    },

    {
        id: "demo_9",
        nome: "Marcos Silva",
        area: "Machine Learning",
        pontosRanking: 7000,
        tipo: "fixo"
    },

    {
        id: "demo_10",
        nome: "Eduarda Lima",
        area: "Suporte TI",
        pontosRanking: 6800,
        tipo: "fixo"
    }

];


function contarProjetosRanking(usuario) {

    const projetos =
        JSON.parse(
            localStorage.getItem("projetos")
        ) || [];


    if (!Array.isArray(projetos)) {
        return 0;
    }


    return projetos.filter(
        projeto => {

            const criadorId =
                projeto.criadorId ??
                projeto.usuarioId ??
                projeto.idUsuario ??
                projeto.usuario;


            return (
                String(criadorId) ===
                String(usuario.id)
            );

        }
    ).length;

}


function contarComentariosRanking(usuario) {

    if (
        Array.isArray(
            usuario.comentarios
        )
    ) {

        return usuario.comentarios.length;

    }


    const comentarios =
        JSON.parse(
            localStorage.getItem("comentarios")
        ) || [];


    if (!Array.isArray(comentarios)) {
        return 0;
    }


    return comentarios.filter(
        comentario => {

            const autorId =
                comentario.usuarioId ??
                comentario.criadorId ??
                comentario.idUsuario ??
                comentario.autorId;


            return (
                String(autorId) ===
                String(usuario.id)
            );

        }
    ).length;

}


function calcularPontosRanking(usuario) {

    const projetos =
        contarProjetosRanking(usuario);


    const comentarios =
        contarComentariosRanking(usuario);


    const curtidas =
        Number(usuario.curtidas) || 0;


    const gostei =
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
        gostei *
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


function calcularRanking(usuarios) {

    const rankingReal =
        usuarios.map(
            usuario => {

                return {

                    ...usuario,

                    pontosRanking:
                        calcularPontosRanking(
                            usuario
                        ),

                    projetosRanking:
                        contarProjetosRanking(
                            usuario
                        ),

                    comentariosRanking:
                        contarComentariosRanking(
                            usuario
                        ),

                    tipo: "real"

                };

            }
        );


    const ranking = [
        ...usuariosFixos,
        ...rankingReal
    ];


    ranking.sort(
        (a, b) =>
            Number(b.pontosRanking) -
            Number(a.pontosRanking)
    );


    ranking.forEach(
        (usuario, index) => {

            usuario.posicaoRanking =
                index + 1;

        }
    );


    return ranking;

}

*/


/*
==================================================
SISTEMA DE CONQUISTAS - CONGELADO
==================================================

Mantido para uso futuro.

*/


/*

function atualizarConquistas(
    usuario,
    projetos
) {

    const conquistaPrimeiroProjeto =
        document.getElementById(
            "conquistaPrimeiroProjeto"
        );


    const statusPrimeiroProjeto =
        document.getElementById(
            "statusPrimeiroProjeto"
        );


    const conquistaNivel =
        document.getElementById(
            "conquistaNivel"
        );


    const statusNivel =
        document.getElementById(
            "statusNivel"
        );


    if (
        projetos.length > 0
    ) {

        if (
            conquistaPrimeiroProjeto
        ) {

            conquistaPrimeiroProjeto.classList.add(
                "unlocked"
            );

        }


        if (
            statusPrimeiroProjeto
        ) {

            statusPrimeiroProjeto.innerText =
                "Desbloqueada";

        }

    }


    if (
        Number(usuario.nivel) > 1
    ) {

        if (
            conquistaNivel
        ) {

            conquistaNivel.classList.add(
                "unlocked"
            );

        }


        if (
            statusNivel
        ) {

            statusNivel.innerText =
                "Desbloqueada";

        }

    }

}

*/


function closeProjects() {

    const projectsPanel =
        document.getElementById(
            "projectsPanel"
        );


    if (
        projectsPanel
    ) {

        projectsPanel.classList.remove(
            "active"
        );

    }

}


function openSideMenu() {

    const sideMenu =
        document.getElementById(
            "sideMenu"
        );


    const sideOverlay =
        document.getElementById(
            "sideOverlay"
        );


    if (
        sideMenu
    ) {

        sideMenu.classList.add(
            "active"
        );

    }


    if (
        sideOverlay
    ) {

        sideOverlay.classList.add(
            "active"
        );

    }

}


function closeSideMenu() {

    const sideMenu =
        document.getElementById(
            "sideMenu"
        );


    const sideOverlay =
        document.getElementById(
            "sideOverlay"
        );


    if (
        sideMenu
    ) {

        sideMenu.classList.remove(
            "active"
        );

    }


    if (
        sideOverlay
    ) {

        sideOverlay.classList.remove(
            "active"
        );

    }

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
        "usuarioSenha"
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


function escapeHTML(text) {

    return String(text)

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