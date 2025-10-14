function abrirPopup(titulo, texto, imagem, preco) {
  document.getElementById('popupTitulo').innerText = titulo;
  document.getElementById('popupTexto').innerHTML = texto;
  document.getElementById('popupImagem').src = imagem;
  document.getElementById('popupPreco').innerText = preco;
  document.getElementById('popup').style.display = 'flex';
}

function fecharPopup() {
  document.getElementById('popup').style.display = 'none';
}