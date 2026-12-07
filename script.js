/* =========================================================
   Homenagem aos Professores 2026 — script.js
   Versão v0.4 (fotos realmente opcionais + guardar em PDF; ainda local/demonstrativo)

   O que mudou na v0.3:
   - Cada pessoa tem uma lista "homenagens" (três cartas independentes,
     cada uma com título, foto opcional, texto e autor próprios).
   - A página mostra: folha de abertura + uma folha por homenagem + encerramento.
   - Foto opcional por homenagem: sem foto (ou arquivo ausente) aparece um
     espaço reservado, nunca uma imagem quebrada.
   O que mudou na v0.4:
   - Foto ausente (campo vazio, arquivo inexistente ou que não carrega):
     NADA é desenhado — sem moldura, legenda, ícone ou espaço.
   - Botão "Guardar minha homenagem": abre a impressão do navegador
     (window.print), onde a pessoa escolhe "Salvar como PDF".
     O visual de impressão fica em style.css (@media print).
   Preservado: validação e normalização de senha, mensagem e tremor de erro,
   abertura da carta, revelação ao rolar, botão de voltar, fluxo de telas.

   ATENÇÃO — SEGURANÇA:
   Esta versão é apenas DEMONSTRATIVA. As senhas e as cartas
   ficam em cartas.js, e qualquer pessoa pode abrir as
   ferramentas do navegador (F12) e ler tudo. NÃO é um sistema
   seguro. Para uso real, a validação deve ir para um servidor
   que receba a senha e devolva SOMENTE a carta daquela pessoa
   (veja buscarCarta e o RELATORIO_TECNICO.md).
   ========================================================= */

'use strict';

/* ---------------------------------------------------------
   0) CONFIGURAÇÕES
   --------------------------------------------------------- */

// Pequena espera para o botão mostrar "Verificando…" (imita a ida a um servidor).
const ATRASO_SIMULADO_MS = 350;

/* ---------------------------------------------------------
   1) VALIDAÇÃO (ponto de troca para o servidor)
   A interface só chama buscarCarta(senha) e recebe a carta
   ou null. Quando houver servidor, apenas o CORPO desta
   função muda; o resto do código continua igual.
   --------------------------------------------------------- */

/** Padroniza o que a pessoa digitou: sem espaços nas pontas e sem diferença entre maiúsculas/minúsculas. */
function normalizarSenha(texto) {
  return String(texto).trim().toLowerCase();
}

// Índice senha -> carta, montado uma única vez a partir de cartas.js.
// Usamos Map (e não um objeto comum) para que textos como
// "constructor" nunca sejam confundidos com uma senha.
let indiceDemo = null;

function indexarCartasDemo() {
  if (typeof CARTAS === 'undefined' || typeof PADRAO === 'undefined') {
    throw new Error('cartas.js não foi carregado. Confira se ele está na mesma pasta do index.html.');
  }
  const mapa = new Map();
  CARTAS.forEach(function (carta) {
    [].concat(carta.senha).forEach(function (senha) {
      mapa.set(normalizarSenha(senha), carta);
    });
  });
  return mapa;
}

/** Transforma o campo "texto" (lista de parágrafos, ou um único texto) numa lista limpa de parágrafos. */
function listaDeParagrafos(texto) {
  const lista = Array.isArray(texto) ? texto : [texto];
  return lista
    .filter(function (t) { return typeof t === 'string' && t.trim() !== ''; })
    .map(function (t) { return t.trim(); });
}

/**
 * Confere os dados de cartas.js e devolve uma lista de avisos
 * (senha repetida, campo faltando, quantidade de homenagens…).
 * Os avisos aparecem no console do navegador (F12) — ajuda a achar erros de cadastro.
 */
function validarCartas() {
  const avisos = [];
  const vistas = new Map();
  CARTAS.forEach(function (carta, i) {
    const rotulo = 'Pessoa #' + (i + 1) + (carta.nome ? ' (' + carta.nome + ')' : '');
    if (!carta.nome) avisos.push(rotulo + ': falta o campo "nome".');

    if (!Array.isArray(carta.homenagens) || carta.homenagens.length === 0) {
      avisos.push(rotulo + ': falta o campo "homenagens" (lista com as três homenagens).');
    } else {
      if (carta.homenagens.length !== 3) {
        avisos.push(rotulo + ': tem ' + carta.homenagens.length + ' homenagem(ns); o modelo prevê 3.');
      }
      carta.homenagens.forEach(function (h, j) {
        if (listaDeParagrafos(h && h.texto).length === 0) {
          avisos.push(rotulo + ', homenagem ' + (j + 1) + ': falta o campo "texto" (lista com ao menos um parágrafo).');
        }
      });
    }

    const senhas = [].concat(carta.senha || []);
    if (senhas.length === 0) avisos.push(rotulo + ': falta o campo "senha".');
    senhas.forEach(function (senha) {
      const chave = normalizarSenha(senha);
      if (vistas.has(chave) && vistas.get(chave) !== carta) {
        avisos.push(rotulo + ': a senha "' + chave + '" já pertence a outra pessoa.');
      }
      vistas.set(chave, carta);
    });
  });
  return avisos;
}

/**
 * Recebe a senha digitada e devolve (via Promise) a carta ou null.
 * A carta devolvida NUNCA contém a senha, igual ao que um servidor faria.
 * @param {string} senha
 * @returns {Promise<object|null>}
 */
async function buscarCarta(senha) {
  /* ---- VERSÃO FUTURA (servidor) — exemplo, ainda desativada ----
  const resposta = await fetch('/api/carta', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ senha })
  });
  if (resposta.status === 401) return null;            // senha errada
  if (!resposta.ok) throw new Error('Falha no servidor');
  return await resposta.json();                         // só a carta desta pessoa
  ------------------------------------------------------------- */

  // ---- VERSÃO DEMONSTRATIVA (local) ----
  await new Promise(function (resolver) { setTimeout(resolver, ATRASO_SIMULADO_MS); });
  if (!indiceDemo) indiceDemo = indexarCartasDemo();

  const encontrada = indiceDemo.get(normalizarSenha(senha));
  if (!encontrada) return null;

  // Junta os valores padrão com os da carta e remove a senha do resultado.
  const { senha: _senhaRemovida, ...semSenha } = encontrada;
  return Object.assign({}, PADRAO, semSenha);
}

/* ---------------------------------------------------------
   2) INTERFACE
   --------------------------------------------------------- */
const telaSenha   = document.getElementById('tela-senha');
const telaCarta   = document.getElementById('tela-carta');
const formSenha   = document.getElementById('form-senha');
const campoSenha  = document.getElementById('campo-senha');
const botaoAbrir  = document.getElementById('botao-abrir');
const msgErro     = document.getElementById('mensagem-erro');
const cartaEl     = document.getElementById('carta');
const botaoVoltar = document.getElementById('botao-voltar');
const botaoGuardar = document.getElementById('botao-guardar');
let nomeAtual = ''; // só para nomear o arquivo PDF sugerido

/** Cria um elemento com texto. Usa textContent (nunca innerHTML) para o texto nunca ser tratado como código. */
function criar(tag, classe, texto) {
  const el = document.createElement(tag);
  if (classe) el.className = classe;
  if (texto !== undefined) el.textContent = texto;
  return el;
}

/** Cria um desenho SVG a partir de um texto FIXO escrito aqui no código (nunca de dados de cartas). */
function criarSvg(codigo) {
  const molde = document.createElement('template');
  molde.innerHTML = codigo.trim();
  return molde.content.firstElementChild;
}

// Ornamentos (linhas finas douradas; as cores vêm do CSS)
const SVG_DIVISOR = '<svg class="ornamento-divisor" viewBox="0 0 200 20" aria-hidden="true" focusable="false">' +
  '<path d="M6 10 H86 M114 10 H194"/>' +
  '<path d="M100 2 L103 8 L109 10 L103 12 L100 18 L97 12 L91 10 L97 8 Z"/></svg>';

/* ---- Revelação suave dos blocos ao rolar ---- */
let observador = null;
let temporizadorRevelacao = null;

function prefereMenosMovimento() {
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function ativarRevelacao() {
  const blocos = cartaEl.querySelectorAll('.bloco');
  if (!('IntersectionObserver' in window) || prefereMenosMovimento()) {
    blocos.forEach(function (b) { b.classList.add('visivel'); });
    return;
  }
  observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visivel');
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.12 });
  // Espera a folha terminar de se desdobrar antes de começar a revelar.
  temporizadorRevelacao = setTimeout(function () {
    blocos.forEach(function (b) { observador.observe(b); });
  }, 900);
}

function pararRevelacao() {
  clearTimeout(temporizadorRevelacao);
  if (observador) { observador.disconnect(); observador = null; }
}

/* ---- Blocos da carta ---- */

const NUMEROS_ROMANOS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];

/** Folha de abertura: saudação, nome em destaque, função e frase de carinho. */
function montarAbertura(carta) {
  const abertura = criar('header', 'folha folha-abertura carta-abertura');
  if (carta.saudacao) abertura.append(criar('p', 'carta-saudacao', carta.saudacao));
  abertura.append(criar('h2', 'carta-nome', carta.nome));
  if (carta.funcao) abertura.append(criar('p', 'carta-cargo', carta.funcao));
  abertura.append(criar('span', 'carta-filete'));
  if (carta.fraseAbertura) abertura.append(criar('p', 'carta-frase-abertura', carta.fraseAbertura));
  return abertura;
}

/** Completa os campos que faltarem em uma homenagem (título, autor, fecho…). */
function normalizarHomenagem(h, indice, carta) {
  h = h || {};
  const autores = Array.isArray(carta.assinaturas) ? carta.assinaturas : [];
  return {
    titulo: h.titulo || ('Homenagem ' + (indice + 1)),
    paragrafos: listaDeParagrafos(h.texto),
    foto: typeof h.foto === 'string' ? h.foto.trim() : '',
    fotoAlt: h.fotoAlt || '',
    fotoLegenda: h.fotoLegenda || '',
    autor: h.autor || autores[indice] || '',
    fecho: h.fecho || carta.fecho || ''
  };
}

/**
 * Fotografia de UMA homenagem (opcional de verdade).
 * - Campo "foto" vazio: devolve null e nada é desenhado.
 * - Com foto: a figura nasce ESCONDIDA e só aparece quando a imagem carrega.
 * - Arquivo ausente ou corrompido: a figura é removida (sem moldura, legenda ou espaço).
 */
function montarFoto(h, nomePessoa) {
  if (!h.foto) return null;

  const figura = criar('figure', 'carta-foto');
  figura.hidden = true; // invisível e sem espaço até a imagem carregar de verdade

  const moldura = criar('div', 'foto-moldura');
  const img = document.createElement('img');
  img.alt = h.fotoAlt || ('Fotografia da ' + h.titulo + ' para ' + nomePessoa);
  img.decoding = 'async';
  img.addEventListener('load', function () { figura.hidden = false; });
  img.addEventListener('error', function () { figura.remove(); }); // arquivo ausente ou corrompido
  moldura.append(img);
  figura.append(moldura);

  if (h.fotoLegenda) figura.append(criar('figcaption', 'foto-legenda', h.fotoLegenda));

  img.src = h.foto; // definido por último, depois dos listeners
  return figura;
}

/** Uma folha independente: selo numerado, título, foto, texto e assinatura do autor. */
function montarHomenagem(h, indice, carta) {
  const folha = criar('section', 'folha folha-homenagem folha-tom-' + ((indice % 3) + 1) + ' bloco');

  folha.append(criar('span', 'folha-selo', NUMEROS_ROMANOS[indice] || String(indice + 1)));
  folha.append(criar('h3', 'folha-titulo', h.titulo));
  folha.append(criar('span', 'folha-linha'));

  const foto = montarFoto(h, carta.nome);
  if (foto) folha.append(foto);

  const texto = criar('div', 'carta-texto');
  h.paragrafos.forEach(function (paragrafo) {
    texto.append(criar('p', '', paragrafo));
  });
  folha.append(texto);

  if (h.fecho || h.autor) {
    const assinatura = criar('div', 'folha-assinatura');
    if (h.fecho) assinatura.append(criar('p', 'carta-fecho', h.fecho));
    if (h.autor) assinatura.append(criar('p', 'carta-autor', h.autor));
    folha.append(assinatura);
  }
  return folha;
}

/** Encerramento: frase final de agradecimento e o ano (uma vez, depois das três cartas). */
function montarEncerramento(carta) {
  const fim = criar('footer', 'carta-encerramento bloco');
  if (carta.fraseFinal) fim.append(criar('p', 'carta-frase-final', carta.fraseFinal));
  fim.append(criarSvg(SVG_DIVISOR));
  fim.append(criar('p', 'carta-ano', String(carta.ano)));
  return fim;
}

/** Monta a página completa na tela a partir dos dados recebidos. */
function montarCarta(carta) {
  pararRevelacao();
  cartaEl.replaceChildren(); // limpa qualquer carta anterior

  cartaEl.append(montarAbertura(carta));
  const lista = Array.isArray(carta.homenagens) ? carta.homenagens : [];
  lista.forEach(function (h, i) {
    cartaEl.append(montarHomenagem(normalizarHomenagem(h, i, carta), i, carta));
  });
  cartaEl.append(montarEncerramento(carta));

  ativarRevelacao();
}

/** Mostra a mensagem amigável de senha incorreta. */
function mostrarErro(texto) {
  msgErro.textContent = texto;
  msgErro.hidden = false;
  // Reinicia a animação de tremor a cada novo erro
  msgErro.classList.remove('tremer');
  void msgErro.offsetWidth;
  msgErro.classList.add('tremer');
}

function limparErro() {
  msgErro.hidden = true;
  msgErro.textContent = '';
}

/** Mostra a carta (e esconde a tela de senha). */
function abrirCarta(carta) {
  nomeAtual = carta.nome || '';
  montarCarta(carta);
  telaSenha.hidden = true;
  telaCarta.hidden = false;
  window.scrollTo(0, 0);
  cartaEl.focus({ preventScroll: true }); // leitores de tela começam pela carta
}

/** Volta ao início: apaga a carta da tela e a senha digitada. */
function voltarAoInicio() {
  pararRevelacao();
  cartaEl.replaceChildren();
  nomeAtual = '';
  campoSenha.value = '';
  limparErro();
  telaCarta.hidden = true;
  telaSenha.hidden = false;
  window.scrollTo(0, 0);
  campoSenha.focus();
}

/**
 * Guardar a homenagem: abre a impressão do navegador (Salvar como PDF).
 * O layout de papel vem do @media print em style.css. O título da aba vira,
 * por instantes, o nome sugerido do arquivo (o navegador o usa no PDF).
 */
function guardarHomenagem() {
  const tituloOriginal = document.title;
  const restaurar = function () {
    document.title = tituloOriginal;
    window.removeEventListener('afterprint', restaurar);
  };
  window.addEventListener('afterprint', restaurar);
  document.title = 'Homenagem' + (nomeAtual ? ' - ' + nomeAtual : '') + ' - 2026';
  window.print();
}

/** Acionado ao enviar o formulário (botão ou tecla Enter). */
async function aoEnviar(evento) {
  evento.preventDefault();
  limparErro();

  const senha = campoSenha.value;
  if (senha.trim() === '') {
    mostrarErro('Digite a sua senha para abrir a carta.');
    campoSenha.focus();
    return;
  }

  botaoAbrir.disabled = true;
  botaoAbrir.textContent = 'Verificando…';

  try {
    const carta = await buscarCarta(senha);
    if (carta) {
      abrirCarta(carta);
    } else {
      mostrarErro('Não encontramos uma carta com essa senha. Confira se ela foi digitada exatamente como você recebeu e tente novamente.');
      campoSenha.select();
    }
  } catch (erro) {
    console.error(erro);
    mostrarErro('Não foi possível verificar a senha agora. Tente novamente em instantes.');
  } finally {
    botaoAbrir.disabled = false;
    botaoAbrir.textContent = 'Abrir carta';
  }
}

formSenha.addEventListener('submit', aoEnviar);
botaoVoltar.addEventListener('click', voltarAoInicio);
botaoGuardar.addEventListener('click', guardarHomenagem);
campoSenha.addEventListener('input', limparErro); // some o erro ao voltar a digitar

// Ao abrir a página, avisa no console (F12) se houver erro de cadastro em cartas.js.
if (typeof CARTAS !== 'undefined') {
  validarCartas().forEach(function (aviso) { console.warn('[cartas.js] ' + aviso); });
}

/* ---------------------------------------------------------
   3) COMO ADICIONAR NOVOS HOMENAGEADOS
   Edite SOMENTE o cartas.js (veja o modelo comentado no final
   dele) e coloque as fotos (opcionais) na pasta fotos/.

   PARA A VERSÃO COM SERVIDOR:
   - Mova CARTAS para o servidor (ou um banco de dados).
   - O servidor guarda a senha como hash (nunca em texto puro),
     compara, e devolve apenas a carta correspondente.
   - Fotos também devem ser entregues pelo servidor só depois
     da validação (ou com endereços não adivinháveis).
   - Limite tentativas por IP para impedir "adivinhação" de senhas.
   - Em buscarCarta, ative o trecho com fetch() e apague a parte local.
   - Use senhas longas e aleatórias (ex.: 3 palavras + número).
   --------------------------------------------------------- */
