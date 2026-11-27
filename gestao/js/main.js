// Desenvor Gestão — interações da página
(function () {
  // Cabeçalho: ganha fundo depois do topo, some ao descer e volta ao subir
  var topo = document.querySelector('[data-topo]');
  if (topo) {
    var ultimoY = scrollY, agendado = false;
    function atualizar() {
      var y = scrollY;
      topo.classList.toggle('solido', y > 24);
      topo.classList.toggle('escondido', y > 320 && y > ultimoY + 4);
      if (y < ultimoY - 4) topo.classList.remove('escondido');
      ultimoY = y; agendado = false;
    }
    addEventListener('scroll', function () {
      if (!agendado) { agendado = true; requestAnimationFrame(atualizar); }
    }, { passive: true });
    atualizar();
  }

  // Barra de ação no celular: aparece depois do hero e some quando o formulário está na tela
  var barra = document.querySelector('[data-barra]');
  var hero = document.querySelector('.hero');
  var lista = document.getElementById('lista');
  if (barra && hero && lista && 'IntersectionObserver' in window) {
    var heroVisivel = true, listaVisivel = false;
    function mostrar() { barra.classList.toggle('fora', heroVisivel || listaVisivel); }
    barra.hidden = false; barra.classList.add('fora');
    new IntersectionObserver(function (e) { heroVisivel = e[0].isIntersecting; mostrar(); }, { threshold: 0.15 }).observe(hero);
    new IntersectionObserver(function (e) { listaVisivel = e[0].isIntersecting; mostrar(); }).observe(lista);
  }

  // Rodapé: próximo relatório = próxima segunda às 08:00
  var proximo = document.querySelector('[data-proximo]');
  if (proximo) {
    var d = new Date(), seg = new Date(d);
    seg.setHours(8, 0, 0, 0);
    var falta = (8 - d.getDay()) % 7;
    if (falta === 0 && d >= seg) falta = 7;
    seg.setDate(d.getDate() + falta);
    proximo.textContent = falta === 0 ? 'hoje, 08:00'
      : 'seg, ' + String(seg.getDate()).padStart(2, '0') + '/' + String(seg.getMonth() + 1).padStart(2, '0') + ' · 08:00';
  }

  // Lista de espera: valida e abre o WhatsApp do Carlos com os dados preenchidos
  // (enquanto não existe um banco para guardar os cadastros)
  var form = document.querySelector('[data-form]');
  if (form) {
    var erro = form.querySelector('.form-erro');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nome = form.nome.value.trim();
      var zap = form.whatsapp.value.replace(/\D/g, '');
      var clientes = form.clientes.value;
      var msg = '';
      if (nome.length < 2) { msg = 'Escreva seu nome.'; form.nome.focus(); }
      else if (zap.length < 10 || zap.length > 13) { msg = 'Confira o WhatsApp: DDD + número, ex.: (81) 99999-9999.'; form.whatsapp.focus(); }
      erro.hidden = !msg; erro.textContent = msg;
      if (msg) return;
      var texto = 'Olá! Quero entrar na lista de espera do Desenvor Gestão.\n' +
        'Nome: ' + nome + '\nWhatsApp: ' + form.whatsapp.value.trim() +
        (clientes ? '\nClientes na agência: ' + clientes : '');
      if (typeof window.fbq === 'function') window.fbq('track', 'Lead');
      window.open('https://wa.me/558181697148?text=' + encodeURIComponent(texto), '_blank', 'noopener');
    });
  }
})();
