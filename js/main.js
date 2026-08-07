/* === MENU HAMBÚRGUER === */
const btnMenu   = document.getElementById('btnMenu');
const navLinks  = document.getElementById('navLinks');

btnMenu.addEventListener('click', function () {
  const estaAberto = navLinks.classList.toggle('aberto');
  btnMenu.classList.toggle('aberto', estaAberto);
  btnMenu.setAttribute('aria-expanded', estaAberto);
});

navLinks.querySelectorAll('.nav-link').forEach(function (link) {
  link.addEventListener('click', fecharMenu);
});

document.addEventListener('keydown', function (evento) {
  if (evento.key === 'Escape' && navLinks.classList.contains('aberto')) {
    fecharMenu();
    btnMenu.focus(); // devolve o foco ao gatilho, senão ele se perde no body
  }
});

function fecharMenu() {
  navLinks.classList.remove('aberto');
  btnMenu.classList.remove('aberto');
  btnMenu.setAttribute('aria-expanded', false);
}

/* === LINK ATIVO NO MENU ===
   Marca o link correspondente à seção visível na tela */
const secoes   = document.querySelectorAll('section[id]');
const linkMenu = document.querySelectorAll('.nav-link');

const observadorSecao = new IntersectionObserver(
  function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        linkMenu.forEach(function (l) { l.classList.remove('ativo'); });
        const linkAtivo = document.querySelector('.nav-link[href="#' + entrada.target.id + '"]');
        if (linkAtivo) linkAtivo.classList.add('ativo');
      }
    });
  },
  { threshold: 0.25 }
);

secoes.forEach(function (secao) { observadorSecao.observe(secao); });

/* === TEMA CLARO / ESCURO ===
   Na primeira visita segue a preferência do sistema; depois vale
   a escolha do usuário, guardada no localStorage */
const btnTema   = document.getElementById('btnTema');
const corpo     = document.body;
const metaTema  = document.querySelector('meta[name="theme-color"]');

const temaSalvo    = localStorage.getItem('tema');
const prefereEscuro = window.matchMedia &&
  window.matchMedia('(prefers-color-scheme: dark)').matches;

aplicarTema(temaSalvo || (prefereEscuro ? 'escuro' : 'claro'));

btnTema.addEventListener('click', function () {
  const temaAtual = corpo.classList.contains('tema-escuro') ? 'escuro' : 'claro';
  const novoTema  = temaAtual === 'escuro' ? 'claro' : 'escuro';
  aplicarTema(novoTema);
  localStorage.setItem('tema', novoTema);
});

function aplicarTema(tema) {
  const escuro = tema === 'escuro';

  corpo.classList.toggle('tema-escuro', escuro);
  corpo.classList.toggle('tema-claro', !escuro);
  btnTema.textContent = escuro ? '☀️ Tema Claro' : '🌙 Tema Escuro';

  // Mantém a barra do navegador (mobile) coerente com o tema
  if (metaTema) metaTema.setAttribute('content', escuro ? '#0f172a' : '#2563eb');
}

/* === ANIMAÇÃO DE ENTRADA === */
const elementosRevelar = document.querySelectorAll('.revelar');

if ('IntersectionObserver' in window) {
  const observadorRevelar = new IntersectionObserver(
    function (entradas, obs) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('visivel');
          obs.unobserve(entrada.target); // anima uma única vez
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  elementosRevelar.forEach(function (el) { observadorRevelar.observe(el); });
} else {
  // Sem suporte ao observer, exibe tudo em vez de deixar a página invisível
  elementosRevelar.forEach(function (el) { el.classList.add('visivel'); });
}

/* === VALIDAÇÃO DO FORMULÁRIO DE CONTATO === */
const formulario    = document.getElementById('formContato');
const campoNome     = document.getElementById('nome');
const campoEmail    = document.getElementById('email');
const campoMensagem = document.getElementById('mensagem');
const erroNome      = document.getElementById('erroNome');
const erroEmail     = document.getElementById('erroEmail');
const erroMensagem  = document.getElementById('erroMensagem');

const EMAIL_DESTINO = 'leonardo1029leonardo1029@gmail.com';
const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validarNome() {
  if (campoNome.value.trim() === '') {
    mostrarErro(campoNome, erroNome, 'O nome é obrigatório.');
    return false;
  }
  if (campoNome.value.trim().length < 2) {
    mostrarErro(campoNome, erroNome, 'Digite pelo menos 2 caracteres.');
    return false;
  }
  limparErro(campoNome, erroNome);
  return true;
}

function validarEmail() {
  if (campoEmail.value.trim() === '') {
    mostrarErro(campoEmail, erroEmail, 'O e-mail é obrigatório.');
    return false;
  }
  if (!regexEmail.test(campoEmail.value.trim())) {
    mostrarErro(campoEmail, erroEmail, 'Digite um e-mail válido (ex: usuario@email.com).');
    return false;
  }
  limparErro(campoEmail, erroEmail);
  return true;
}

function validarMensagem() {
  if (campoMensagem.value.trim() === '') {
    mostrarErro(campoMensagem, erroMensagem, 'A mensagem é obrigatória.');
    return false;
  }
  if (campoMensagem.value.trim().length < 10) {
    mostrarErro(campoMensagem, erroMensagem, 'Escreva pelo menos 10 caracteres.');
    return false;
  }
  limparErro(campoMensagem, erroMensagem);
  return true;
}

function mostrarErro(campo, elementoErro, mensagem) {
  campo.classList.add('invalido');
  campo.setAttribute('aria-invalid', 'true');
  elementoErro.textContent = mensagem;
}

function limparErro(campo, elementoErro) {
  campo.classList.remove('invalido');
  campo.removeAttribute('aria-invalid');
  elementoErro.textContent = '';
}

campoNome.addEventListener('blur', validarNome);
campoEmail.addEventListener('blur', validarEmail);
campoMensagem.addEventListener('blur', validarMensagem);

campoNome.addEventListener('input', function () { limparErro(campoNome, erroNome); });
campoEmail.addEventListener('input', function () { limparErro(campoEmail, erroEmail); });
campoMensagem.addEventListener('input', function () { limparErro(campoMensagem, erroMensagem); });

formulario.addEventListener('submit', function (evento) {
  evento.preventDefault();

  // Chama os três validadores antes do && para que todos os erros apareçam juntos
  const nomeValido     = validarNome();
  const emailValido    = validarEmail();
  const mensagemValida = validarMensagem();

  if (nomeValido && emailValido && mensagemValida) {
    prepararEnvio();
  }
});

/* A página é estática (GitHub Pages) e não há servidor para receber o POST:
   em vez disso monta um link mailto já preenchido e mostra no modal */
function prepararEnvio() {
  const nome     = campoNome.value.trim();
  const email    = campoEmail.value.trim();
  const mensagem = campoMensagem.value.trim();
  const primeiroNome = nome.split(' ')[0];

  const assunto = 'Contato pelo portfólio – ' + nome;
  const corpoEmail = mensagem + '\n\n---\nEnviado por: ' + nome + ' (' + email + ')';

  const linkMailto = 'mailto:' + EMAIL_DESTINO +
    '?subject=' + encodeURIComponent(assunto) +
    '&body='    + encodeURIComponent(corpoEmail);

  document.getElementById('modalMailto').setAttribute('href', linkMailto);
  document.getElementById('modalTexto').textContent =
    'Tudo certo, ' + primeiroNome + '! Clique no botão abaixo para abrir a mensagem ' +
    'no seu app de e-mail e concluir o envio.';

  formulario.reset();
  abrirModal();
}

/* === MODAL DE CONFIRMAÇÃO === */
const modal       = document.getElementById('modal');
const modalFundo  = document.getElementById('modalFundo');
const btnFechar   = document.getElementById('btnFecharModal');
const linkMailto  = document.getElementById('modalMailto');

function abrirModal() {
  modal.classList.add('visivel');
  modalFundo.classList.add('visivel');
  linkMailto.focus(); // leva o foco à ação principal (acessibilidade)
}

function fecharModal() {
  modal.classList.remove('visivel');
  modalFundo.classList.remove('visivel');
}

btnFechar.addEventListener('click', fecharModal);
modalFundo.addEventListener('click', fecharModal);

document.addEventListener('keydown', function (evento) {
  if (evento.key === 'Escape' && modal.classList.contains('visivel')) {
    fecharModal();
  }
});

/* === SOMBRA NO CABEÇALHO AO ROLAR === */
const cabecalho = document.getElementById('cabecalho');

window.addEventListener('scroll', function () {
  if (window.scrollY > 20) {
    cabecalho.style.boxShadow = '0 4px 20px rgba(0,0,0,0.12)';
  } else {
    cabecalho.style.boxShadow = '0 2px 10px rgba(0,0,0,0.06)';
  }
});

/* === ANO ATUAL NO RODAPÉ === */
const anoAtual = document.getElementById('anoAtual');
if (anoAtual) anoAtual.textContent = new Date().getFullYear();
