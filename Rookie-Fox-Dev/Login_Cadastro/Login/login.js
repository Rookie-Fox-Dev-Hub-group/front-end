document.addEventListener("DOMContentLoaded", () => {

    /* Formulário */

    const form = document.getElementById("loginForm");

    form.addEventListener("submit", (event) => {

        event.preventDefault();


        /* Dados do usuário */

        const nome =
            document.getElementById("nome").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const senha =
            document.getElementById("senha").value;


        /* Validação */

        if (
            nome === "" ||
            email === "" ||
            senha === ""
        ) {

            alert("Preencha todos os campos!");

            return;
        }


        /* Usuários cadastrados */

        const usuarios =
            JSON.parse(
                localStorage.getItem("usuarios")
            ) || [];


        /* Procurar usuário */

        const usuario =
            usuarios.find(
                usuario =>
                    usuario.nome.toLowerCase() ===
                        nome.toLowerCase() &&
                    usuario.email.toLowerCase() ===
                        email.toLowerCase() &&
                    usuario.senha === senha
            );


        /* Verificar login */

        if (!usuario) {

            alert(
                "Nome, email ou senha incorretos!"
            );

            return;
        }


        /* Salvar usuário atual */

        localStorage.setItem(
            "usuarioId",
            usuario.id
        );

        localStorage.setItem(
            "usuarioNome",
            usuario.nome
        );

        localStorage.setItem(
            "usuarioEmail",
            usuario.email
        );

        localStorage.setItem(
            "usuarioSenha",
            usuario.senha
        );

        localStorage.setItem(
            "usuarioArea",
            usuario.area
        );

        localStorage.setItem(
            "usuarioLogado",
            "true"
        );


        /* Redirecionamento */

        window.location.href =
            "../../Usuario/user.html";

    });

});