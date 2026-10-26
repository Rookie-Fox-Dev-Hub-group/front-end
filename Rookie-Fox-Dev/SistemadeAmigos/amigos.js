document.addEventListener("DOMContentLoaded", () => {

    const searchInput =
        document.getElementById(
            "searchInput"
        );

    const friendsGrid =
        document.getElementById(
            "friendsGrid"
        );

    const totalAmigos =
        document.getElementById(
            "totalAmigos"
        );

    const totalSolicitacoes =
        document.getElementById(
            "totalSolicitacoes"
        );

    const totalSeguindo =
        document.getElementById(
            "totalSeguindo"
        );

    const emptyState =
        document.getElementById(
            "emptyState"
        );


    /* Usuário atual */

    const usuarioId =
        localStorage.getItem(
            "usuarioId"
        );


    /* Verificar usuário */

    if (!usuarioId) {

        window.location.href =
            "../Login/index.html";

        return;
    }


    /* Carregar usuários */

    let usuarios =
        JSON.parse(
            localStorage.getItem(
                "usuarios"
            )
        ) || [];


    /* Procurar usuário atual */

    let usuario =
        usuarios.find(
            usuarioItem =>
                usuarioItem.id ===
                usuarioId
        );


    if (!usuario) {

        localStorage.removeItem(
            "usuarioId"
        );

        window.location.href =
            "../Login/index.html";

        return;
    }


    /* Preparar estrutura social */

    function prepararUsuario(
        usuarioItem
    ) {

        if (
            !Array.isArray(
                usuarioItem.amigos
            )
        ) {

            usuarioItem.amigos = [];

        }


        if (
            !Array.isArray(
                usuarioItem.solicitacoesEnviadas
            )
        ) {

            usuarioItem.solicitacoesEnviadas = [];

        }


        if (
            !Array.isArray(
                usuarioItem.solicitacoesRecebidas
            )
        ) {

            usuarioItem.solicitacoesRecebidas = [];

        }


        if (
            !Array.isArray(
                usuarioItem.seguindo
            )
        ) {

            usuarioItem.seguindo = [];

        }


        if (
            !Array.isArray(
                usuarioItem.seguidores
            )
        ) {

            usuarioItem.seguidores = [];

        }

    }


    usuarios.forEach(
        usuarioItem => {

            prepararUsuario(
                usuarioItem
            );

        }
    );


    prepararUsuario(
        usuario
    );


    /* Salvar usuários */

    function salvarUsuarios() {

        localStorage.setItem(
            "usuarios",
            JSON.stringify(
                usuarios
            )
        );

    }


    /* Encontrar usuário */

    function encontrarUsuario(
        id
    ) {

        return usuarios.find(
            usuarioItem =>
                usuarioItem.id === id
        );

    }


    /* Atualizar estatísticas */

    function atualizarEstatisticas() {

        totalAmigos.innerText =
            usuario.amigos.length;


        totalSolicitacoes.innerText =
            usuario.solicitacoesRecebidas.length;


        totalSeguindo.innerText =
            usuario.seguindo.length;

    }


    /* Verificar status */

    function obterStatus(
        outroUsuario
    ) {

        if (
            usuario.amigos.includes(
                outroUsuario.id
            )
        ) {

            return "amigo";

        }


        if (
            usuario.solicitacoesRecebidas.includes(
                outroUsuario.id
            )
        ) {

            return "recebida";

        }


        if (
            usuario.solicitacoesEnviadas.includes(
                outroUsuario.id
            )
        ) {

            return "enviada";

        }


        return "adicionar";

    }


    /* Criar card */

    function criarCard(
        outroUsuario
    ) {

        const card =
            document.createElement(
                "div"
            );


        card.className =
            "friend-card";


        card.dataset.nome =
            outroUsuario.nome
                .toLowerCase();


        /* Foto */

        let foto =
            "../img/userperfil-removebg-preview-removebg-preview.png";


        if (
            outroUsuario.perfil &&
            outroUsuario.perfil.foto
        ) {

            foto =
                outroUsuario.perfil.foto;

        }


        /* Área */

        const area =
            outroUsuario.area ||
            "Usuário Rookie";


        /* Status */

        const status =
            obterStatus(
                outroUsuario
            );


        let botaoHTML = "";


        if (
            status === "adicionar"
        ) {

            botaoHTML = `

                <button
                    class="add-friend-btn"
                    data-user-id="${outroUsuario.id}">

                    <i class="fa-solid fa-user-plus"></i>

                    Adicionar

                </button>

            `;

        }


        if (
            status === "enviada"
        ) {

            botaoHTML = `

                <button
                    class="add-friend-btn added"
                    data-user-id="${outroUsuario.id}">

                    <i class="fa-solid fa-clock"></i>

                    Solicitado

                </button>

            `;

        }


        if (
            status === "recebida"
        ) {

            botaoHTML = `

                <button
                    class="add-friend-btn accept"
                    data-user-id="${outroUsuario.id}">

                    <i class="fa-solid fa-user-check"></i>

                    Aceitar

                </button>

            `;

        }


        if (
            status === "amigo"
        ) {

            botaoHTML = `

                <button
                    class="add-friend-btn added"
                    disabled>

                    <i class="fa-solid fa-user-check"></i>

                    Amigo

                </button>

            `;

        }


        card.innerHTML = `

            <img
                src="${foto}"
                alt="Avatar">

            <h3>
                ${outroUsuario.nome || "Usuário"}
            </h3>

            <p>
                ${area}
            </p>

            ${botaoHTML}

        `;


        friendsGrid.appendChild(
            card
        );


        /* Botão */

        const botao =
            card.querySelector(
                ".add-friend-btn"
            );


        if (!botao) {

            return;

        }


        botao.addEventListener(
            "click",
            () => {

                const id =
                    botao.dataset.userId;


                const usuarioDestino =
                    encontrarUsuario(
                        id
                    );


                if (
                    !usuarioDestino
                ) {

                    return;

                }


                if (
                    botao.classList.contains(
                        "accept"
                    )
                ) {

                    aceitarSolicitacao(
                        usuarioDestino
                    );

                    return;

                }


                if (
                    botao.disabled
                ) {

                    return;

                }


                enviarSolicitacao(
                    usuarioDestino
                );

            }
        );

    }


    /* Carregar usuários */

    function carregarUsuarios() {

        friendsGrid.innerHTML =
            "";


        const outrosUsuarios =
            usuarios.filter(
                usuarioItem =>
                    usuarioItem.id !==
                    usuarioId
            );


        if (
            outrosUsuarios.length === 0
        ) {

            emptyState.style.display =
                "block";

            atualizarEstatisticas();

            return;

        }


        emptyState.style.display =
            "none";


        outrosUsuarios.forEach(
            outroUsuario => {

                criarCard(
                    outroUsuario
                );

            }
        );


        atualizarEstatisticas();

        filtrarUsuarios();

    }


    /* Enviar solicitação */

    function enviarSolicitacao(
        usuarioDestino
    ) {

        if (
            usuarioDestino.id ===
            usuario.id
        ) {

            return;

        }


        if (
            usuario.amigos.includes(
                usuarioDestino.id
            )
        ) {

            return;

        }


        if (
            usuario.solicitacoesEnviadas.includes(
                usuarioDestino.id
            )
        ) {

            return;

        }


        if (
            usuario.solicitacoesRecebidas.includes(
                usuarioDestino.id
            )
        ) {

            return;

        }


        usuario.solicitacoesEnviadas.push(
            usuarioDestino.id
        );


        usuarioDestino.solicitacoesRecebidas.push(
            usuario.id
        );


        salvarUsuarios();


        carregarUsuarios();

    }


    /* Aceitar solicitação */

    function aceitarSolicitacao(
        usuarioDestino
    ) {

        if (
            !usuario.solicitacoesRecebidas.includes(
                usuarioDestino.id
            )
        ) {

            return;

        }


        /* Remover solicitação */

        usuario.solicitacoesRecebidas =
            usuario.solicitacoesRecebidas.filter(
                id =>
                    id !==
                    usuarioDestino.id
            );


        usuarioDestino.solicitacoesEnviadas =
            usuarioDestino.solicitacoesEnviadas.filter(
                id =>
                    id !==
                    usuario.id
            );


        /* Adicionar amizade */

        if (
            !usuario.amigos.includes(
                usuarioDestino.id
            )
        ) {

            usuario.amigos.push(
                usuarioDestino.id
            );

        }


        if (
            !usuarioDestino.amigos.includes(
                usuario.id
            )
        ) {

            usuarioDestino.amigos.push(
                usuario.id
            );

        }


        /* Seguir automaticamente */

        if (
            !usuario.seguindo.includes(
                usuarioDestino.id
            )
        ) {

            usuario.seguindo.push(
                usuarioDestino.id
            );

        }


        if (
            !usuarioDestino.seguindo.includes(
                usuario.id
            )
        ) {

            usuarioDestino.seguindo.push(
                usuario.id
            );

        }


        /* Seguidores */

        if (
            !usuario.seguidores.includes(
                usuarioDestino.id
            )
        ) {

            usuario.seguidores.push(
                usuarioDestino.id
            );

        }


        if (
            !usuarioDestino.seguidores.includes(
                usuario.id
            )
        ) {

            usuarioDestino.seguidores.push(
                usuario.id
            );

        }


        salvarUsuarios();


        carregarUsuarios();

    }


    /* Pesquisa */

    function filtrarUsuarios() {

        const valorPesquisa =
            searchInput.value
                .toLowerCase()
                .trim();


        const cards =
            [
                ...document.querySelectorAll(
                    ".friend-card"
                )
            ];


        let encontrados =
            0;


        cards.forEach(
            card => {

                const nome =
                    card.dataset.nome;


                if (
                    nome.includes(
                        valorPesquisa
                    )
                ) {

                    card.style.display =
                        "block";

                    encontrados++;

                } else {

                    card.style.display =
                        "none";

                }

            }
        );


        emptyState.style.display =
            encontrados > 0
                ? "none"
                : "block";

    }


    searchInput.addEventListener(
        "input",
        filtrarUsuarios
    );


    /* Menu lateral */

    window.openSideMenu =
        function () {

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

        };


    window.closeSideMenu =
        function () {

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

        };


    /* Sair */

    window.sair =
        function () {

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
                "../Login/index.html";

        };


    /* Salvar estrutura */

    salvarUsuarios();


    /* Carregar */

    carregarUsuarios();

});