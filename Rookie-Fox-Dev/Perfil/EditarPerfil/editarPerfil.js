document.addEventListener("DOMContentLoaded", () => {

    /* Usuário atual */

    const usuarioId =
        localStorage.getItem("usuarioId");


    /* Verificar usuário */

    if (!usuarioId) {

        window.location.href =
            "../../Login/index.html";

        return;
    }


    /* Carregar usuários */

    const usuarios =
        JSON.parse(
            localStorage.getItem("usuarios")
        ) || [];


    /* Encontrar usuário */

    const usuario =
        usuarios.find(
            usuarioItem =>
                usuarioItem.id === usuarioId
        );


    if (!usuario) {

        localStorage.removeItem(
            "usuarioId"
        );

        window.location.href =
            "../../Login/index.html";

        return;
    }


    /* Garantir perfil */

    if (!usuario.perfil) {

        usuario.perfil = {};

    }


    /* Carregar dados */

    const perfil =
        usuario.perfil;


    document.getElementById("sobre").value =
        perfil.sobre || "";


    document.getElementById("habilidades").value =
        perfil.habilidades || "";


    document.getElementById("interesses").value =
        perfil.interesses || "";


    document.getElementById("experiencias").value =
        perfil.experiencias || "";


    document.getElementById("objetivos").value =
        perfil.objetivos || "";


    /* Carregar foto */

    if (perfil.foto) {

        document.getElementById(
            "previewFoto"
        ).src = perfil.foto;

    }


    /* Escolher nova foto */

    const fotoPerfil =
        document.getElementById(
            "fotoPerfil"
        );


    fotoPerfil.addEventListener(
        "change",
        () => {

            const arquivo =
                fotoPerfil.files[0];


            if (!arquivo) {

                return;

            }


            document.getElementById(
                "nomeArquivo"
            ).innerText =
                arquivo.name;


            const leitor =
                new FileReader();


            leitor.onload =
                function (event) {

                    document.getElementById(
                        "previewFoto"
                    ).src =
                        event.target.result;

                };


            leitor.readAsDataURL(
                arquivo
            );

        }
    );


    /* Salvar alterações */

    const formulario =
        document.getElementById(
            "editarPerfilForm"
        );


    formulario.addEventListener(
        "submit",
        (event) => {

            event.preventDefault();


            /* Atualizar perfil */

            usuario.perfil.sobre =
                document.getElementById(
                    "sobre"
                ).value.trim();


            usuario.perfil.habilidades =
                document.getElementById(
                    "habilidades"
                ).value.trim();


            usuario.perfil.interesses =
                document.getElementById(
                    "interesses"
                ).value.trim();


            usuario.perfil.experiencias =
                document.getElementById(
                    "experiencias"
                ).value.trim();


            usuario.perfil.objetivos =
                document.getElementById(
                    "objetivos"
                ).value.trim();


            /* Foto */

            const arquivo =
                fotoPerfil.files[0];


            if (arquivo) {

                const leitor =
                    new FileReader();


                leitor.onload =
                    function (event) {

                        usuario.perfil.foto =
                            event.target.result;


                        salvarUsuario();

                    };


                leitor.readAsDataURL(
                    arquivo
                );

            } else {

                salvarUsuario();

            }

        }
    );


    /* Salvar usuário */

    function salvarUsuario() {

        const indiceUsuario =
            usuarios.findIndex(
                usuarioItem =>
                    usuarioItem.id === usuarioId
            );


        if (indiceUsuario === -1) {

            return;

        }


        usuarios[indiceUsuario] =
            usuario;


        localStorage.setItem(
            "usuarios",
            JSON.stringify(usuarios)
        );


        /* Atualizar dados do usuário atual */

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
            usuario.area
        );


        alert(
            "Perfil atualizado com sucesso!"
        );


        window.location.href =
            "../PerfilUser/perfil.html";

    }

});


/* Abrir menu lateral */

function openSideMenu() {

    document
        .getElementById("sideMenu")
        .classList.add("active");


    document
        .getElementById("sideOverlay")
        .classList.add("active");

}


/* Fechar menu lateral */

function closeSideMenu() {

    document
        .getElementById("sideMenu")
        .classList.remove("active");


    document
        .getElementById("sideOverlay")
        .classList.remove("active");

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