let profissionais = [];
let profissionaisFiltrados = [];
let usuarioLogadoId = null;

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

    usuarioLogadoId = usuarioId;

    carregarProfissionais(usuarioId);
    configurarBusca();
    configurarMenu();
    configurarBotoes();
    configurarCadastroProfissional(usuarioId);

    // Fecha os menus de três pontos ao clicar fora deles.
    document.addEventListener("click", evento => {
        if (!evento.target.closest(".profile-options")) {
            fecharMenusOpcoes();
        }
    });

    // Fecha os menus de três pontos ao pressionar Escape.
    document.addEventListener("keydown", evento => {
        if (evento.key === "Escape") {
            fecharMenusOpcoes();
        }
    });
});

// ==================================================
// CARREGAR PROFISSIONAIS
// ==================================================

function carregarProfissionais(usuarioId) {
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    profissionais = usuarios.map(usuario => {
        const perfil = obterPerfil(usuario);

        return {
            id: usuario.id,
            nome: usuario.nome || "Usuário",

            area:
                perfil.area ||
                perfil.areaAtuacao ||
                usuario.area ||
                usuario.usuarioArea ||
                "",

            sobre:
                perfil.sobre ||
                usuario.sobre ||
                "",

            habilidades: normalizarLista(
                perfil.habilidades ||
                usuario.habilidades ||
                []
            ),

            foto:
                perfil.foto ||
                perfil.fotoPerfil ||
                usuario.foto ||
                usuario.fotoPerfil ||
                "",

            profissionalCadastrado:
                perfil.profissionalCadastrado === true
        };
    }).filter(profissional =>
        String(profissional.id) !== String(usuarioId) ||
        profissional.profissionalCadastrado
    );

    aplicarFiltros();
}

// ==================================================
// OBTER DADOS DO PERFIL
// ==================================================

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
        const dadosGerais = JSON.parse(
            localStorage.getItem("perfilData")
        );

        if (dadosGerais && typeof dadosGerais === "object") {
            if (Array.isArray(dadosGerais)) {
                const perfil = dadosGerais.find(item =>
                    String(
                        item.usuarioId ||
                        item.idUsuario ||
                        item.id
                    ) === String(usuario.id)
                );

                if (perfil) {
                    return perfil;
                }
            } else if (dadosGerais[usuario.id]) {
                return dadosGerais[usuario.id];
            }
        }
    } catch (erro) {
        // Dados gerais de perfil indisponíveis.
    }

    try {
        const perfis = JSON.parse(
            localStorage.getItem("perfis")
        ) || [];

        if (Array.isArray(perfis)) {
            const perfil = perfis.find(item =>
                String(
                    item.usuarioId ||
                    item.idUsuario ||
                    item.id
                ) === String(usuario.id)
            );

            if (perfil) {
                return perfil;
            }
        }
    } catch (erro) {
        // Lista de perfis indisponível.
    }

    return {};
}

// ==================================================
// NORMALIZAR HABILIDADES
// ==================================================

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

// ==================================================
// CONFIGURAR PESQUISA
// ==================================================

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

// ==================================================
// APLICAR FILTROS
// ==================================================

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

        const nomeCorresponde =
            nomeProfissional.includes(nome);

        const areaCorresponde =
            !area || areaProfissional.includes(area);

        const habilidadeCorresponde =
            !habilidade ||
            profissional.habilidades.some(item =>
                item.toLowerCase().includes(habilidade)
            );

        return (
            nomeCorresponde &&
            areaCorresponde &&
            habilidadeCorresponde
        );
    });

    profissionaisFiltrados.sort((a, b) => {
        if (ordenacao === "area") {
            return String(a.area).localeCompare(
                String(b.area),
                "pt-BR"
            );
        }

        return a.nome.localeCompare(b.nome, "pt-BR");
    });

    mostrarProfissionais();
}

// ==================================================
// MOSTRAR PROFISSIONAIS
// ==================================================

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

        // Cabeçalho do card.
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

        // Menu de três pontos: aparece apenas no próprio perfil.
        if (
            String(profissional.id) === String(usuarioLogadoId)
        ) {
            const opcoes = document.createElement("div");
            opcoes.className = "profile-options";

            const botaoOpcoes = document.createElement("button");
            botaoOpcoes.type = "button";
            botaoOpcoes.className = "profile-options-btn";
            botaoOpcoes.innerHTML =
                '<i class="fa-solid fa-ellipsis-vertical"></i>';
            botaoOpcoes.setAttribute(
                "aria-label",
                "Opções do perfil"
            );
            botaoOpcoes.setAttribute(
                "aria-expanded",
                "false"
            );

            const menuOpcoes = document.createElement("div");
            menuOpcoes.className = "profile-options-menu";
            menuOpcoes.hidden = true;

            const botaoExcluir = document.createElement("button");
            botaoExcluir.type = "button";
            botaoExcluir.className = "profile-delete-option";
            botaoExcluir.innerHTML =
                '<i class="fa-solid fa-trash"></i> Excluir perfil';

            botaoOpcoes.addEventListener("click", evento => {
                evento.stopPropagation();

                const estavaAberto = !menuOpcoes.hidden;

                fecharMenusOpcoes();

                if (!estavaAberto) {
                    menuOpcoes.hidden = false;
                    botaoOpcoes.setAttribute(
                        "aria-expanded",
                        "true"
                    );
                }
            });

            menuOpcoes.addEventListener("click", evento => {
                evento.stopPropagation();
            });

            botaoExcluir.addEventListener("click", () => {
                fecharMenusOpcoes();
                excluirPerfilProfissional(profissional.id);
            });

            menuOpcoes.appendChild(botaoExcluir);
            opcoes.append(botaoOpcoes, menuOpcoes);
            cabecalho.appendChild(opcoes);
        }

        // Descrição.
        const descricao = document.createElement("p");
        descricao.className = "professional-description";
        descricao.textContent = profissional.sobre ||
            "Este profissional ainda não adicionou uma descrição.";

        // Habilidades.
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

        // Rodapé.
        const rodape = document.createElement("div");
        rodape.className = "professional-card-footer";

        const identificacao = document.createElement("span");

        identificacao.textContent =
            String(profissional.id) === String(usuarioLogadoId)
                ? "Seu perfil profissional"
                : "Membro da comunidade";

        const botaoVer = document.createElement("button");
        botaoVer.type = "button";
        botaoVer.className = "view-profile-btn";
        botaoVer.innerHTML =
            '<i class="fa-solid fa-user"></i> Ver perfil';

        botaoVer.addEventListener("click", () => {
            window.location.href =
                `../Perfil/PerfilUser/perfil.html?usuarioId=${encodeURIComponent(profissional.id)}`;
        });

        rodape.append(identificacao, botaoVer);

        card.append(cabecalho, descricao, habilidades, rodape);
        lista.appendChild(card);
    });
}


// FECHAR MENUS DE OPÇÕES
function fecharMenusOpcoes() {
    document.querySelectorAll(".profile-options-menu").forEach(menu => {
        menu.hidden = true;
    });

    document.querySelectorAll(".profile-options-btn").forEach(botao => {
        botao.setAttribute("aria-expanded", "false");
    });
}


// EXCLUIR PERFIL PROFISSIONAL
function excluirPerfilProfissional(usuarioId) {
    if (String(usuarioId) !== String(usuarioLogadoId)) {
        alert("Você só pode excluir o seu próprio perfil profissional.");
        return;
    }

    const confirmar = confirm(
        "Tem certeza de que deseja excluir seu perfil profissional? " +
        "Essa ação removerá seu perfil da lista de profissionais."
    );

    if (!confirmar) {
        return;
    }

    try {
        const usuarios = JSON.parse(
            localStorage.getItem("usuarios")
        ) || [];

        const usuario = usuarios.find(item =>
            String(item.id) === String(usuarioId)
        );

        if (!usuario) {
            alert("Não foi possível localizar seu usuário.");
            return;
        }

        const perfilAtual = obterPerfil(usuario);

        const perfilAtualizado = {
            ...perfilAtual,
            usuarioId: usuario.id,
            profissionalCadastrado: false
        };

        // Mantém os dados do perfil, desativando apenas o cadastro
        // como profissional na listagem.
        localStorage.setItem(
            `perfil_${usuarioId}`,
            JSON.stringify(perfilAtualizado)
        );

        carregarProfissionais(usuarioLogadoId);
        atualizarBotaoCadastro();
    } catch (erro) {
        alert(
            "Não foi possível excluir o perfil profissional. " +
            "Tente novamente."
        );
    }
}


// ATUALIZAR BOTÃO DE CADASTRO
function atualizarBotaoCadastro() {
    const botao = document.getElementById("btnCadastrarProfissional");

    if (!botao) {
        return;
    }

    const usuarios = JSON.parse(
        localStorage.getItem("usuarios")
    ) || [];

    const usuario = usuarios.find(item =>
        String(item.id) === String(usuarioLogadoId)
    );

    if (!usuario) {
        return;
    }

    const perfil = obterPerfil(usuario);

    const cadastrado = perfil.profissionalCadastrado === true;

    botao.innerHTML = cadastrado
        ? '<i class="fa-solid fa-user-pen"></i> Editar perfil profissional'
        : '<i class="fa-solid fa-user-plus"></i> Cadastrar profissional';
}


// CONFIGURAR BOTÕES DE LIMPEZA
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


// MENU LATERAL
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


// CADASTRO E EDIÇÃO DO PERFIL PROFISSIONAL
function configurarCadastroProfissional(usuarioId) {
    const modal = document.getElementById("modalCadastroProfissional");
    const botaoAbrir = document.getElementById("btnCadastrarProfissional");
    const botaoFechar = document.getElementById("fecharModalCadastro");
    const botaoCancelar = document.getElementById("cancelarCadastro");
    const formulario = document.getElementById("formCadastroProfissional");
    const mensagem = document.getElementById("mensagemCadastroProfissional");

    const campoArea = document.getElementById("cadastroArea");
    const campoSobre = document.getElementById("cadastroSobre");
    const campoHabilidades = document.getElementById("cadastroHabilidades");
    const campoFoto = document.getElementById("cadastroFoto");

    const botaoSalvar = formulario.querySelector(
        'button[type="submit"]'
    );

    function obterUsuarioAtual() {
        const usuarios = JSON.parse(
            localStorage.getItem("usuarios")
        ) || [];

        return usuarios.find(usuario =>
            String(usuario.id) === String(usuarioId)
        );
    }

    function atualizarBotao() {
        const usuario = obterUsuarioAtual();

        if (!usuario) {
            return;
        }

        const perfil = obterPerfil(usuario);
        const cadastrado = perfil.profissionalCadastrado === true;

        botaoAbrir.innerHTML = cadastrado
            ? '<i class="fa-solid fa-user-pen"></i> Editar perfil profissional'
            : '<i class="fa-solid fa-user-plus"></i> Cadastrar profissional';

        botaoSalvar.innerHTML = cadastrado
            ? '<i class="fa-solid fa-floppy-disk"></i> Atualizar perfil'
            : '<i class="fa-solid fa-floppy-disk"></i> Salvar perfil';
    }

    function abrirModal() {
        const usuario = obterUsuarioAtual();

        if (!usuario) {
            mensagem.textContent =
                "Não foi possível localizar seu usuário.";

            mensagem.className = "mensagem-cadastro erro";
            modal.hidden = false;
            return;
        }

        const perfil = obterPerfil(usuario);

        campoArea.value =
            perfil.area ||
            perfil.areaAtuacao ||
            usuario.area ||
            usuario.usuarioArea ||
            "";

        campoSobre.value =
            perfil.sobre ||
            usuario.sobre ||
            "";

        campoHabilidades.value = normalizarLista(
            perfil.habilidades ||
            usuario.habilidades ||
            []
        ).join(", ");

        campoFoto.value =
            perfil.foto ||
            perfil.fotoPerfil ||
            usuario.foto ||
            usuario.fotoPerfil ||
            "";

        mensagem.textContent = "";
        mensagem.className = "mensagem-cadastro";

        atualizarBotao();

        modal.hidden = false;
        campoArea.focus();
    }

    function fecharModal() {
        modal.hidden = true;
        botaoAbrir.focus();
    }

    botaoAbrir.addEventListener("click", abrirModal);
    botaoFechar.addEventListener("click", fecharModal);
    botaoCancelar.addEventListener("click", fecharModal);

    modal.addEventListener("click", evento => {
        if (evento.target === modal) {
            fecharModal();
        }
    });

    document.addEventListener("keydown", evento => {
        if (evento.key === "Escape" && !modal.hidden) {
            fecharModal();
        }
    });

    formulario.addEventListener("submit", evento => {
        evento.preventDefault();

        const usuario = obterUsuarioAtual();

        if (!usuario) {
            mensagem.textContent =
                "Não foi possível localizar seu usuário. Entre novamente.";

            mensagem.className = "mensagem-cadastro erro";
            return;
        }

        const area = campoArea.value.trim();
        const sobre = campoSobre.value.trim();
        const habilidades = normalizarLista(campoHabilidades.value);
        const foto = campoFoto.value.trim();

        if (!area || !sobre || habilidades.length === 0) {
            mensagem.textContent =
                "Preencha a área, a descrição e pelo menos uma habilidade.";

            mensagem.className = "mensagem-cadastro erro";
            return;
        }

        try {
            const perfilAtual = obterPerfil(usuario);

            const novoPerfil = {
                ...perfilAtual,
                usuarioId: usuario.id,
                area,
                sobre,
                habilidades,
                profissionalCadastrado: true
            };

            if (foto) {
                novoPerfil.foto = foto;
            } else {
                const fotoExistente =
                    perfilAtual.foto ||
                    perfilAtual.fotoPerfil ||
                    usuario.foto ||
                    usuario.fotoPerfil;

                if (fotoExistente) {
                    novoPerfil.foto = fotoExistente;
                }
            }

            localStorage.setItem(
                `perfil_${usuarioId}`,
                JSON.stringify(novoPerfil)
            );

            carregarProfissionais(usuarioId);
            atualizarBotao();

            mensagem.textContent =
                "Perfil profissional salvo com sucesso!";

            mensagem.className = "mensagem-cadastro sucesso";

            // Fecha o modal após salvar com sucesso.
            fecharModal();
        } catch (erro) {
            mensagem.textContent =
                "Não foi possível salvar. Verifique o espaço disponível no navegador.";

            mensagem.className = "mensagem-cadastro erro";
        }
    });

    atualizarBotao();
}


// SAIR

function sair() {
    localStorage.removeItem("usuarioId");
    localStorage.removeItem("usuarioNome");
    localStorage.removeItem("usuarioEmail");
    localStorage.removeItem("usuarioArea");

    window.location.href = "../Login_Cadastro/Login/index.html";
}