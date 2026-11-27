"use strict";

let itens = [
  { id: 1, nome: "Arroz", comprado: false },
  { id: 2, nome: "Leite", comprado: true },
  { id: 3, nome: "Café", comprado: false }
];
let proximoId = 4;

const formulario = document.querySelector("#form-item");
const campoNome = document.querySelector("#nome-item");
const listaItens = document.querySelector("#lista-itens");
const mensagem = document.querySelector("#mensagem");
const totalItens = document.querySelector("#total-itens");
const itensComprados = document.querySelector("#itens-comprados");

/** Atualiza os contadores da interface. */
function atualizarResumo() {
  totalItens.textContent = String(itens.length);
  itensComprados.textContent = String(itens.filter(item => item.comprado).length);
}

/** Atualiza o identificador disponível após o carregamento dos dados. */
function atualizarProximoId() {
  proximoId = 1;
  for (const item of itens) {
    if (item.id >= proximoId) {
      proximoId = item.id + 1;
    }
  }
}

/**
 * Cria o elemento HTML de um produto.
 * @param {Object} item - Produto da lista.
 * @returns {HTMLLIElement} Elemento criado.
 */
function criarElementoItem(item) {
  const li = document.createElement("li");
  li.className = "item";

  li.dataset.id = item.id;
  
  li.innerHTML = `
    <span class="item__nome"></span>
    <button type="button" class="item__acao"></button>
  `;

  // TODO: Preencher as informações visuais do produto.

  const nome = li.querySelector(".item__nome");
  const botao = li.querySelector(".item__acao");

  nome.textContent = item.nome;
  botao.textContent = item.comprado ? "Desmarcar" : "Comprar";

  if (item.comprado) {

    li.classList.add("item--comprado");
  }

  return li;
}

/** Apresenta a coleção de produtos na lista da página. */
function renderizarItens() {
  listaItens.replaceChildren();

  // TODO: Renderizar os produtos na lista.

  itens.forEach(item => {
    const elemento = criarElementoItem(item);
    listaItens.appendChild(elemento);

  });

  atualizarResumo();
}

/**
 * Adiciona um produto à coleção.
 * @param {string} nome - Nome informado pelo usuário.
 * @returns {boolean} Indica se o cadastro foi realizado.
 */
function adicionarItem(nome) {

  // TODO: Implementar o cadastro de produtos.

  if (nome.trim() === "") {

    mensagem.textContent = "Digite o nome do produto";
    return false;
  }

  const novoItem = {
    id: proximoId,
    nome: nome,
    comprado: false
  };

  itens.push(novoItem);
  proximoId++;

  mensagem.textContent = "Produto Cadastrado";

  salvarItens();
  renderizarItens();

  return true;

}

/**
 * Alterna o estado de compra de um produto.
 * @param {number} id - Identificador do produto.
 */
function alternarComprado(id) {

  // TODO: Implementar a alteração do estado de compra.

  const item = itens.find(item => item.id === id);

  if (!item) {
    return;
  }

  item.comprado = !item.comprado;

  salvarItens();
  renderizarItens();

}

/** Salva a coleção atual de produtos no armazenamento local. */
function salvarItens() {

  // TODO: Implementar o armazenamento dos produtos.

  localStorage.setItem("itens", JSON.stringify(itens));

}

/** Recupera os produtos armazenados, quando existirem. */
function carregarItens() {

  // TODO: Implementar a recuperação dos produtos armazenados.

  const dadosSalvos = localStorage.getItem("itens");

  if (dadosSalvos !== null) {
    itens = JSON.parse(dadosSalvos);
  }

}

window.addEventListener("load", () => {
  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    /// TODO: Tratar o envio do formulário.

    const nome = campoNome.value

    if (adicionarItem(nome)) {
      campoNome.value = "";
    }

  });

  listaItens.addEventListener("click", (evento) => {

    // TODO: Tratar os cliques nos botões da lista.

    const botao = evento.target.closest(".item__acao");

    if (!botao) {
      return;
    }

    const li = botao.closest(".item");
    const id = Number(li.dataset.id);

    alternarComprado(id);

  });

  carregarItens();
  atualizarProximoId();
  renderizarItens();

});