(function () {
  var botao = document.querySelector('.menu-botao');
  var menu = document.getElementById('menu');
  if (botao && menu) {
    botao.addEventListener('click', function () {
      var aberto = menu.classList.toggle('aberto');
      botao.setAttribute('aria-expanded', aberto ? 'true' : 'false');
      botao.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    });
    menu.addEventListener('click', function (evento) {
      if (evento.target.tagName === 'A') {
        menu.classList.remove('aberto');
        botao.setAttribute('aria-expanded', 'false');
      }
    });
  }

  var botoes = document.querySelectorAll('.alternar-botao');
  botoes.forEach(function (item) {
    item.addEventListener('click', function () {
      var periodo = item.getAttribute('data-periodo');
      botoes.forEach(function (outro) {
        var ativo = outro === item;
        outro.classList.toggle('ativo', ativo);
        outro.setAttribute('aria-pressed', ativo ? 'true' : 'false');
      });
      document.querySelectorAll('[data-mensal][data-anual]').forEach(function (elemento) {
        elemento.textContent = elemento.getAttribute('data-' + periodo);
      });
    });
  });
})();
