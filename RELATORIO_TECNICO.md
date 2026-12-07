# Relatório Técnico — Homenagem aos Professores 2026

**Versão atual:** v0.4 (fotografias realmente opcionais + guardar a homenagem em PDF; validação ainda local e demonstrativa)
**Versões anteriores preservadas para reversão:** `homenagem-professores_v0.1.zip`, `homenagem-professores_v0.2.zip`, `homenagem-professores_v0.3.zip`
**Tecnologia:** HTML, CSS e JavaScript puros. Sem frameworks, sem build, sem dependências.

> **Para outro assistente de programação:** NÃO reconstrua o projeto. Identidade visual, tela de senha, animação de erro, abertura da carta, fotografias e revelação ao rolar foram **aprovadas**. Para cadastrar conteúdo basta editar `cartas.js` e adicionar fotos em `fotos/`. `index.html`, `style.css` e `script.js` **não** precisam mudar por pessoa.

---

## 0. Atualização v0.4

### Arquivos modificados
| Arquivo | Alteração |
|---|---|
| `script.js` | `montarFoto` reescrita (sem espaço reservado); removidos `FOTO_AUSENTE` e o ícone de foto; novo `guardarHomenagem()` e ligação do botão. Validação de senha **intocada**. |
| `index.html` | Botão `#botao-guardar` ("Guardar minha homenagem") ao lado de "Voltar ao início", dentro de `.acoes-carta`. |
| `style.css` | Removido o CSS do espaço reservado; `.acoes-carta`; bloco `@media print` no final do arquivo. |
| `cartas.js`, `fotos/LEIA-ME.txt` | Apenas comentários de instrução atualizados. Senhas, textos e estrutura dos autores **não** foram alterados. |
| `RELATORIO_TECNICO.md` | Esta seção. |

### Omissão automática das fotografias
- Campo `foto` vazio: `montarFoto` devolve `null`; nenhum elemento é criado.
- Campo preenchido: a `<figure>` nasce com `hidden` (sem espaço) e só é exibida no evento `load` da imagem.
- Arquivo inexistente ou corrompido: no evento `error` a `<figure>` inteira é removida (moldura e legenda incluídas).
- Vale por homenagem; as demais cartas seguem normalmente. Para adicionar fotos no futuro basta preencher `foto` e colocar o arquivo em `fotos/`.

### Impressão / PDF
- O botão chama `window.print()`. Antes, o título da aba vira "Homenagem - Nome - 2026" (nome sugerido do PDF) e é restaurado no evento `afterprint`.
- O `@media print` em `style.css`: página A4 com margem de 12 mm; cores preservadas (`print-color-adjust: exact`); oculta tela de senha, botões, campo e `noscript`; desliga animações e a revelação ao rolar; abertura, cada homenagem e encerramento em páginas próprias; `break-inside: avoid` em cada homenagem e na foto; foto limitada a 95 mm de altura. A tela normal não muda.
- A senha nunca é desenhada na carta, portanto não vai ao PDF.

### Testes pontuais (Chromium headless, cópia de teste com uma foto de teste — nada foi adicionado ao projeto)
| # | Verificação | Resultado |
|---|---|---|
| 1 | Carta sem foto (homenagem 2) | OK: 0 figuras, nenhum espaço vazio |
| 2 | Carta com foto (homenagem 1) | OK: imagem exibida com a moldura atual |
| 3 | Arquivo inexistente (homenagem 3) | OK: figura removida, sem espaço |
| 4 | Botão guardar | OK: `window.print()` chamado uma vez (com `print` simulado) |
| 5 | PDF gerado | OK: 5 páginas A4 (abertura, 3 homenagens, encerramento), estilo creme/dourado preservado |
| 6 | Botões e senha no PDF | OK: ocultos |

### Limitações conhecidas
- Cabeçalhos e rodapés do navegador (data, endereço da página) são controlados por ele; a pessoa deve desmarcar "Cabeçalhos e rodapés" na janela de impressão. Não é possível desativar isso por CSS sem perder as margens de segurança.
- Homenagem mais longa que uma página A4 continua em nova página (pode ser dividida).
- Textos provisórios em `cartas.js` ainda citam "espaço reservado"; são textos provisórios e não foram alterados.
- Não testado em Safari/iOS, Firefox e impressoras reais. As fontes do Google precisam carregar; sem internet usa-se Georgia.
- Segurança continua demonstrativa (seção 13).

### Pendências para concluir o projeto
Textos dos demais homenageados, fotografias reais, nomes dos três estudantes (`PADRAO.assinaturas`), teste definitivo (incluindo impressão em outros navegadores) e segurança adequada para publicação.

---

## 1. O que mudou na v0.3

Antes (v0.2): cada pessoa tinha **uma** carta assinada pelos três estudantes.
Agora (v0.3): cada pessoa tem **três homenagens independentes**, uma escrita por cada integrante da equipe, todas na mesma página, empilhadas na vertical.

| Elemento | v0.2 | v0.3 |
|---|---|---|
| Dados da pessoa | `paragrafos`, `foto`, `fotoAlt`, `fotoLegenda` direto na pessoa | lista `homenagens` com **3 objetos** (cada um com `titulo`, `texto`, `foto`, `fotoAlt`, `fotoLegenda`, `autor`) |
| Página | uma folha | **folha de abertura** + **uma folha por homenagem** + **encerramento** |
| Assinatura | três nomes no final | **um autor por carta** (`PADRAO.assinaturas[0..2]` ou campo `autor`) |
| Foto | uma por pessoa | **uma por homenagem**, cada uma opcional |
| Senha da Adriana | `livros2026` e `livre2026` | somente `livros2026` |

Nada foi removido do que estava aprovado. A lógica de normalização/validação de senha **não foi alterada**.

## 2. Estrutura de pastas e arquivos

```
homenagem-professores/
├── index.html            Estrutura das duas telas (senha e carta)      [inalterado na v0.3]
├── style.css             Aparência e animações                          [seção da carta atualizada]
├── cartas.js             DADOS: senhas e conteúdo de cada pessoa        [estrutura nova: homenagens]
├── script.js             LÓGICA: validação, montagem, fotos, navegação  [montagem da carta atualizada]
├── fotos/
│   └── LEIA-ME.txt       Instruções; aqui entram as fotografias reais
└── RELATORIO_TECNICO.md  Este relatório
```

| Arquivo | Função | Edita por nova pessoa? |
|---|---|---|
| `index.html` | Tela de senha (`#tela-senha`) e contêiner vazio `#carta`. A carta **não existe no HTML**: o JavaScript a cria após a senha correta. Carrega `cartas.js` e depois `script.js` (ordem importa). | Não |
| `style.css` | Variáveis (`:root`), tela de senha, folhas, selo numerado, fotos, animações, responsividade, `prefers-reduced-motion`. | Não |
| `cartas.js` | `PADRAO` (valores comuns) e `CARTAS` (pessoas). É a **fronteira de dados**: em produção sai do navegador e vai para o servidor. | **Sim** |
| `script.js` | Normaliza senha, localiza a pessoa, monta a página, trata fotos, revelação ao rolar, erros e botão voltar. | Não |
| `fotos/` | Fotografias reais (opcionais). | **Sim** |

## 3. Estrutura exata de dados em `cartas.js`

```js
const PADRAO = {
  ano: 2026,
  assinaturas: ['Estudante 1', 'Estudante 2', 'Estudante 3'], // autor da homenagem 1, 2 e 3 (nesta ordem)
  fecho: 'Com gratidão,',                                       // linha antes do autor, em cada carta
  fraseFinal: 'Gratidão por fazer parte da nossa história.'     // aparece uma vez, no encerramento
};

const CARTAS = [
  {
    senha: 'livros2026',          // texto, ou lista ['a2026','b2026']; minúsculas; única no projeto
    nome: 'Adriana',
    funcao: 'Bibliotecária',
    saudacao: 'Querida professora',
    fraseAbertura: 'Frase de carinho logo após o nome.',
    homenagens: [
      { titulo: 'Homenagem 1', texto: ['…', '…'], foto: 'fotos/adriana_1.jpg', fotoAlt: '…' },
      { titulo: 'Homenagem 2', texto: ['…'],       foto: '',                    fotoAlt: ''  },
      { titulo: 'Homenagem 3', texto: ['…', '…'], foto: 'fotos/adriana_3.jpg', fotoAlt: '…' }
    ]
  }
];
```

**Campos da pessoa**

| Campo | Obrigatório | Descrição |
|---|---|---|
| `senha` | sim | Texto ou lista de textos. Maiúsculas/minúsculas e espaços nas pontas são ignorados. |
| `nome` | sim | Nome em destaque. |
| `funcao` | não | Aparece sob o nome. |
| `saudacao` | não | Linha pequena acima do nome. |
| `fraseAbertura` | não | Frase de carinho na folha de abertura. |
| `homenagens` | sim | Lista com as três homenagens. |
| `ano`, `assinaturas`, `fecho`, `fraseFinal` | não | Sobrescrevem `PADRAO` só para esta pessoa. |

**Campos de cada homenagem**

| Campo | Obrigatório | Descrição |
|---|---|---|
| `texto` | sim | Lista de parágrafos (cada item vira um parágrafo). Também aceita um único texto (string). |
| `titulo` | não | Se faltar, vira "Homenagem N" automaticamente. |
| `foto` | não | Caminho (`'fotos/adriana_1.jpg'`). Vazio (`''`) = sem foto → espaço reservado. |
| `fotoAlt` | não | Descrição para leitores de tela. Se faltar, o site gera uma. |
| `fotoLegenda` | não | Legenda sob a foto. |
| `autor` | não | Quem escreveu. Se faltar, usa `PADRAO.assinaturas` na ordem (1ª, 2ª, 3ª). |
| `fecho` | não | Sobrescreve a linha "Com gratidão," só nesta carta. |

## 4. Como cadastrar os três textos

Dentro de `homenagens`, troque o conteúdo de `texto` em cada objeto. **Cada item da lista é um parágrafo.** Cada estudante pode usar quantos parágrafos quiser; as três cartas não precisam ter a mesma estrutura.

```js
{
  titulo: 'Homenagem 1',
  texto: [
    'Professor Marcos, lembro da primeira aula em que o senhor explicou frações com pedaços de pizza.',
    'Foi ali que a matemática deixou de me assustar.',
    'Obrigado por acreditar em mim quando eu mesmo não acreditava.'
  ],
  foto: '',
  fotoAlt: ''
}
```

Cuidados de sintaxe: cada parágrafo entre aspas simples e separado por vírgula; se o texto tiver apóstrofo (`d'água`), use aspas duplas nesse parágrafo (`"copo d'água"`) ou escreva `d\'água`. Não use HTML no texto (ele aparece como texto puro).

## 5. Como inserir uma fotografia em cada carta

1. Salve a imagem em `fotos/` com nome sem acentos nem espaços, por exemplo `fotos/marcos_1.jpg`, `fotos/marcos_2.jpg`, `fotos/marcos_3.jpg` (JPG, 1200–1600 px de largura, abaixo de ~500 KB).
2. Em `cartas.js`, na homenagem correspondente:

```js
foto: 'fotos/marcos_1.jpg',
fotoAlt: 'Marcos com a estudante que escreveu esta homenagem',
fotoLegenda: 'Aula de campo, 2026'     // opcional
```

Cada homenagem tem sua foto **independente**. A foto mantém a proporção original (paisagem ou retrato; retratos são limitados a 75% da altura da tela), com moldura creme e filete dourado.

## 6. Como deixar uma fotografia opcional

Basta deixar o campo vazio (ou omiti-lo):

```js
foto: '',
fotoAlt: ''
```

Comportamento garantido (testado):
- **Campo vazio, omitido ou só com espaços:** aparece o espaço reservado "Espaço reservado para uma fotografia desta homenagem".
- **Caminho preenchido, mas arquivo inexistente ou corrompido:** o mesmo espaço reservado. **Nunca** aparece ícone de imagem quebrada nem erro.
- A imagem fica escondida até carregar de verdade.

Se preferir que, sem foto, a seção **desapareça** em vez de mostrar o espaço reservado, mude em `script.js`:

```js
const FOTO_AUSENTE = 'ocultar';   // padrão: 'reservar'
```

## 7. Como funciona a validação das senhas (inalterada)

Tudo passa por `buscarCarta(senha)` em `script.js`:

1. O formulário dispara `aoEnviar`. Campo vazio → "Digite a sua senha…".
2. `aoEnviar` desabilita o botão ("Verificando…") e chama `await buscarCarta(senha)`.
3. `buscarCarta` (versão local): espera 350 ms, monta uma vez um `Map` **senha normalizada → pessoa** (`indexarCartasDemo`), normaliza o que foi digitado (`trim` + `toLowerCase`) e consulta o `Map`.
4. `null` → mensagem amigável + animação `tremer`. Pessoa encontrada → `abrirCarta`.

Detalhes: usa-se `Map` para que `constructor`/`__proto__` nunca "encontrem" algo; a pessoa devolvida **não contém a senha**; `validarCartas()` escreve avisos no console (F12) ao abrir a página (senha repetida, `nome`/`homenagens`/`texto` faltando, quantidade de homenagens diferente de 3).

## 8. Como a página é montada

`abrirCarta` → `montarCarta`, que limpa `#carta` e acrescenta:

| Ordem | Função | Elementos principais | Dados |
|---|---|---|---|
| 1 | `montarAbertura` | `header.folha.folha-abertura` (nome, função, frase); recebe a animação de desdobrar aprovada | `saudacao`, `nome`, `funcao`, `fraseAbertura` |
| 2–4 | `normalizarHomenagem` + `montarHomenagem` (uma por item de `homenagens`) | `section.folha.folha-homenagem.folha-tom-N.bloco`: selo (I, II, III), `h3.folha-titulo`, foto, `.carta-texto`, `.folha-assinatura` | `titulo`, `texto`, `foto`, `fotoAlt`, `fotoLegenda`, `autor`, `fecho` |
| 5 | `montarEncerramento` | `footer.carta-encerramento.bloco`: frase final, divisor e ano | `fraseFinal`, `ano` |

As três folhas são **documentos distintos** (selo numerado próprio e três tons de papel muito próximos: creme, marfim e bege) dentro da mesma identidade (dourado, tipografia, bordas duplas). Os blocos (`.bloco`) aparecem suavemente ao entrar na tela (`IntersectionObserver`). Com `prefers-reduced-motion`, tudo aparece sem animação. Todo texto entra por `textContent`; SVGs vêm de constantes fixas no código.

A quantidade de homenagens **não é fixa em 3**: o código renderiza quantas existirem (selos I, II, III, IV…), mas o validador avisa se não forem 3.

## 9. Como cadastrar os próximos professores (modelo para copiar e colar)

Em `cartas.js`, acrescente uma vírgula depois do último `}` da lista `CARTAS` e cole:

```js
,{
  senha: 'girassol2026',
  nome: 'Marcos',
  funcao: 'Professor de Matemática',
  saudacao: 'Querido professor',
  fraseAbertura: 'Obrigado por transformar números em descobertas.',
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
}
```

**O que enviar para cadastrar alguém (por pessoa):** nome, função, tratamento (Querida professora / Querido professor), senha desejada, os 3 textos (com o nome de quem escreveu cada um) e até 3 fotos (opcionais). Depois de colar, abra a página, pressione F12 e confirme que o console **não** mostra avisos `[cartas.js]`.

Dicas de senha: fáceis de digitar no celular, sem acentos, sem ambiguidade entre `l`/`1`/`I` e `0`/`O`, impressas no cartão exatamente como cadastradas, **únicas** entre todas as pessoas (o validador avisa duplicatas). Para trocar a senha depois, altere só o campo `senha` (e o cartão físico).

Para trocar os nomes dos três estudantes (autores), edite **uma vez** `PADRAO.assinaturas`. Para o ano, `PADRAO.ano`.

## 10. Quais arquivos modificar para criar uma nova homenagem

| Arquivo | O que fazer |
|---|---|
| `cartas.js` | **Adicionar um bloco** de pessoa em `CARTAS` (senha, nome, função, textos). |
| `fotos/` | **Adicionar as fotografias** (opcional) com os nomes usados em `foto`. |
| `index.html`, `style.css`, `script.js` | **Nenhuma alteração.** |

## 11. Como manter o mesmo QR Code para todos

- O QR Code deve conter **apenas o endereço (URL) do site**. **Nunca** coloque senha no QR.
- Todos os cartões físicos imprimem o **mesmo QR**; muda apenas a senha escrita em cada cartão.
- Só gere o QR depois de definir a hospedagem **definitiva**; se o endereço mudar, os cartões impressos deixam de funcionar (solução: redirecionamento no endereço antigo).
- Teste com uma prova impressa pequena, em pelo menos dois celulares Android.

## 12. Como executar e testar localmente

**Simples (Windows):** extraia o zip, abra a pasta e dê dois cliques em `index.html`.

**Com servidor local (opcional):** na pasta do projeto, em um terminal:

```bash
py -m http.server 8000
```

Acesse `http://localhost:8000`. No celular (mesmo Wi-Fi): `http://IP-DO-COMPUTADOR:8000` (IP via `ipconfig`).

**Roteiro de teste manual (10 minutos):**
1. Digite uma senha errada → mensagem amigável e tremor.
2. Digite `livre2026` → também deve dar erro (senha removida).
3. Digite `livros2026` → abre a abertura e as **três** folhas, cada uma com seu texto.
4. Role a página: as folhas aparecem suavemente.
5. Sem fotos, cada carta mostra o espaço reservado (nenhuma imagem quebrada).
6. Salve imagens como `fotos/adriana_1.jpg` e `fotos/adriana_3.jpg` e atualize: aparecem nas cartas 1 e 3; a carta 2 (`foto: ''`) continua com o espaço reservado.
7. Clique em **Voltar ao início** → volta limpo, com o campo de senha vazio.
8. Repita no celular ou no modo celular do navegador (F12).
9. Abra o console (F12): não deve haver erros nem avisos `[cartas.js]`.

## 13. Segurança e publicação

### ⚠️ A versão atual NÃO tem segurança de produção

Tudo que o navegador recebe pode ser lido. Ao publicar `cartas.js` na internet, qualquer pessoa que abrir as ferramentas do navegador (F12) vê **todas as senhas e todas as cartas** e descobre os endereços das fotos. Um homenageado poderia ler as homenagens dos colegas.

### Opções

**A) Validação em servidor (recomendada).** O navegador envia a senha; o servidor responde **só** com os dados daquela pessoa.
- `CARTAS` fica no servidor, com senhas guardadas como **hash** (nunca em texto puro).
- Fotos só são entregues após validar a senha (ou com endereços longos e não adivinháveis).
- Limite de tentativas por IP.
- Em `script.js`, ativar o trecho `fetch('/api/carta', …)` já presente (comentado) em `buscarCarta` e apagar a parte local. O resto da interface **não muda**: o servidor deve devolver o mesmo formato (`nome`, `funcao`, `saudacao`, `fraseAbertura`, `homenagens`, e `ano`/`assinaturas`/`fecho`/`fraseFinal` já mesclados com os padrões).
- Remover `cartas.js` e a tag `<script src="cartas.js">` do `index.html`.

Esboço ilustrativo (**NÃO testado**):

```js
// api/carta.js  (função serverless; os dados ficam FORA da pasta pública)
import { createHash } from 'node:crypto';
import { PADRAO, CARTAS_POR_HASH } from './dados-privados.js'; // { '<sha256 da senha>': { ...pessoa sem senha } }

export default function handler(req, res) {
  const senha = String(req.body?.senha ?? '').trim().toLowerCase();
  const hash = createHash('sha256').update(senha).digest('hex');
  const pessoa = CARTAS_POR_HASH[hash];
  if (!pessoa) return res.status(401).json({ erro: 'senha' });
  res.status(200).json({ ...PADRAO, ...pessoa });
}
```

(Em produção prefira hash lento com sal, como bcrypt/argon2, e limite de tentativas.)

**B) Hospedagem estática com cartas criptografadas** (AES-GCM, chave derivada da senha com PBKDF2). Melhor que texto aberto, mas senhas fracas ainda podem ser adivinhadas offline; exige senhas longas e aleatórias. **Não implementado.**

**C) Publicar como está, só para teste curto**, assumindo que o conteúdo é visível. Não use com textos definitivos e fotos reais.

### Checklist antes de publicar
1. Definir hospedagem e endereço definitivo.
2. Escolher e implementar a opção de segurança (A ou B).
3. Trocar `Estudante 1/2/3` pelos nomes reais em `PADRAO.assinaturas`.
4. Cadastrar as 19 pessoas e revisar textos (ortografia, tratamento).
5. Otimizar fotos; definir `FOTO_AUSENTE`.
6. Senhas únicas e já impressas nos cartões.
7. Gerar e testar o QR Code.
8. Testar em celulares Android reais.

## Anexo A — Mapa rápido do `script.js`

| Função | O que faz |
|---|---|
| `normalizarSenha` | `trim` + minúsculas (inalterada). |
| `indexarCartasDemo` | Cria o `Map` senha → pessoa (inalterada). |
| `listaDeParagrafos` | Aceita `texto` como lista ou string; descarta itens vazios. |
| `validarCartas` | Avisos de cadastro no console. |
| `buscarCarta` | **Ponto de troca para o servidor**; devolve pessoa sem senha, ou `null` (inalterada). |
| `criar` / `criarSvg` | Criam elementos de forma segura. |
| `montarAbertura` | Folha de abertura. |
| `normalizarHomenagem` | Completa título, autor, fecho e foto de uma homenagem. |
| `montarFoto` | Foto de uma homenagem, com espaço reservado e sem imagem quebrada. |
| `montarHomenagem` | Uma folha completa (selo, título, foto, texto, assinatura). |
| `montarEncerramento` | Frase final e ano. |
| `montarCarta` | Orquestra a montagem. |
| `ativarRevelacao` / `pararRevelacao` | Revelação suave ao rolar. |
| `abrirCarta` / `voltarAoInicio` | Alternam telas e limpam o estado. |
| `mostrarErro` / `limparErro` / `aoEnviar` | Erro com tremor e envio do formulário (inalteradas). |

## Anexo B — Configurações rápidas

| Onde | Constante | Efeito |
|---|---|---|
| `script.js` | `FOTO_AUSENTE` | `'reservar'` (padrão) ou `'ocultar'` quando não há foto. |
| `script.js` | `ATRASO_SIMULADO_MS` | Tempo do "Verificando…" (simulação). |
| `cartas.js` | `PADRAO.ano` | Ano no encerramento. |
| `cartas.js` | `PADRAO.assinaturas` | Autores das homenagens 1, 2 e 3. |
| `style.css` | `:root` e `.folha-tom-1/2/3` | Cores, fontes e tons de papel. |

## Anexo C — Histórico de versões

| Versão | Conteúdo |
|---|---|
| v0.1 | Tela de senha e carta simples da Adriana (dados dentro do `script.js`). Aprovada. |
| v0.2 | Dados em `cartas.js`; carta com abertura, foto, texto e assinatura dos três; revelação ao rolar; validador; relatório. |
| v0.3 | Três homenagens independentes por pessoa (foto opcional própria, texto próprio, autor próprio); senha `livre2026` removida; textos provisórios; validação de cadastro ampliada; relatório atualizado. |

## Anexo D — Limitações e pendências

- **Sem segurança de produção** (item 13).
- **Textos da Adriana são provisórios** ("TEXTO PROVISÓRIO") até a equipe escrever os definitivos.
- **Nenhuma fotografia real** fornecida; as cartas mostram o espaço reservado até os arquivos existirem.
- **Nomes dos três estudantes** ainda são `Estudante 1/2/3`.
- **Apenas 1 das 19 pessoas** está cadastrada.
- **QR Code** ainda não gerado (depende do endereço definitivo).
- **Testes** feitos só em Chromium automatizado, com emulação de telas de 320 a 768 px. **Não** testado em aparelhos físicos, Firefox ou Safari.
- Fontes do Google exigem internet; sem ela aparece a fonte reserva (Georgia/serif).
- Em hospedagem real, arquivos de foto ausentes geram um aviso "404" no console do navegador; isso é esperado e invisível para o visitante.
- Hifenização automática (`hyphens: auto`) depende do navegador; se algum aparelho quebrar palavras de forma estranha, remova essas duas linhas em `.carta-texto p` no `style.css`.
- Página com textos longos nas três cartas ficará extensa; a revelação ao rolar ajuda, mas textos muito longos devem ser revisados com a equipe.
