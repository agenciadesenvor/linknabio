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

// ==========================================================
// Animações e interações (uma vez, ao entrar na tela)
// ==========================================================
(function () {
  var semMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var espera = function (ms) { return new Promise(function (r) { setTimeout(r, semMovimento ? 0 : ms); }); };

  // Dispara fn uma vez quando o elemento entra na tela
  function quandoVisivel(el, fn, limiar) {
    if (!el) return;
    if (!('IntersectionObserver' in window)) return fn(el);
    var io = new IntersectionObserver(function (e) {
      if (e[0].isIntersecting) { io.disconnect(); fn(el); }
    }, { threshold: limiar || 0.35 });
    io.observe(el);
  }

  // Números que contam (relatório do hero e números da prova)
  function contar(el) {
    var alvo = parseFloat(el.dataset.conta), casas = +(el.dataset.casas || 0);
    var pre = el.dataset.prefixo || '', suf = el.dataset.sufixo || '';
    var fmt = function (v) { return pre + v.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas }) + suf; };
    if (semMovimento) { el.textContent = fmt(alvo); return; }
    var t0 = null, dur = 1200;
    function passo(t) {
      if (t0 === null) t0 = t;
      var k = Math.min(1, (t - t0) / dur), suave = 1 - Math.pow(1 - k, 3);
      el.textContent = fmt(+(alvo * suave).toFixed(casas));
      if (k < 1) requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
  }
  document.querySelectorAll('[data-conta]').forEach(function (el) { quandoVisivel(el, contar, 0.6); });

  // 2 · Conversa: "digitando…" e cada mensagem do cliente chega
  quandoVisivel(document.querySelector('[data-anima="conversa"]'), async function (g) {
    var dig = g.querySelector('.digitando');
    var bolhas = g.querySelectorAll('.bolha');
    for (var i = 0; i < bolhas.length; i++) {
      bolhas[i].after(dig); dig.classList.add('on');
      await espera(i === 0 ? 500 : 750);
      dig.classList.remove('on');
      bolhas[i].classList.add('chegou');
      await espera(250);
    }
  });

  // 3 · Trilho da semana: cada marco acende ao entrar e o trilho se preenche até ele
  var trilha = document.querySelector('[data-anima="trilha"]');
  if (trilha) {
    var marcos = [].slice.call(trilha.children);
    marcos.forEach(function (li, i) {
      quandoVisivel(li, function () {
        li.classList.add('visto');
        var vistos = trilha.querySelectorAll('li.visto').length;
        trilha.style.setProperty('--p', Math.max(+getComputedStyle(trilha).getPropertyValue('--p') || 0, vistos / marcos.length));
      }, 0.6);
    });
  }

  // 4 · Ranking: as barras crescem e as abas trocam os dados (exemplo fictício)
  var dados = {
    mensagens: [
      ['caro', 'Studio Rosa', 'Mensagens | Promo · 41 conv', 'R$ 2,84', '▲ 0,31', false],
      ['medio', 'Casa Linho', 'Mensagens | Inverno · 96 conv', 'R$ 1,42', '▼ 0,08', true],
      ['bom', 'Moda Bella', 'Coleção verão · 268 conv', 'R$ 0,87', '▼ 0,12', true, 'novo']
    ],
    site: [
      ['caro', 'Loja Aurora', 'Vendas site | Black · 9 compras', 'R$ 41,20', '▲ 6,10', false],
      ['medio', 'Casa Linho', 'Catálogo · 22 compras', 'R$ 24,90', '▼ 1,40', true],
      ['bom', 'Moda Bella', 'Remarketing · 31 compras', 'R$ 12,30', '▼ 2,05', true, 'novo']
    ],
    perfil: [
      ['caro', 'Studio Rosa', 'Visitas | Reels · 410 visitas', 'R$ 0,38', '▲ 0,04', false],
      ['medio', 'Ateliê Lume', 'Perfil | Stories · 820 visitas', 'R$ 0,21', '▼ 0,02', true],
      ['bom', 'Moda Bella', 'Perfil | Feed · 1.240 visitas', 'R$ 0,09', '▼ 0,01', true]
    ]
  };
  var rk = document.querySelector('[data-ranking]');
  if (rk) {
    var lista = rk.querySelector('.ranking');
    quandoVisivel(rk, function () { rk.classList.add('visto'); });
    rk.querySelectorAll('[data-tipo]').forEach(function (aba) {
      aba.addEventListener('click', async function () {
        if (aba.classList.contains('ativa')) return;
        rk.querySelectorAll('[data-tipo]').forEach(function (b) { var on = b === aba; b.classList.toggle('ativa', on); b.setAttribute('aria-pressed', on); });
        lista.classList.add('trocando');
        await espera(260);
        lista.innerHTML = dados[aba.dataset.tipo].map(function (d, i) {
          return '<li class="' + d[0] + '"><em>' + (i + 1) + '</em><span>' + d[1] + '<small>' + d[2] + (d[6] ? ' <mark>' + d[6] + '</mark>' : '') +
            '</small></span><i></i><b>' + d[3] + ' <u' + (d[5] ? ' class="bom"' : '') + '>' + d[4] + '</u></b></li>';
        }).join('');
        void lista.offsetWidth;
        lista.classList.remove('trocando');
      });
    });
  }

  // 4 · Onboarding: o card sai de "Configurar BM", vai para "Agendar gravação" e se marca
  quandoVisivel(document.querySelector('[data-anima="kanban"]'), async function (k) {
    var card = k.querySelector('.movel'), destino = k.querySelectorAll('.col')[2];
    await espera(700);
    var antes = card.getBoundingClientRect();
    destino.insertBefore(card, destino.children[1]);
    var depois = card.getBoundingClientRect();
    if (!semMovimento) {
      card.style.transform = 'translate(' + (antes.left - depois.left) + 'px,' + (antes.top - depois.top) + 'px)';
      void card.offsetWidth;
      card.style.transition = 'transform 600ms cubic-bezier(.2,.8,.2,1)';
      card.style.transform = '';
      await espera(620);
    }
    card.classList.add('feito');
  });

  // 4 · Esteira: o destaque percorre as etapas e para em "Postado"
  quandoVisivel(document.querySelector('[data-anima="esteira"]'), async function (e) {
    var etapas = e.querySelectorAll('span');
    for (var i = 0; i < etapas.length; i++) {
      if (i) etapas[i - 1].classList.remove('aqui');
      etapas[i].classList.add('aqui');
      await espera(420);
    }
  });

  // 4 · Robô de comandos: "saldo" → digitando → resposta
  quandoVisivel(document.querySelector('[data-anima="bot"]'), async function (b) {
    var eu = b.querySelector('.b-eu'), sis = b.querySelector('.b-sis'), dig = b.querySelector('.digitando');
    await espera(300); eu.classList.add('chegou');
    await espera(500); dig.classList.add('on');
    await espera(900); dig.classList.remove('on'); sis.classList.add('chegou');
  });

  // 5 · Órbita: gira só quando está na tela; cada integração mostra o que faz
  var orb = document.querySelector('[data-orbita]'), legenda = document.querySelector('[data-legenda]');
  if (orb) {
    if ('IntersectionObserver' in window && !semMovimento) {
      new IntersectionObserver(function (e) { orb.classList.toggle('ativa', e[0].isIntersecting); }).observe(orb);
    }
    var sats = orb.querySelectorAll('.sat');
    sats.forEach(function (s) {
      s.setAttribute('aria-pressed', 'false');
      s.addEventListener('click', function () {
        sats.forEach(function (o) { o.setAttribute('aria-pressed', o === s); });
        legenda.innerHTML = '<b>' + s.textContent + ':</b> ' + s.dataset.desc;
      });
    });
  }
})();

// Mosaico de quadradinhos atrás do produto (assinatura visual, uma vez por página).
// Opacidade sorteada uma vez, mais densa embaixo; aparece aos poucos e fica parado.
(function () {
  var m = document.querySelector('[data-mosaico]');
  if (!m) return;
  var semMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function montar() {
    var r = m.getBoundingClientRect(), passo = 26;
    var cols = Math.floor(r.width / passo), lins = Math.ceil(r.height / passo);
    var frag = document.createDocumentFragment(), itens = [];
    for (var y = 0; y < lins; y++) for (var x = 0; x < cols; x++) {
      var i = document.createElement('i');
      var peso = y / lins;                         // mais cheio perto do chão
      var o = Math.random() < 0.18 + peso * 0.5 ? (0.08 + Math.random() * (0.25 + peso * 0.45)) : 0;
      i.dataset.o = o.toFixed(2);
      frag.appendChild(i); itens.push(i);
    }
    m.textContent = ''; m.appendChild(frag);
    requestAnimationFrame(function () {
      itens.forEach(function (i, n) {
        var aplicar = function () { i.style.setProperty('--o', i.dataset.o); };
        semMovimento ? aplicar() : setTimeout(aplicar, 200 + (n % 37) * 22);
      });
    });
  }
  montar();
  // só remonta se a largura mudar (a barra do navegador do celular muda só a altura)
  var largura = innerWidth, t;
  addEventListener('resize', function () { if (innerWidth === largura) return; largura = innerWidth; clearTimeout(t); t = setTimeout(montar, 200); });
})();
