const botoes = document.querySelectorAll(".adicionar");

const quantidade = document.querySelector("#quantidade");

const listaCarrinho = document.querySelector("#lista-carrinho");

const total = document.querySelector("#total");

const finalizar = document.querySelector("#finalizar-compra");

let carrinho = [];

// ADICIONAR PRODUTOS

botoes.forEach((botao) => {
  botao.addEventListener("click", () => {
    const perfume = botao.parentElement;

    const nome = perfume.querySelector("h3").innerText;

    const precoTexto = perfume.querySelector("h4").innerText;

    const preco = Number(
      precoTexto.replace("R$", "").replace(".", "").replace(",", ".").trim(),
    );

    const produto = {
      nome: nome,
      preco: preco,
    };

    carrinho.push(produto);

    atualizarCarrinho();

    alert(nome + " adicionado ao carrinho!");
  });
});

// ATUALIZAR CARRINHO

function atualizarCarrinho() {
  quantidade.innerText = carrinho.length;

  listaCarrinho.innerHTML = "";

  let valorTotal = 0;

  carrinho.forEach((produto, index) => {
    const item = document.createElement("div");

    item.classList.add("item-carrinho");

    const nomeProduto = document.createElement("p");

    nomeProduto.innerText =
      produto.nome +
      " - " +
      produto.preco.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      });

    const botaoRemover = document.createElement("button");

    botaoRemover.innerText = "Remover";

    botaoRemover.classList.add("remover");

    botaoRemover.addEventListener("click", () => {
      removerProduto(index);
    });

    item.appendChild(nomeProduto);

    item.appendChild(botaoRemover);

    listaCarrinho.appendChild(item);

    valorTotal += produto.preco;
  });

  // ATUALIZAR VALOR TOTAL

  total.innerText = valorTotal.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  // CARRINHO VAZIO

  if (carrinho.length === 0) {
    listaCarrinho.innerHTML = "<p>Nenhum produto adicionado.</p>";
  }
}

// REMOVER PRODUTO

function removerProduto(index) {
  carrinho.splice(index, 1);

  atualizarCarrinho();
}

// FINALIZAR COMPRA

finalizar.addEventListener("click", () => {
  if (carrinho.length === 0) {
    alert("Seu carrinho está vazio!");
  } else {
    alert("Compra realizada com sucesso!\nObrigado por escolher a Essence.");

    carrinho = [];

    atualizarCarrinho();
  }
});
