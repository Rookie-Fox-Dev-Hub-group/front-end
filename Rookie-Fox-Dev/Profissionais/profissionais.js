
let profissionais = [];
let profissionaisFiltrados = [];

document.addEventListener("DOMContentLoaded", () => {
    const usuarioId = localStorage.getItem("usuarioId");

    if (!usuarioId) {
        window.location.href = "../Login_Cadastro/Login/index.html";
        return;
    }

    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    const usuarioAtual = usuarios.find(usuario =>
        String(usuario.id) === String(usuarioId)
    );

    if (!usuarioAtual) {
        window.location.href = "../Login_Cadastro/Login/index.html";
        return;
    }

    carregarProfissionais(usuarioId);
    configurarBusca();
    configurarMenu();
    configurarBotoes();
});

// Carregar profissionais
function carregarProfissionais(usuarioId) {
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    profissionais = usuarios
        .filter(usuario => String(usuario.id) !== String(usuarioId))
        .map(usuario => {
            const perfil = obterPerfil(usuario);

            return {
                id: usuario.id,
                nome: usuario.nome || "Usuário",
                area: perfil.area || perfil.areaAtuacao ||
                    usuario.area || usuario.usuarioArea || "",
                sobre: perfil.sobre || usuario.sobre || "",
                habilidades: normalizarLista(
                    perfil.habilidades || usuario.habilidades || []
                ),
                foto: perfil.foto || perfil.fotoPerfil ||
                    usuario.foto || usuario.fotoPerfil || ""
            };
        });

    aplicarFiltros();
}

// Buscar dados do perfil
function obterPerfil(usuario) {
    const chaves = [
        `perfil_${usuario.id}`,
        `perfilData_${usuario.id}`,
        `perfilUsuario_${usuario.id}`
    ];

    for (const chave of chaves) {
        try {
            const dados = JSON.parse(localStorage.getItem(chave));

            if (dados && typeof dados === "object") {
                return dados;
            }
        } catch (erro) {
            continue;
        }
    }

    try {
        const dadosGerais = JSON.parse(localStorage.getItem("perfilData"));

        if (dadosGerais && typeof dadosGerais === "object") {
            if (Array.isArray(dadosGerais)) {
                const perfil = dadosGerais.find(item =>
                    String(item.usuarioId || item.idUsuario || item.id) ===
                    String(usuario.id)
                );

                if (perfil) return perfil;
            } else if (dadosGerais[usuario.id]) {
                return dadosGerais[usuario.id];
            }
        }
    } catch (erro) {
        // Dados de perfil indisponíveis
    }

    const perfis = JSON.parse(localStorage.getItem("perfis")) || [];

    if (Array.isArray(perfis)) {
        const perfil = perfis.find(item =>
            String(item.usuarioId || item.idUsuario || item.id) ===
            String(usuario.id)
        );

        if (perfil) return perfil;
    }

    return {};
}

// Organizar habilidades
function normalizarLista(valor) {
    if (Array.isArray(valor)) {
        return valor.map(item => {
            if (typeof item === "string") {
                return item.trim();
            }

            return item?.nome || item?.habilidade || "";
        }).filter(Boolean);
    }

    if (typeof valor === "string") {
        return valor
            .split(/[,;\n]/)
            .map(item => item.trim())
            .filter(Boolean);
    }

    return [];
}

// Configurar pesquisa
function configurarBusca() {
    document.getElementById("buscaNome")
        .addEventListener("input", aplicarFiltros);

    document.getElementById("filtroArea")
        .addEventListener("change", aplicarFiltros);

    document.getElementById("filtroHabilidade")
        .addEventListener("input", aplicarFiltros);

    document.getElementById("ordenacao")
        .addEventListener("change", aplicarFiltros);
}

// Aplicar filtros
function aplicarFiltros() {
    const nome = document.getElementById("buscaNome")
        .value.trim().toLowerCase();

    const area = document.getElementById("filtroArea")
        .value.trim().toLowerCase();

    const habilidade = document.getElementById("filtroHabilidade")
        .value.trim().toLowerCase();

    const ordenacao = document.getElementById("ordenacao").value;

    profissionaisFiltrados = profissionais.filter(profissional => {
        const nomeProfissional = profissional.nome.toLowerCase();
        const areaProfissional = String(profissional.area).toLowerCase();

        const nomeCorresponde = nomeProfissional.includes(nome);
        const areaCorresponde = !area ||
            areaProfissional.includes(area);

        const habilidadeCorresponde = !habilidade ||
            profissional.habilidades.some(item =>
                item.toLowerCase().includes(habilidade)
            );

        return nomeCorresponde &&
            areaCorresponde &&
            habilidadeCorresponde;
    });

    profissionaisFiltrados.sort((a, b) => {
        if (ordenacao === "area") {
            return String(a.area).localeCompare(
                String(b.area), "pt-BR"
            );
        }

        return a.nome.localeCompare(b.nome, "pt-BR");
    });

    mostrarProfissionais();
}

// Mostrar resultados
function mostrarProfissionais() {
    const lista = document.getElementById("listaProfissionais");
    const contador = document.getElementById("contadorResultados");
    const estadoVazio = document.getElementById("estadoVazio");

    lista.innerHTML = "";

    contador.textContent =
        `${profissionaisFiltrados.length} profissional(is) encontrado(s)`;

    if (profissionaisFiltrados.length === 0) {
        lista.style.display = "none";
        estadoVazio.style.display = "block";
        return;
    }

    lista.style.display = "grid";
    estadoVazio.style.display = "none";

    profissionaisFiltrados.forEach(profissional => {
        const card = document.createElement("article");
        card.className = "professional-card";

        const cabecalho = document.createElement("div");
        cabecalho.className = "professional-card-header";

        const avatar = document.createElement("div");
        avatar.className = "professional-avatar";

        if (profissional.foto) {
            const imagem = document.createElement("img");

            imagem.src = profissional.foto;
            imagem.alt = `Foto de ${profissional.nome}`;

            imagem.onerror = () => {
                avatar.innerHTML = "";
                avatar.textContent =
                    profissional.nome.charAt(0).toUpperCase();
            };

            avatar.appendChild(imagem);
        } else {
            avatar.textContent =
                profissional.nome.charAt(0).toUpperCase();
        }

        const identidade = document.createElement("div");
        identidade.className = "professional-identity";

        const nome = document.createElement("h3");
        nome.textContent = profissional.nome;

        const area = document.createElement("p");
        area.textContent = profissional.area || "Área não informada";

        identidade.append(nome, area);
        cabecalho.append(avatar, identidade);

        const descricao = document.createElement("p");
        descricao.className = "professional-description";
        descricao.textContent = profissional.sobre ||
            "Este profissional ainda não adicionou uma descrição.";

        const habilidades = document.createElement("div");
        habilidades.className = "professional-skills";

        if (profissional.habilidades.length > 0) {
            profissional.habilidades.slice(0, 5).forEach(habilidade => {
                const tag = document.createElement("span");
                tag.className = "skill-tag";
                tag.textContent = habilidade;
                habilidades.appendChild(tag);
            });
        } else {
            const tag = document.createElement("span");
            tag.className = "skill-tag";
            tag.textContent = "Habilidades não informadas";
            habilidades.appendChild(tag);
        }

        const rodape = document.createElement("div");
        rodape.className = "professional-card-footer";

        const identificacao = document.createElement("span");
        identificacao.textContent = "Membro da comunidade";

        const botao = document.createElement("button");
        botao.type = "button";
        botao.className = "view-profile-btn";
        botao.innerHTML = '<i class="fa-solid fa-user"></i> Ver perfil';

        botao.addEventListener("click", () => {
            window.location.href =
                `../Perfil/PerfilUser/perfil.html?usuarioId=${encodeURIComponent(profissional.id)}`;
        });

        rodape.append(identificacao, botao);

        card.append(cabecalho, descricao, habilidades, rodape);
        lista.appendChild(card);
    });
}

// Limpar filtros
function configurarBotoes() {
    document.getElementById("limparFiltros")
        .addEventListener("click", limparFiltros);

    document.getElementById("limparBuscaVazia")
        .addEventListener("click", limparFiltros);
}

function limparFiltros() {
    document.getElementById("buscaNome").value = "";
    document.getElementById("filtroArea").value = "";
    document.getElementById("filtroHabilidade").value = "";
    document.getElementById("ordenacao").value = "nome";

    aplicarFiltros();
}

// Menu lateral
function configurarMenu() {
    const menu = document.getElementById("sideMenu");
    const overlay = document.getElementById("sideOverlay");

    window.openSideMenu = () => {
        menu.classList.add("active");
        overlay.classList.add("active");
    };

    window.closeSideMenu = () => {
        menu.classList.remove("active");
        overlay.classList.remove("active");
    };
}

// Sair
function sair() {
    localStorage.removeItem("usuarioId");
    localStorage.removeItem("usuarioNome");
    localStorage.removeItem("usuarioEmail");
    localStorage.removeItem("usuarioArea");

    window.location.href = "../Login_Cadastro/Login/index.html";
}
