
const produtosInfo = {
  "Placa 4x4": { descricao: "Placa 4x4 Stylus", preco: 12.5 },
  "Tomada": { descricao: "Tomada Stylus", preco: 8.0 },
  "Interruptor": { descricao: "Interruptor Stylus", preco: 9.5 },
  "Placa 4x2": { descricao: "Placa 4x2 Slim", preco: 10.0 },
  "Módulo Tomada": { descricao: "Módulo Tomada Slim", preco: 6.5 },
  "Módulo Interruptor": { descricao: "Módulo Interruptor Slim", preco: 7.0 },
  "Sil Preto 2,5mm (100m)": { descricao: "Cabo Flexível Sil Preto 2,5mm (100m)", preco: 250.0 },
  "Cobrecom Azul 2,5mm (100m)": { descricao: "Cabo Flexível Cobrecom Azul 2,5mm (100m)", preco: 270.0 },
  "Sil verde 2,5mm (50m)": { descricao: "Cabo Flexível Sil Verde 2,5mm (50m)", preco: 130.0 },
  "2,5mm (200 peças)": { descricao: "Terminais Ilhós 2,5mm (200 peças)", preco: 20.0 },
  "4mm (100 peças)": { descricao: "Terminais Ilhós 4mm (100 peças)", preco: 15.0 },
  'Plastilit 1/2" 25m': { descricao: 'Conduíte Plastilit 1/2" 25m', preco: 50.0 },
  'Plastilit 3/4" 50m': { descricao: 'Conduíte Plastilit 3/4" 50m', preco: 80.0 }
};

function validarTelefone(event) {
  const input = event.target;
  const valor = input.value.trim();
  const somenteDigitos = valor.replace(/\D/g, '');

  if (input.id === 'telefone') {
    if (somenteDigitos.length !== 8) {
      alert('Telefone precisa ter 8 dígitos');
      input.focus();
    } else if (!/^\d{8}$/.test(somenteDigitos)) {
      alert('Telefone só pode conter dígitos');
      input.focus();
    }
  } else if (input.id === 'celular') {
    if (somenteDigitos.length !== 9) {
      alert('Celular precisa ter 9 dígitos');
      input.focus();
    } else if (!/^\d{9}$/.test(somenteDigitos)) {
      alert('Celular só pode ter dígitos, caractere inválido');
      input.focus();
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  const telefone = document.getElementById('telefone');
  const celular = document.getElementById('celular');
  const botaoComprar = document.querySelector('.botaoComprar');
  const selectProdutos = document.getElementById('produtos');
  const listaCompras = document.querySelector('.listaCompras');
  const campoValor = document.getElementById('valor');

  telefone.addEventListener('change', validarTelefone);
  celular.addEventListener('change', validarTelefone);

  let total = 0;

  botaoComprar.addEventListener('click', () => {
    const opcaoSelecionada = selectProdutos.value;

    if (!produtosInfo[opcaoSelecionada]) {
      alert('Selecione um produto válido antes de comprar.');
      return;
    }

    const produto = produtosInfo[opcaoSelecionada];
    listaCompras.value += `${produto.descricao} - R$ ${produto.preco.toFixed(2)}\n`;
    total += produto.preco;
    campoValor.value = total.toFixed(2);
    selectProdutos.selectedIndex = 0;
  });

  const formulario = document.querySelector('form');
  formulario.addEventListener('submit', function (event) {
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const celular = document.getElementById('celular').value.trim();
    const lista = listaCompras.value.trim();

    if (!nome || !email || (!telefone && !celular)) {
      alert('Preencha todos os campos de identificação obrigatórios!');
      event.preventDefault();
      return;
    }

    const telValido = /^\d{8}$/.test(telefone.replace(/\D/g, ''));
    const celValido = /^\d{9}$/.test(celular.replace(/\D/g, ''));

    if (!telValido && !celValido) {
      alert('Informe um telefone OU celular válido!');
      event.preventDefault();
      return;
    }

    if (!lista) {
      alert('Adicione ao menos um produto à lista de compras antes de enviar.');
      event.preventDefault();
    }
  });
});
