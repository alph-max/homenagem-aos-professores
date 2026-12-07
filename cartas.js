/* =========================================================
   cartas.js — DADOS DAS HOMENAGENS (único arquivo de conteúdo)
   Versão v0.3: cada homenageado recebe TRÊS homenagens independentes,
   uma escrita por cada integrante da equipe.

   Para cadastrar uma nova pessoa, você só precisa:
     1) copiar o MODELO (no final deste arquivo) para dentro de CARTAS;
     2) trocar senha, nome, função e os três textos;
     3) colocar as fotografias (opcionais) na pasta fotos/.
   Não é preciso mexer em index.html, style.css nem script.js.

   ATENÇÃO — SEGURANÇA:
   Este arquivo é lido pelo navegador. Quem abrir as ferramentas
   do navegador (F12) consegue ver TODAS as senhas e cartas.
   Serve apenas para testes locais. Em uma publicação real, este
   conteúdo deve ficar em um servidor (veja RELATORIO_TECNICO.md).
   ========================================================= */

'use strict';

/* ---------------------------------------------------------
   VALORES PADRÃO — valem para todas as pessoas.
   Qualquer pessoa pode sobrescrever um deles, escrevendo o
   mesmo campo dentro do seu próprio bloco.
   --------------------------------------------------------- */
const PADRAO = {
  ano: 2026,

  // Autor de cada homenagem, NA ORDEM: [homenagem 1, homenagem 2, homenagem 3].
  // Aparece como assinatura no fim de cada carta.
  // >>> Troque pelos nomes reais UMA vez e vale para todas as pessoas.
  // (Para uma carta específica ter outro autor, use o campo "autor" dentro dela.)
  assinaturas: ['Estudante 1', 'Estudante 2', 'Estudante 3'],

  // Linha antes da assinatura de cada carta.
  fecho: 'Com gratidão,',

  // Frase final de agradecimento (aparece uma vez, depois das três cartas).
  fraseFinal: 'Gratidão por fazer parte da nossa história.'
};

/* ---------------------------------------------------------
   AS PESSOAS HOMENAGEADAS

   Campos de cada pessoa:
     senha          texto, ou lista de textos (minúsculas, única entre todas as pessoas)
     nome           nome em destaque
     funcao         função na escola (aparece sob o nome)
     saudacao       linha pequena acima do nome ("Querida professora")
     fraseAbertura  frase de carinho logo após o nome
     homenagens     LISTA com as três homenagens (veja abaixo)
   Opcionais (sobrescrevem o PADRAO): ano, assinaturas, fecho, fraseFinal

   Campos de cada homenagem:
     titulo       "Homenagem 1" (opcional; se faltar, o site numera sozinho)
     texto        lista de parágrafos  (cada item vira um parágrafo)
     foto         caminho da fotografia, ex.: 'fotos/adriana_1.jpg'
                  Deixe '' (vazio) para NÃO ter foto: nada é exibido (sem moldura nem espaço).
     fotoAlt      descrição da foto para leitores de tela (opcional)
     fotoLegenda  legenda sob a foto (opcional)
     autor        quem escreveu (opcional; se faltar, usa PADRAO.assinaturas na ordem)
   --------------------------------------------------------- */
const CARTAS = [

  {
    // Para mudar a senha depois, troque apenas este texto (e o cartão físico).
    senha: 'livros2026',

    nome: 'Adriana',
    funcao: 'Bibliotecária',
    saudacao: 'Querida professora',
    fraseAbertura: 'Existem pessoas que fazem da escola mais do que paredes e horários. A senhora é uma delas.',

    homenagens: [

      // ---------- HOMENAGEM 1 ----------
      {
        titulo: 'Homenagem 1',
        texto: [
          'TEXTO PROVISÓRIO · Homenagem 1 para Adriana. Este espaço receberá a carta escrita pelo primeiro integrante da equipe. Substitua este parágrafo pelo texto definitivo.',
          'Cada integrante escreve do seu jeito: o texto pode ter um ou vários parágrafos, e cada item desta lista vira um parágrafo na página.'
        ],
        foto: 'fotos/adriana_1.jpg',            // coloque o arquivo na pasta fotos/
        fotoAlt: 'Descrição da fotografia (substituir)',
        fotoLegenda: ''                         // opcional
      },

      // ---------- HOMENAGEM 2 (exemplo SEM fotografia) ----------
      {
        titulo: 'Homenagem 2',
        texto: [
          'TEXTO PROVISÓRIO · Homenagem 2 para Adriana. Este espaço receberá a carta escrita pelo segundo integrante da equipe. Substitua este parágrafo pelo texto definitivo.',
          'Esta homenagem está sem fotografia: o campo "foto" está vazio, então aparece o espaço reservado.'
        ],
        foto: '',                               // vazio = sem foto (nada é exibido)
        fotoAlt: ''
      },

      // ---------- HOMENAGEM 3 ----------
      {
        titulo: 'Homenagem 3',
        texto: [
          'TEXTO PROVISÓRIO · Homenagem 3 para Adriana. Este espaço receberá a carta escrita pelo terceiro integrante da equipe. Substitua este parágrafo pelo texto definitivo.',
          'Se o arquivo da fotografia ainda não existir na pasta fotos/, o site também mostra o espaço reservado, sem imagem quebrada.'
        ],
        foto: 'fotos/adriana_3.jpg',
        fotoAlt: 'Descrição da fotografia (substituir)'
      }
    ]
  }

  /* ----- MODELO PARA A PRÓXIMA PESSOA (copie, tire os comentários e preencha) -----
  ,{
    senha: 'girassol2026',
    nome: 'Marcos',
    funcao: 'Professor de Matemática',
    saudacao: 'Querido professor',
    fraseAbertura: 'Uma frase de carinho ou agradecimento.',
    homenagens: [
      {
        titulo: 'Homenagem 1',
        texto: ['Primeiro parágrafo…', 'Segundo parágrafo…'],
        foto: 'fotos/marcos_1.jpg',
        fotoAlt: 'Descrição curta da foto'
      },
      {
        titulo: 'Homenagem 2',
        texto: ['Primeiro parágrafo…'],
        foto: '',
        fotoAlt: ''
      },
      {
        titulo: 'Homenagem 3',
        texto: ['Primeiro parágrafo…', 'Segundo parágrafo…'],
        foto: 'fotos/marcos_3.jpg',
        fotoAlt: 'Descrição curta da foto'
      }
    ]
    // fraseFinal: 'Frase final diferente do padrão (opcional).'
  }
  ---------------------------------------------------------------------------------- */
];
