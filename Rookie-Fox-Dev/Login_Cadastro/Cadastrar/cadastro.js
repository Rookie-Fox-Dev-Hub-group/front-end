document.addEventListener("DOMContentLoaded", () => {

    /* Formulário */

    const form = document.getElementById("cadastroForm");

    form.addEventListener("submit", (event) => {

        event.preventDefault();

        /* Dados do usuário */

        const nome =
            document.getElementById("nome").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const senha =
            document.getElementById("senha").value;

        const area =
            document.getElementById("area").value;


        /* Validação */

        if (
            nome === "" ||
            email === "" ||
            senha === "" ||
            area === ""
        ) {

            const mensagem =
                document.getElementById("mensagemSucesso");

            mensagem.textContent =
                "Preencha todos os campos!";

            mensagem.style.background =
                "#e74c3c";

            mensagem.classList.add("show");

            setTimeout(() => {

                mensagem.classList.remove("show");

                mensagem.style.background =
                    "#4CAF50";

            }, 1500);

            return;
        }


        /* Usuários já cadastrados */

        const usuarios =
            JSON.parse(
                localStorage.getItem("usuarios")
            ) || [];


        /* Verificar email */

        const usuarioExistente =
            usuarios.find(
                usuario =>
                    usuario.email.toLowerCase() ===
                    email.toLowerCase()
            );


        if (usuarioExistente) {

            const mensagem =
                document.getElementById("mensagemSucesso");

            mensagem.textContent =
                "Este email já está cadastrado!";

            mensagem.style.background =
                "#e74c3c";

            mensagem.classList.add("show");

            setTimeout(() => {

                mensagem.classList.remove("show");

                mensagem.style.background =
                    "#4CAF50";

            }, 1500);

            return;
        }


        /* Criar ID único */

        const idUsuario =
            "user_" +
            Date.now() +
            "_" +
            Math.random()
                .toString(36)
                .substring(2, 8);


        /* Criar usuário */

        const novoUsuario = {

            id: idUsuario,

            nome: nome,

            email: email,

            senha: senha,

            area: area,

            xp: 0,

            nivel: 1,

            projetos: 0,

            amigos: 0,

            seguidores: 0

        };


        /* Adicionar usuário */

        usuarios.push(novoUsuario);


        /* Salvar usuários */

        localStorage.setItem(
            "usuarios",
            JSON.stringify(usuarios)
        );


        /* Usuário atual */

        localStorage.setItem(
            "usuarioId",
            novoUsuario.id
        );

        localStorage.setItem(
            "usuarioNome",
            novoUsuario.nome
        );

        localStorage.setItem(
            "usuarioEmail",
            novoUsuario.email
        );

        localStorage.setItem(
            "usuarioSenha",
            novoUsuario.senha
        );

        localStorage.setItem(
            "usuarioArea",
            novoUsuario.area
        );


        /* Mensagem de sucesso */

        const mensagem =
            document.getElementById(
                "mensagemSucesso"
            );

        mensagem.textContent =
            "Cadastro realizado com sucesso!";

        mensagem.style.background =
            "#4CAF50";

        mensagem.classList.add("show");


        /* Redirecionamento */

        setTimeout(() => {

            window.location.href =
                "../../Perfil/CriarPerfil/criarPerfil.html";

        }, 1500);

    });

});