
const produtos = {
  stylus_placa: {
    marca: "Ilumi/Stylus",
    tipo: "Placa 4x4",
    imagem: "../Imagens/Stylus2tomadas.png",
    preco: "R$ 4,00"
  },
  stylus_tomada: {
    marca: "Ilumi/Stylus",
    tipo: "Tomada",
    imagem: "../Imagens/stylusTomada.png",
    preco: "R$ 6,00"
  },
  stylus_interruptor: {
    marca: "Ilumi/Stylus",
    tipo: "Interruptor",
    imagem: "../Imagens/stylusInterruptor.png",
    preco: "R$ 6,00"
  },
  slim_placa: {
    marca: "Ilumi/Slim",
    tipo: "Placa 4x2",
    imagem: "../Imagens/SlimPlaca4x2.png",
    preco: "R$ 4,00"
  },
  slim_tomada: {
    marca: "Ilumi/Slim",
    tipo: "Módulo Tomada",
    imagem: "../Imagens/SlimModuloTomada.png",
    preco: "R$ 5,00"
  },
  slim_interruptor: {
    marca: "Ilumi/Slim",
    tipo: "Módulo Interruptor",
    imagem: "../Imagens/SlimModuloInterruptor.png",
    preco: "R$ 4,00"
  }
};

function mostrarDescricao(chave) {
  const produto = produtos[chave];

  if (!produto) return;

  document.getElementById('imgDescricao').src = produto.imagem;
  document.getElementById('imgDescricao').alt = produto.tipo;

  document.getElementById('infoDescricao').innerHTML = `
    <strong>Marca/Linha:</strong> ${produto.marca}<br>
    <strong>Produto:</strong> ${produto.tipo}<br>
    <strong>Preço:</strong> ${produto.preco}
  `;
}
