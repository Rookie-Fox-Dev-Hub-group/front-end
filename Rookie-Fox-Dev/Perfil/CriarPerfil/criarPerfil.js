document.addEventListener("DOMContentLoaded", () => {

const form =
    document.getElementById("criarPerfilForm");

const fotoInput =
    document.getElementById("fotoPerfil");

const previewFoto =
    document.getElementById("previewFoto");

const nomeArquivo =
    document.getElementById("nomeArquivo");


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
        usuario =>
            usuario.id === usuarioId
    );


if (!usuario) {

    localStorage.removeItem("usuarioId");

    window.location.href =
        "../../Login/index.html";

    return;
}


fotoInput.addEventListener("change", () => {

    const arquivo =
        fotoInput.files[0];


    if (!arquivo) {

        nomeArquivo.textContent =
            "Nenhum arquivo escolhido";

        return;
    }


    nomeArquivo.textContent =
        arquivo.name;


    const leitor =
        new FileReader();


    leitor.onload = function (evento) {

        previewFoto.src =
            evento.target.result;

    };


    leitor.readAsDataURL(arquivo);

});


form.addEventListener("submit", (event) => {

    event.preventDefault();


    const sobre =
        document.getElementById(
            "sobre"
        ).value.trim();


    const habilidades =
        document.getElementById(
            "habilidades"
        ).value.trim();


    const interesses =
        document.getElementById(
            "interesses"
        ).value.trim();


    const experiencias =
        document.getElementById(
            "experiencias"
        ).value.trim();


    const objetivos =
        document.getElementById(
            "objetivos"
        ).value.trim();


    if (!usuario.perfil) {

        usuario.perfil = {};

    }


    usuario.perfil.sobre =
        sobre;


    usuario.perfil.habilidades =
        habilidades;


    usuario.perfil.interesses =
        interesses;


    usuario.perfil.experiencias =
        experiencias;


    usuario.perfil.objetivos =
        objetivos;


    usuario.perfil.criado =
        true;


    const arquivo =
        fotoInput.files[0];


    if (arquivo) {

        const leitor =
            new FileReader();


        leitor.onload = function (evento) {

            usuario.perfil.foto =
                evento.target.result;


            salvarUsuario();

        };


        leitor.readAsDataURL(arquivo);

    } else {

        salvarUsuario();

    }

});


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
        "usuarioArea",
        usuario.area
    );


    irParaPerfil();

}


function irParaPerfil() {

    window.location.href =
        "../PerfilUser/perfil.html";

}

});

function openSideMenu() {

document
    .getElementById("sideMenu")
    .classList.add("active");


document
    .getElementById("sideOverlay")
    .classList.add("active");

}

function closeSideMenu() {

document
    .getElementById("sideMenu")
    .classList.remove("active");


document
    .getElementById("sideOverlay")
    .classList.remove("active");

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
