
const formularioPersonagem = document.getElementById("formulario-personagem");
const campoBuscaPersonagem = document.getElementById("campo-busca-personagem");
const mensagemStatus = document.getElementById("mensagem-status");
const campoNomePersonagem = document.getElementById("campo-nome-personagem");
const campoKi = document.getElementById("campo-ki");
const campoGen = document.getElementById("campo-genero");
const campoAf = document.getElementById("campo-afiliação");
const campoMaxKi = document.getElementById("campo-max-ki");
const campoRaca = document.getElementById("campo-raca");
const campoPlaneta = document.getElementById("campo-planeta");
const botaoBuscarPersonagem = document.getElementById("botao-buscar-personagem");
const botaoConcluirCadastro = document.getElementById("botao-concluir-cadastro");
const imagem = document.getElementById("imgP")

let personagemConsultado = false;

async function buscarPersonagem() {
    mensagemStatus.textContent = "";
    mensagemStatus.className = "mensagem";

    const nomePersonagem = campoBuscaPersonagem.value.trim();

    personagemConsultado = false;
    limparCamposPersonagem();

    if (nomePersonagem === "") {
        exibirMensagem("Digite o nome de um personagem.", "erro");
        return;
    }

    const url = `https://dragonball-api.com/api/characters?name=${encodeURIComponent(nomePersonagem)}`;

    try {
        exibirMensagem("Consultando personagem...", "carregando");

        const resposta = await fetch(url);

        if (!resposta.ok) {
            throw new Error(`A API respondeu com status ${resposta.status}.`);
        }

        const dados = await resposta.json();

        if (!dados || dados.length === 0) {
            exibirMensagem("Personagem não encontrado.", "erro");
            limparCamposPersonagem();
            return;
        }

        const personagem = dados[0];

        campoNomePersonagem.value = personagem.name
        campoKi.value = personagem.ki
        campoMaxKi.value = personagem.maxKi
        campoRaca.value = personagem.race
        campoGen.value = personagem.gender
        campoAf.value = personagem.affiliation


        imagem.src = personagem.image
        imagem.style.display = 'inline-block'

        personagemConsultado = true;

        mensagemStatus.textContent = "";

    } catch (erro) {
        console.error("Falha de conexão com a API:", erro);

        exibirMensagem(
            "Falha de conexão ao buscar o personagem. Verifique sua rede.",
            "erro"
        );

        limparCamposPersonagem();
        personagemConsultado = false;
    }
}

botaoBuscarPersonagem.addEventListener("click", (evento) => {
    evento.preventDefault();
    buscarPersonagem();
});

campoBuscaPersonagem.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter") {
        evento.preventDefault();
        buscarPersonagem();
    }
});

botaoConcluirCadastro.addEventListener("click", () => {
    if (!formularioPersonagem.reportValidity()) {
        return;
    }

    if (!personagemConsultado) {
        exibirMensagem(
            "Busque um personagem válido antes de concluir o cadastro.",
            "erro"
        );

        campoBuscaPersonagem.focus();
        return;
    }

    exibirMensagem("Cadastro concluído com sucesso!", "sucesso");
});

function limparCamposPersonagem() {
    campoNomePersonagem.value = "";
    campoKi.value = "";
    campoMaxKi.value = "";
    campoRaca.value = "";
}

function exibirMensagem(texto, tipo) {
    mensagemStatus.textContent = texto;
    mensagemStatus.className = `mensagem ${tipo}`;
}
