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


  var botoesPeriodo = document.querySelectorAll('[data-periodo]');
  botoesPeriodo.forEach(function (botao) {
    botao.addEventListener('click', function () {
      var periodo = botao.getAttribute('data-periodo');
      botoesPeriodo.forEach(function (item) {
        var ativo = item === botao;
        item.classList.toggle('ativo', ativo);
        item.setAttribute('aria-pressed', ativo ? 'true' : 'false');
      });
      document.querySelectorAll('.faixas strong[data-mensal]').forEach(function (valor) {
        valor.innerHTML = valor.getAttribute('data-' + periodo)
          + '<small>/' + (periodo === 'anual' ? 'ano' : 'mês') + '</small>';
      });
    });
  });
})();
