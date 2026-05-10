/* ============================================================
   PORTFÓLIO – LEONARDO ALVES
   main.js: interações, validação e acessibilidade
============================================================ */

/* ------------------------------------------------------------
   1. MENU HAMBÚRGUER (responsivo para mobile)
   Abre e fecha a lista de links ao clicar no botão
------------------------------------------------------------ */
const btnMenu   = document.getElementById('btnMenu');
const navLinks  = document.getElementById('navLinks');

btnMenu.addEventListener('click', function () {
  const estaAberto = navLinks.classList.toggle('aberto');
  btnMenu.classList.toggle('aberto', estaAberto);
  // Atualiza atributo de acessibilidade
  btnMenu.setAttribute('aria-expanded', estaAberto);
});

// Fecha o menu ao clicar em qualquer link (mobile UX)
navLinks.querySelectorAll('.nav-link').forEach(function (link) {
  link.addEventListener('click', function () {
    navLinks.classList.remove('aberto');
    btnMenu.classList.remove('aberto');
    btnMenu.setAttribute('aria-expanded', false);
  });
});

/* ------------------------------------------------------------
   2. DESTAQUE DO LINK ATIVO NO MENU
   Usa IntersectionObserver para detectar qual seção está
   visível e marca o link correspondente como "ativo"
------------------------------------------------------------ */
const secoes   = document.querySelectorAll('section[id]');
const linkMenu = document.querySelectorAll('.nav-link');

const observadorSecao = new IntersectionObserver(
  function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        // Remove 'ativo' de todos os links
        linkMenu.forEach(function (l) { l.classList.remove('ativo'); });
        // Adiciona 'ativo' ao link que corresponde à seção visível
        const linkAtivo = document.querySelector('.nav-link[href="#' + entrada.target.id + '"]');
        if (linkAtivo) linkAtivo.classList.add('ativo');
      }
    });
  },
  { threshold: 0.4 } // Seção precisa estar 40% visível
);

secoes.forEach(function (secao) { observadorSecao.observe(secao); });

/* ------------------------------------------------------------
   3. ALTERNÂNCIA DE TEMA CLARO / ESCURO
   Salva a preferência do usuário no localStorage
   para manter o tema entre visitas
------------------------------------------------------------ */
const btnTema = document.getElementById('btnTema');
const corpo   = document.body;

// Carrega o tema salvo anteriormente (ou usa claro como padrão)
const temaSalvo = localStorage.getItem('tema') || 'claro';
aplicarTema(temaSalvo);

btnTema.addEventListener('click', function () {
  const temaAtual = corpo.classList.contains('tema-escuro') ? 'escuro' : 'claro';
  const novoTema  = temaAtual === 'escuro' ? 'claro' : 'escuro';
  aplicarTema(novoTema);
  localStorage.setItem('tema', novoTema);
});

function aplicarTema(tema) {
  if (tema === 'escuro') {
    corpo.classList.add('tema-escuro');
    corpo.classList.remove('tema-claro');
    btnTema.textContent = '☀️ Tema Claro';
  } else {
    corpo.classList.add('tema-claro');
    corpo.classList.remove('tema-escuro');
    btnTema.textContent = '🌙 Tema Escuro';
  }
}

/* ------------------------------------------------------------
   4. ANIMAÇÃO DAS BARRAS DE HABILIDADE
   Dispara quando a seção "Sobre mim" entra na tela
   A largura final é lida do atributo data-largura
------------------------------------------------------------ */
const barras = document.querySelectorAll('.barra-progresso');

const observadorBarras = new IntersectionObserver(
  function (entradas, obs) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.style.width = entrada.target.dataset.largura + '%';
        obs.unobserve(entrada.target); // Anima apenas uma vez
      }
    });
  },
  { threshold: 0.3 }
);

barras.forEach(function (barra) { observadorBarras.observe(barra); });

/* ------------------------------------------------------------
   5. VALIDAÇÃO DO FORMULÁRIO DE CONTATO
   Verifica campos em tempo real (blur) e no envio (submit)
   Regex de e-mail valida o formato padrão usuario@dominio.com
------------------------------------------------------------ */
const formulario    = document.getElementById('formContato');
const campoNome     = document.getElementById('nome');
const campoEmail    = document.getElementById('email');
const campoMensagem = document.getElementById('mensagem');
const erroNome      = document.getElementById('erroNome');
const erroEmail     = document.getElementById('erroEmail');
const erroMensagem  = document.getElementById('erroMensagem');

// Expressão regular para validar formato de e-mail
const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* Valida um campo individualmente e retorna true se válido */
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

/* Adiciona classe 'invalido' e exibe a mensagem de erro */
function mostrarErro(campo, elementoErro, mensagem) {
  campo.classList.add('invalido');
  elementoErro.textContent = mensagem;
}

/* Remove a classe 'invalido' e limpa a mensagem de erro */
function limparErro(campo, elementoErro) {
  campo.classList.remove('invalido');
  elementoErro.textContent = '';
}

// Validação ao sair de cada campo (feedback imediato)
campoNome.addEventListener('blur', validarNome);
campoEmail.addEventListener('blur', validarEmail);
campoMensagem.addEventListener('blur', validarMensagem);

// Remove o erro assim que o usuário começa a digitar novamente
campoNome.addEventListener('input', function () { limparErro(campoNome, erroNome); });
campoEmail.addEventListener('input', function () { limparErro(campoEmail, erroEmail); });
campoMensagem.addEventListener('input', function () { limparErro(campoMensagem, erroMensagem); });

/* Envio do formulário – valida tudo antes de "simular" o envio */
formulario.addEventListener('submit', function (evento) {
  evento.preventDefault(); // Impede o comportamento padrão de recarregar a página

  const nomeValido     = validarNome();
  const emailValido    = validarEmail();
  const mensagemValida = validarMensagem();

  // Só prossegue se todos os campos forem válidos
  if (nomeValido && emailValido && mensagemValida) {
    simularEnvio();
  }
});

/* Simula o envio: limpa o formulário e exibe modal de sucesso */
function simularEnvio() {
  // Pega o primeiro nome de quem preencheu o formulário para personalizar a mensagem
  const primeiroNome = campoNome.value.trim().split(' ')[0];
  document.getElementById('modalTexto').textContent =
    'Obrigado pelo contato, ' + primeiroNome + '! Responderei em breve.';

  // Limpa todos os campos após o envio
  formulario.reset();

  // Exibe o modal de confirmação
  abrirModal();
}

/* ------------------------------------------------------------
   6. MODAL DE CONFIRMAÇÃO
   Abre e fecha com animação CSS via classe 'visivel'
------------------------------------------------------------ */
const modal       = document.getElementById('modal');
const modalFundo  = document.getElementById('modalFundo');
const btnFechar   = document.getElementById('btnFecharModal');

function abrirModal() {
  modal.classList.add('visivel');
  modalFundo.classList.add('visivel');
  // Move o foco para o modal (acessibilidade)
  btnFechar.focus();
}

function fecharModal() {
  modal.classList.remove('visivel');
  modalFundo.classList.remove('visivel');
}

// Fecha ao clicar no botão
btnFechar.addEventListener('click', fecharModal);

// Fecha ao clicar no fundo escuro
modalFundo.addEventListener('click', fecharModal);

// Fecha ao pressionar Escape (acessibilidade)
document.addEventListener('keydown', function (evento) {
  if (evento.key === 'Escape' && modal.classList.contains('visivel')) {
    fecharModal();
  }
});

/* ------------------------------------------------------------
   7. SOMBRA NO CABEÇALHO AO ROLAR
   Adiciona destaque visual ao menu quando a página é rolada
------------------------------------------------------------ */
const cabecalho = document.getElementById('cabecalho');

window.addEventListener('scroll', function () {
  if (window.scrollY > 20) {
    cabecalho.style.boxShadow = '0 4px 20px rgba(0,0,0,0.12)';
  } else {
    cabecalho.style.boxShadow = '0 2px 10px rgba(0,0,0,0.06)';
  }
});
