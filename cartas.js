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
  assinaturas: ['Emanuel', 'José Lucas'],

  // Linha antes da assinatura de cada carta.
  fecho: 'Com carinho e gratidão,',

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
    senha: 'livros2026',
    nome: 'Adriana',
    funcao: 'Bibliotecária',
    saudacao: 'Querida professora',
    fraseAbertura: 'Com a senhora, a biblioteca virou lugar de acolhimento.',
    homenagens: [
      {
        autor: 'Emanuel',
        texto: [
          'Querida Adriana,',
          'Existem espaços que vão muito além de sua finalidade original. A biblioteca, por exemplo, não é apenas um lugar onde encontramos livros organizados em prateleiras, mas um ambiente capaz de despertar a imaginação, estimular a criatividade e nos apresentar novos mundos por meio da leitura. E acredito que sua presença contribuiu muito para que esse espaço ganhasse uma nova vida.',
          'Desde que tive a oportunidade de conhecê-la, percebi o quanto você é uma pessoa dedicada, atenciosa e comprometida com aquilo que faz. Sua maneira de organizar e conduzir as atividades da biblioteca demonstra que existe muito mais por trás desse trabalho do que simplesmente cuidar dos livros. Existe o desejo de fazer com que as pessoas se sintam acolhidas e descubram o quanto a literatura pode ser interessante.',
          'Uma das coisas que mais gosto de observar é essa dinâmica que você procura desenvolver, especialmente com as crianças. Por meio das atividades, das iniciativas e da maneira como apresenta o universo da leitura, você consegue despertar a curiosidade dos pequenos e mostrar que os livros podem ser verdadeiras portas para a imaginação. É muito bonito perceber como um mesmo espaço pode proporcionar tantas experiências diferentes.',
          'Acredito que a biblioteca ganhou uma nova cor com sua presença. Não necessariamente por causa de sua estrutura física, mas pela maneira como você faz esse ambiente acontecer. Afinal, uma biblioteca viva é aquela em que as pessoas encontram motivos para voltar, explorar histórias, descobrir novos conhecimentos e permitir que a imaginação vá além das paredes daquele lugar.',
          'Também admiro muito sua atenção e seu jeito de lidar com as pessoas. São características que fazem diferença no cotidiano e que demonstram o carinho colocado em cada atividade. Seu trabalho contribui não apenas para incentivar a leitura, mas também para construir uma relação mais próxima entre os estudantes e o universo da literatura.',
          'Adriana, obrigado por sua dedicação, pelo cuidado com a biblioteca e por ajudar a transformar esse espaço em um ambiente de descobertas. Que Deus continue abençoando sua vida, sua família e seu trabalho. Que você nunca perca essa disposição de incentivar a leitura, despertar a criatividade e mostrar que, muitas vezes, basta abrir um livro para descobrir um mundo inteiro.'
        ],
        foto: 'fotos/adriana_1.jpg',
        fotoAlt: 'Fotografia em homenagem a Adriana'
      },
      {
        autor: 'José Lucas',
        texto: [
          'À Tia Chá,',
          'Poucos lugares passam tanta sensação de acolhimento quanto a biblioteca quando a senhora está lá. A serenidade, a alegria e a gentileza da senhora aparecem logo no sorriso ao receber a gente, no incentivo constante para que participemos mais e na forma como a senhora sempre reconhece a minha participação ativa por lá.',
          'O que torna isso ainda mais admirável é ver como a senhora mantém esse jeito tão leve e dedicado mesmo enfrentando uma rotina pesada de desafios entre o trabalho, a faculdade e os estudos para concursos — sem nunca perder essas qualidades que fazem tão bem a quem está por perto.',
          'Quero agradecer sinceramente por todo o acolhimento que a senhora me dá, tanto no incentivo à leitura quanto nos conselhos e, sobretudo, pela nossa amizade. A senhora é uma pessoa maravilhosa, e eu sou muito grato por cada conversa e cada momento na biblioteca.',
          'Que a senhora nunca desista dos seus sonhos e continue seguindo com essa mesma dedicação no trabalho, na faculdade e nos estudos. Desejo à senhora um ótimo final de ano, com paz, força e muitas conquistas.'
        ],
        foto: 'fotos/adriana_2.jpeg',
        fotoAlt: 'Fotografia em homenagem a Adriana'
      }
    ]
  },

  {
    senha: 'cometa47',
    nome: 'Madison',
    funcao: 'Professor de Física',
    saudacao: 'Querido professor',
    fraseAbertura: 'Exigência e bom humor, na medida certa.',
    homenagens: [
      {
        autor: 'Emanuel',
        texto: [
          'Professor Madison,',
          'O senhor é um professor exímio! Apresenta diversas maneiras e modalidades de ensinar, sempre buscando formas de fazer com que seus alunos aprendam cada vez mais.',
          'Tive meu primeiro contato com o senhor no primeiro ano do Ensino Médio. Naquela época, muita gente dizia que o senhor era carrancudo, daqueles professores considerados chatos e difíceis de lidar. Mas, com o tempo, percebi que não era bem assim. O senhor cobra porque sabe que somos capazes de ir além, porque acredita que podemos ser mais e alcançar resultados melhores. Afinal, um dos maiores objetivos de um professor é justamente ver seus alunos crescerem e conquistarem seu espaço no mundo.',
          'Embora minhas notas em Física não tenham sido exatamente aquelas que eu gostaria de alcançar, reconheço e admiro muito seu jeito de ensinar. O senhor, inclusive, criou um site buscando aprimorar suas aulas e facilitar o aprendizado dos alunos. É muito interessante perceber como sua paixão pela tecnologia também se manifesta na educação.',
          'E não podemos esquecer que o senhor também sabe brincar! É da resenha, sabe descontrair e tornar os momentos mais leves, mas também reconhece a hora de seriedade. É esse equilíbrio que torna o senhor um professor tão especial.',
          'Que Deus continue abençoando sua vida, sua caminhada e, especialmente, sua família. Que Ele derrame muitas graças sobre todos vocês. Fico feliz por sua recuperação após a cirurgia e desejo que sua saúde continue sendo fortalecida.',
          'E, claro, ano que vem teremos a terceira temporada de Física! Prepare-se, porque vamos precisar revisar tudo, absolutamente tudo! Mas tenho fé em Deus Pai de que conseguiremos vencer mais essa etapa.',
          'Muito obrigado por todos os ensinamentos, pela dedicação e por acreditar no potencial de seus alunos.',
          'Nos vemos ano que vem, professor!'
        ],
        foto: 'fotos/madison_1.jpg',
        fotoAlt: 'Fotografia em homenagem a Madison'
      },
      {
        autor: 'José Lucas',
        texto: [
          'Ao professor Madison,',
          'Uma das coisas que mais me chamam a atenção no senhor é a capacidade de equilibrar a exigência e o compromisso com o aprendizado com uma descontração que torna suas aulas muito mais leves e agradáveis. Seja durante uma explicação, uma conversa com os alunos ou até mesmo em meio às brincadeiras, o senhor sempre consegue encontrar uma maneira de fazer todos nós rirmos, sem deixar de lado a responsabilidade e a dedicação necessárias na hora de ensinar.',
          'Algo que valorizo muito em sua atuação como professor é a disponibilidade e a preocupação genuína que demonstra com seus alunos. Sempre disposto a esclarecer dúvidas, orientar aqueles que encontram dificuldades e até mesmo ajudar a encontrar melhores caminhos para os estudos, o senhor demonstra que sua preocupação vai muito além da transmissão dos conteúdos. Uma característica do senhor que particularmente me marcou foi a maneira como sempre defendeu aqueles que tinham receio de fazer perguntas, mostrando que nenhuma dúvida deveria ser motivo de vergonha ou constrangimento. Afinal, aquilo que pode parecer simples para alguém pode representar uma dificuldade importante para outra pessoa. Uma das lições que aprendi com o senhor é que o maior erro não está em errar, mas em nunca perguntar, em não ter a coragem de levantar a mão e esclarecer aquilo que não compreendemos.',
          'Também reconheço e agradeço pela preocupação que o senhor demonstra com o desenvolvimento acadêmico de seus alunos. Mesmo diante das dificuldades que muitos enfrentaram ao longo do ano, o senhor sempre procurou encontrar maneiras de nos ajudar, mostrando toda a compreensão e disposição que tem em permitir que alcancemos resultados melhores. São atitudes como essas que demonstram o quanto o senhor se importa com a trajetória daqueles que ensina.',
          'Além de sua dedicação profissional, existe algo em sua personalidade que considero particularmente especial: a segurança e a confiança que consegue transmitir. Mesmo não sendo alguém que costuma conversar tanto com o senhor, reconheço sua presença como a de uma pessoa com quem podemos contar, alguém que sabe orientar, ouvir e oferecer apoio quando necessário, assim como também consegue nos fazer rir com seu bom humor e sua descontração. Acredito que essa é uma qualidade que torna sua presença na escola ainda mais significativa.',
          'Por tudo isso, gostaria de agradecer por sua dedicação, pelas orientações, pela preocupação e, é claro, por todas as brincadeiras, conversas e momentos de descontração que também fizeram parte deste ano. Muito obrigado, professor, por tornar o aprendizado de Física uma experiência que vai além dos conteúdos ensinados e por demonstrar, por meio de suas atitudes, o verdadeiro compromisso com seus alunos.',
          'Desejo ao senhor um ótimo Natal e um final de ano repleto de paz, tranquilidade e felicidade. Que continue sendo essa pessoa tão especial, mantendo sempre esse bom humor, essa dedicação e, naturalmente, sua inseparável caneca de café.'
        ],
        foto: 'fotos/madison_2.jpeg',
        fotoAlt: 'Fotografia em homenagem a Madison'
      }
    ]
  },

  {
    senha: 'bussola83',
    nome: 'Tiago Nascimento',
    funcao: 'Professor de Matemática',
    saudacao: 'Querido professor',
    fraseAbertura: 'Quem tem vontade de aprender encontra no senhor um incentivo.',
    homenagens: [
      {
        autor: 'Emanuel',
        texto: [
          'Professor Tiago,',
          'O senhor nos acompanha desde o oitavo ano, embora, durante o nono, tenhamos seguido caminhos diferentes por um período, quando ficamos com o professor Alisson. Mas, ao longo dessa trajetória, pude conhecer melhor seu jeito de ensinar e perceber o quanto suas aulas podem ser inspiradoras.',
          'Uma das coisas que mais admiro no senhor é a maneira como apresenta a Matemática aos alunos. Seu jeito de ensinar é convidativo, descontraído e, ao mesmo tempo, capaz de despertar a curiosidade de quem está disposto a aprender. Sei que nem todos possuem a mesma afinidade com sua metodologia, mas, particularmente, gosto muito das suas aulas. Antes, eu me identificava muito mais com a área de Linguagens, mas algumas de suas aulas fizeram com que eu olhasse para as Ciências Exatas de outra maneira. Tanto que comecei a considerar a possibilidade de cursar uma licenciatura nessa área no futuro. E isso é algo pelo qual sou muito grato!',
          'Também admiro a sua história. Em alguns momentos, quando compartilha um pouco da sua trajetória de vida, percebemos que o caminho até aqui não foi necessariamente fácil. Suas experiências mostram que estamos sempre em construção e que nunca é tarde para buscar novos conhecimentos e novos horizontes. Afinal, o senhor mesmo continua buscando crescer academicamente e profissionalmente. E, convenhamos, com essa altura toda, parece até um titã da Matemática!',
          'Outra característica que considero muito interessante é a maneira como conduz suas aulas. O senhor sabe que não pode obrigar ninguém a prestar atenção, mas, quando percebe um aluno demonstrando interesse e vontade de aprender, procura aproveitar aquela oportunidade. É como se identificasse uma pequena fagulha de curiosidade e acrescentasse lenha ao fogo para que ela pudesse crescer. Um exemplo disso são os momentos em que o senhor se dispõe a analisar questões, esclarecer dúvidas e acompanhar mais de perto aqueles que desejam aprofundar seus conhecimentos. Essa disposição faz toda a diferença!',
          'Além disso, suas tentativas de diversificar as atividades tornam as aulas ainda mais interessantes. As avaliações, os trabalhos, os testes e até mesmo as propostas mais lúdicas demonstram uma preocupação em não limitar o aprendizado a uma única forma. Não poderia deixar de recordar também o Graça Experience, quando eu e Ana tivemos a oportunidade de auxiliá-lo na oficina de Matemática. Lembro-me de que o senhor estava praticamente sozinho naquela missão e resolvemos dar uma força! Foi uma tarde muito agradável, na qual pude compartilhar um pouco dos meus conhecimentos e participar de uma experiência diferente dentro da escola. Guardo essa lembrança com muito carinho.',
          'Professor, existe uma ideia presente naquele poema em que o eu lírico se compara a uma colcha de retalhos: somos formados por pequenos pedaços das pessoas que passam por nossas vidas. Cada encontro, cada ensinamento e cada experiência acabam deixando alguma marca em quem nos tornamos. E, nessa construção, o senhor também tem sua contribuição. Agradeço por ser uma influência positiva, por despertar em mim o interesse por uma área que antes parecia tão distante e por demonstrar que um professor pode inspirar seus alunos a enxergarem possibilidades que talvez nunca tivessem considerado.',
          'Que Deus continue abençoando sua vida, sua família e seus projetos. Que o senhor siga crescendo, aprendendo e compartilhando seus conhecimentos com tantas outras pessoas. Espero que nunca perca essa disposição de incentivar quem demonstra vontade de aprender, pois, às vezes, uma simples oportunidade oferecida por um professor pode mudar a maneira como um aluno enxerga seu próprio futuro.',
          'Muito obrigado por todos os ensinamentos, pela dedicação e por essa influência tão positiva em minha trajetória!'
        ],
        foto: 'fotos/tiago_1.jpg',
        fotoAlt: 'Fotografia em homenagem a Tiago Nascimento'
      },
      {
        autor: 'José Lucas',
        texto: [
          'Ao professor Thiago Nascimento,',
          'Ao longo deste ano, tive novamente a oportunidade de aprender não apenas Matemática com o senhor, mas também de conhecer e reconhecer algumas das qualidades que fazem de sua atuação como professor algo tão especial.',
          'Uma das características que mais admiro no senhor é sua constante disposição em ajudar. Seja ao esclarecer uma dúvida, oferecer uma orientação ou simplesmente perguntar se compreendi determinado conteúdo, o senhor sempre demonstra uma preocupação genuína com meu aprendizado. Admiro também a dedicação que o senhor demonstra ao sempre oferecer ajuda, perguntar se há alguma dúvida e, principalmente, estimular-nos a continuar estudando, praticando e realizando exercícios. Sua maneira de incentivar seus alunos, mesmo diante das dificuldades, é algo que considero muito valioso.',
          'Além do conhecimento transmitido em sala de aula, levo comigo o incentivo que o senhor sempre procurou me oferecer. Em momentos nos quais me faltava confiança ou até mesmo ânimo, suas palavras e atitudes serviram como motivação para continuar tentando. Acredito que um bom professor não é apenas aquele que ensina uma disciplina, mas também aquele que consegue despertar em seus alunos a vontade de superar suas próprias dificuldades. E essa é uma qualidade que reconheço no senhor.',
          'Por isso, gostaria de deixar registrado meu sincero agradecimento. Muito obrigado, professor, por todo o conhecimento que compartilha com tanta dedicação, carinho e compreensão. Espero que tudo isso demonstre ao senhor o quão fundamental foi e continuará sendo em minha vida como estudante.',
          'Desejo ao senhor um ótimo Natal e um final de ano repleto de tranquilidade e paz. Espero que tenha disposição para me aturar por mais um ano!'
        ],
        foto: 'fotos/tiago_2.jpeg',
        fotoAlt: 'Fotografia em homenagem a Tiago Nascimento'
      }
    ]
  },

  {
    senha: 'farol29',
    nome: 'Zaqueu',
    funcao: 'Coordenador',
    saudacao: 'Prezado coordenador',
    fraseAbertura: 'Sua dedicação ajuda a nossa escola a seguir em frente.',
    homenagens: [
      {
        autor: 'Emanuel',
        texto: [
          'Prezado coordenador Zaqueu,',
          'Embora não tenhamos tido tantas oportunidades de convivência, ao longo desses anos pude observar algumas características que considero muito importantes em sua atuação. Uma delas é sua capacidade de reconhecer o potencial dos alunos e buscar maneiras de incentivá-los a se desenvolver.',
          'Sua presença na escola transmite uma autoridade muito particular. Basta chegar à sala para que os alunos percebam que é hora de colocar as coisas em ordem! Os celulares são guardados, as conversas diminuem e até aquela bagunça habitual dá uma trégua. Mas acredito que isso não seja simplesmente uma questão de impor respeito, e sim de demonstrar responsabilidade e compreender a importância da função que exerce. Afinal, existe uma diferença muito grande entre ser autoritário e saber exercer sua autoridade.',
          'Também é impossível deixar de reconhecer sua dedicação à escola. Por trás de tantos projetos, organizações e atividades, existe um trabalho que muitas vezes não aparece para todos, mas que é fundamental para que a instituição continue funcionando. O senhor desempenha um papel muito importante nessa construção, contribuindo com ideias, organização e iniciativas que ajudam a escola a seguir em frente.',
          'Recordo também da proposta de organização de planos de estudo, oferecendo aos alunos a oportunidade de desenvolverem uma rotina mais organizada e assumirem maior responsabilidade pelo próprio aprendizado. É uma iniciativa interessante justamente porque não se trata de impor um caminho, mas de apresentar uma possibilidade e permitir que cada estudante escolha aproveitá-la.',
          'Professor Zaqueu, que Deus continue abençoando sua vida, sua família e seu trabalho. Que nunca lhe faltem sabedoria, disposição e discernimento para continuar conduzindo tantos projetos e contribuindo para o crescimento de nossa comunidade escolar.',
          'Muito obrigado por sua dedicação, por suas iniciativas e por todo o trabalho realizado em prol da nossa escola.'
        ],
        foto: 'fotos/zaqueu_1.jpg',
        fotoAlt: 'Fotografia em homenagem a Zaqueu'
      }
    ]
  },

  {
    senha: 'orquidea64',
    nome: 'Gleice',
    funcao: 'Professora de Biologia',
    saudacao: 'Querida professora',
    fraseAbertura: 'Suas aulas têm conhecimento, alegria e proximidade.',
    homenagens: [
      {
        autor: 'Emanuel',
        texto: [
          'Professora Gleice,',
          'Tive o prazer de conhecê-la no primeiro ano do Ensino Médio e, desde então, pude acompanhar um pouco do seu trabalho e conhecer melhor sua maneira de ensinar. Embora tenha seu jeitinho um pouco apressado, não posso deixar de reconhecer a excelente professora que a senhora é!',
          'Biologia, convenhamos, não é uma matéria tão simples. Para quem não está familiarizado com seus termos e conceitos, pode parecer um universo bastante complicado. Entretanto, a senhora consegue apresentar os conteúdos de uma maneira que facilita a compreensão dos alunos, desempenhando sua função com muita dedicação e competência.',
          'Durante esses dois anos em que tive aulas com a senhora, passei a apreciar ainda mais essa disciplina. Sempre procurei prestar atenção às suas explicações, porque Biologia é realmente fascinante! Mesmo não pretendendo seguir profissionalmente por essa área, reconheço o quanto ela é interessante e importante. E muito disso vem da maneira como a senhora conduz suas aulas.',
          'Lembro-me dos conteúdos que estudamos, desde os sistemas do corpo humano e as características dos animais até assuntos como fotossíntese, quimiossíntese, vitaminas e bioquímica. Eram aulas que davam gosto de acompanhar! A cada novo conteúdo, surgia uma oportunidade de compreender melhor o funcionamento da vida e perceber a complexidade de tudo aquilo que nos cerca. São conhecimentos que, certamente, levarei comigo.',
          'Além da sua maneira de ensinar, também admiro sua forma de se relacionar com os alunos. A senhora consegue manter aquele ambiente de aprendizado sem deixar de lado os momentos de descontração. Conversa, brinca, participa da resenha e torna a convivência muito mais agradável. Afinal, uma boa aula não é feita apenas de conteúdos e explicações, mas também das relações que construímos durante esse processo.',
          'Professora, desejo que Deus continue abençoando abundantemente sua vida, sua família e sua caminhada. Que nunca lhe faltem saúde, felicidade, sabedoria e motivos para continuar exercendo essa profissão tão importante. Que a senhora siga sendo essa pessoa alegre, dedicada e especial, capaz de despertar nos alunos o interesse por conhecimentos que vão muito além da sala de aula.',
          'Muito obrigado por esses dois anos de ensinamentos, pelas aulas tão interessantes e por contribuir para minha formação. Mesmo que eu não siga os caminhos da Biologia, certamente levarei comigo um pouco de tudo aquilo que aprendi com a senhora.'
        ],
        foto: 'fotos/gleice_1.jpg',
        fotoAlt: 'Fotografia em homenagem a Gleice'
      },
      {
        autor: 'José Lucas',
        texto: [
          'À professora Gleice,',
          'Desde que tive a oportunidade de conhecê-la, uma das coisas que mais me marcaram foi a maneira tão especial com que a senhora desenvolve suas aulas e interage com seus alunos. Sua personalidade descontraída, extrovertida e carinhosa faz com que as aulas de Biologia sejam muito mais do que momentos dedicados ao aprendizado de uma disciplina.',
          'Aprecio muito a forma como a senhora consegue transformar uma explicação em um momento de aprendizado leve e agradável. Seja por meio de uma brincadeira, de uma conversa descontraída ou até mesmo de alguma situação engraçada de sua própria vida, a senhora sempre encontra uma maneira de envolver os alunos e tornar o conteúdo mais próximo de nossa realidade. E, mesmo em meio a tantas conversas e risadas, nunca deixa de demonstrar sua dedicação em ensinar e fazer com que todos compreendam aquilo que está sendo explicado.',
          'Por mais que tudo isso seja incrível, o que mais merece reconhecimento é a forma como a senhora constrói uma relação de proximidade com seus alunos. Em diversos momentos, a senhora não se limita a ocupar o papel de professora, mas também demonstra a atenção, o carinho e a espontaneidade de alguém que realmente gosta de estar conosco. É muito especial poder conversar com uma professora que nos trata com tanta naturalidade, como pessoas com quem construiu uma relação de amizade, sem que isso diminua em nada seu compromisso e sua responsabilidade com o ensino.',
          'Por tudo isso, gostaria de agradecer por sua dedicação, por sua companhia e por todos os momentos de aprendizado, conversas e descontração que fizeram parte deste ano. Muito obrigado por não ser apenas uma professora preocupada em transmitir conhecimentos, mas também alguém que consegue tornar a experiência escolar mais leve, acolhedora e especial.',
          'Desejo à senhora um ótimo Natal e um final de ano repleto de paz, tranquilidade e felicidade. Que nunca lhe faltem motivos para continuar exercendo sua profissão com essa alegria e esse carinho que tanto a caracterizam.'
        ],
        foto: 'fotos/gleice_2.jpeg',
        fotoAlt: 'Fotografia em homenagem a Gleice'
      }
    ]
  },

  {
    senha: 'horizonte52',
    nome: 'Iraquitan Rodrigues',
    funcao: 'Professor de Redação e Ensino Religioso',
    saudacao: 'Querido professor',
    fraseAbertura: 'Seus ensinamentos vão muito além da sala de aula.',
    homenagens: [
      {
        autor: 'Emanuel',
        texto: [
          'Professor Iraquitan,',
          'Nossa trajetória juntos começou ainda no sexto ano, quando entrei nesta escola. Desde então, tive a oportunidade de acompanhar seu trabalho em diferentes disciplinas e conhecer um pouco mais da pessoa e do educador que o senhor é. Ao longo desses anos, percebi que sua missão vai muito além de transmitir conhecimentos: o senhor procura formar pessoas, contribuir para o crescimento dos alunos e ajudá-los a enxergar o mundo de outras maneiras.',
          'Lembro-me dos nossos primeiros anos, quando o senhor era nosso professor de Língua Portuguesa. Do sexto ao oitavo ano, tivemos a oportunidade de aprender com suas aulas, embora, convenhamos, às vezes aparecesse aquele soninho característico de algumas manhãs! Mas aqueles que se dedicavam a acompanhar suas explicações conseguiam perceber seu jeito próprio de ensinar. E, com o passar do tempo, nossa convivência foi sendo marcada por diferentes experiências e aprendizados.',
          'Também não poderia deixar de mencionar sua presença nos momentos religiosos da escola. Sendo uma instituição confessional católica, temos diversas ocasiões de oração e celebração, e o senhor está frequentemente presente, contribuindo com seus conhecimentos, sua voz e seu violão. Sua devoção e seu compromisso com a fé são características que admiro muito. Quando assume a palavra em uma palestra ou reflexão, consegue transmitir sua mensagem com uma propriedade admirável. São momentos em que percebemos o quanto a fé também pode ser instrumento de transformação e inspiração na vida das pessoas.',
          'Outra grande surpresa foi tê-lo como professor de Artes! Confesso que foi algo inesperado, mas o senhor conseguiu conduzir essa experiência de maneira muito interessante. Suas aulas tinham um caráter bastante lúdico, proporcionando momentos diferentes de aprendizado e mostrando que a educação pode acontecer por diversos caminhos.',
          'Neste ano, tivemos novamente a oportunidade de aprender com o senhor, agora nas disciplinas de Redação e Ensino Religioso. Em Redação, pude aproveitar muito dos conhecimentos que já havia construído nas aulas de Língua Portuguesa. Já em Ensino Religioso, encontrei uma proposta diferente: o senhor gostava de apresentar conceitos, trazer pensadores e provocar reflexões sobre questões importantes da vida humana. Não se tratava simplesmente de estudar conteúdos, mas de pensar, questionar e construir nosso próprio entendimento. Essa maneira de ensinar tornou as aulas muito especiais.',
          'Professor, existe algo que gostaria de destacar de maneira particular: o senhor foi uma das pessoas que me fizeram enxergar a beleza da docência. Por meio de suas aulas, conversas e da maneira como se relaciona com os alunos, pude perceber que ser professor não significa apenas dominar uma disciplina e transmiti-la, mas também deixar marcas, inspirar pessoas e participar de sua formação. Sua influência teve um papel importante na minha decisão de considerar a licenciatura como caminho para o futuro. E sou muito grato por isso!',
          'Talvez nossos caminhos não se cruzem novamente dentro de uma sala de aula no próximo ano, mas espero que ainda possamos nos encontrar pelos corredores da escola e, quem sabe, em outros caminhos da vida. Afinal, algumas pessoas passam por nossa trajetória deixando ensinamentos que não ficam limitados ao período em que estivemos com elas.',
          'Que Deus continue derramando muitas bênçãos sobre sua vida, sua família e sua missão. Que Nossa Senhora o acompanhe e que o Espírito Santo continue iluminando suas palavras, suas reflexões e seu trabalho. Que o senhor nunca perca essa disposição de ensinar, evangelizar e contribuir para a formação de tantas pessoas.',
          'Muito obrigado por todos esses anos de ensinamentos, pelas conversas, pelas experiências compartilhadas e, principalmente, por ter me ajudado a descobrir a beleza de ser professor. Levarei comigo uma parte de tudo aquilo que aprendi com o senhor.'
        ],
        foto: 'fotos/iraquitan_1.jpg',
        fotoAlt: 'Fotografia em homenagem a Iraquitan Rodrigues'
      },
      {
        autor: 'José Lucas',
        texto: [
          'Ao professor Iraquitan,',
          'O senhor carrega uma presença muito própria na sala de aula, unindo uma tranquilidade e uma animação que se equilibram de um jeito raro, sempre acompanhadas de bom humor e de um respeito profundo pelas pessoas, pelas religiões e pelas diferentes formas de pensar. Há algo de naturalmente culto no seu jeito de falar, no seu repertório cultural, religioso e pedagógico, o que desperta admiração e respeito logo de cara.',
          'Na sua disciplina de Religião, o senhor sempre me incentiva e incentiva os outros a ter respeito às crenças e nos faz refletir bastante sobre todas as formas de visão de mundo. Na disciplina de Redação, além de sempre trazer repertórios, o senhor nos faz pensar em como usar esses repertórios. Ao mesmo tempo, o senhor sempre fala de alguma curiosidade que leva a conversa para um caminho às vezes paralelo, mas que acabam sendo conversas que enriquecem o cotidiano e tiram um pouco da dinâmica de sempre aprender apenas assuntos.',
          'Gostaria de agradecer sinceramente por este ano de tanta reflexão, de tanto ensinamento e também pelo respeito do senhor com as distintas visões de mundo e conosco — comigo e com qualquer um que seja seu aluno. Muito obrigado, professor, por todas as suas aulas, por todas as nossas conversas coletivas e por sempre transmitir com tanta naturalidade a sua calma, toda a sua cultura de mundo e o seu respeito que marcam tanto a sua atuação como profissional.',
          'Desejo ao senhor um ótimo Natal e um final de ano repleto de paz, tranquilidade e felicidade. Que o senhor continue inspirando os alunos com o seu conhecimento, o seu bom humor e a sua serenidade.'
        ],
        foto: 'fotos/iraquitan_2.jpeg',
        fotoAlt: 'Fotografia em homenagem a Iraquitan Rodrigues'
      }
    ]
  },

  {
    senha: 'melodia38',
    nome: 'Thallysson Douglas',
    funcao: 'Professor de Ensino Religioso',
    saudacao: 'Querido professor',
    fraseAbertura: 'Sua presença deixou marcas em nossa caminhada.',
    homenagens: [
      {
        autor: 'Emanuel',
        texto: [
          'Professor Thallysson,',
          'Nossa trajetória juntos começou ainda no sexto ano, quando tive a oportunidade de conhecê-lo como professor de Ensino Religioso. Desde então, até o primeiro ano do Ensino Médio, pude acompanhar seu trabalho e perceber o quanto sua presença foi significativa durante nossa caminhada escolar.',
          'Uma das características que mais admiro no senhor é sua maneira de se relacionar com os alunos. O senhor não chega à sala simplesmente para apresentar um conteúdo e cumprir sua obrigação. Pelo contrário, procura conversar com cada um, saber como estão e estabelecer uma relação de proximidade. É como se construísse uma rede de amizades e boas conexões com seus alunos, fazendo com que todos se sintam acolhidos e lembrados. E isso é muito importante, pois demonstra que a educação também acontece por meio das relações humanas.',
          'O senhor é uma pessoa muito comunicativa, inteligente e carismática. Consegue transformar momentos simples em oportunidades de diálogo e aproximação. Claro que existe um pequeno desafio: suas aulas acontecem justamente na sétima aula, quando boa parte da turma já está pensando no lanche e o estômago começa a reclamar! Mas, mesmo nesse horário, quem se dispõe a prestar atenção consegue perceber a qualidade do seu trabalho e a maneira especial como conduz suas aulas.',
          'Também gostaria de destacar algo que vai além da sala de aula e que tem um significado muito particular para mim: sua relação com a música. Sendo também um católico atuante e participando das celebrações litúrgicas como músico, o senhor acabou despertando em mim uma admiração muito grande pelo instrumento que toca. Lembro-me de vê-lo diante do teclado, conduzindo os momentos musicais, e pensar comigo mesmo: "Poxa, eu quero tocar assim também!". Foi observando o senhor que comecei a enxergar a beleza de ser tecladista. Hoje, olhando para minha própria caminhada musical, reconheço que sua influência teve um papel importante nesse despertar.',
          'É muito interessante perceber como uma pessoa pode influenciar outra sem necessariamente ter essa intenção. Às vezes, um gesto, uma habilidade ou simplesmente a maneira como alguém exerce aquilo de que gosta acaba despertando nos outros uma vontade de seguir pelo mesmo caminho. E foi justamente isso que aconteceu comigo. Por isso, além dos ensinamentos transmitidos em sala, agradeço também por essa inspiração musical que levo comigo.',
          'Professor, espero que o senhor tenha consciência de que sua presença faz diferença na vida dos alunos. A maneira como conversa, acolhe, ensina e compartilha suas experiências contribui para que a escola seja muito mais do que um espaço de transmissão de conteúdos. É também um ambiente de construção de amizades, descobertas e memórias que levaremos para além dos anos escolares.',
          'Que Deus continue abençoando abundantemente sua vida, sua família e sua missão. Que Nossa Senhora o acompanhe e que o Espírito Santo ilumine sempre seus passos. Que o senhor continue sendo essa pessoa alegre, acolhedora e dedicada, levando seus conhecimentos e sua música a todos aqueles que tiverem a oportunidade de cruzar seu caminho.',
          'Muito obrigado por todos esses anos de ensinamentos, pelas conversas, pela amizade e, especialmente, por ter despertado em mim o interesse pela música. Espero que possamos continuar compartilhando muitos outros momentos e aprendizados no próximo ano!'
        ],
        foto: 'fotos/thallysson_1.jpg',
        fotoAlt: 'Fotografia em homenagem a Thallysson Douglas'
      },
      {
        autor: 'José Lucas',
        texto: [
          'Ao professor Thallysson,',
          'O senhor se destaca pelo respeito profundo às diferentes visões de mundo, unindo isso a um senso de humor muito presente no dia a dia. Há momentos em que o senhor assume um tom sério e exige atenção para falar de algo importante, enquanto nas horas de brincadeira a postura fica mais leve e descontraída, sempre com espaço para uma boa piada.',
          'Ao longo deste ano — e somando toda a trajetória que já construímos juntos nos anos anteriores —, o senhor deixou marcas que vão muito além de uma única disciplina. O conjunto de ensinamentos que o senhor compartilhou, englobando Projeto de Vida, Religião e tantas outras lições de vida, teve um peso real na minha caminhada e ajudou a abrir um leque de esperança e oportunidade com minha família, minhas relações sociais e outros aspectos da minha vida.',
          'Quero agradecer sinceramente por todas as aulas dadas neste ano, por essa história construída ao longo do tempo e por cada lição de vida transmitida. Muito obrigado, professor, pela paciência, pelas risadas e por todo o repertório humano e formativo que o senhor dividiu comigo.',
          'Desejo ao senhor um ótimo final de ano, repleto de paz, tranquilidade e novas conquistas. Que o senhor continue exercendo seu trabalho com essa mesma entrega e esse olhar que abre caminhos.'
        ],
        foto: 'fotos/thallysson_2.jpeg',
        fotoAlt: 'Fotografia em homenagem a Thallysson Douglas'
      }
    ]
  },

  {
    senha: 'girassol71',
    nome: 'Thatiane',
    funcao: 'Professora de Gramática e Redação',
    saudacao: 'Querida professora',
    fraseAbertura: 'Seu jeito leve aproxima e acolhe.',
    homenagens: [
      {
        autor: 'Emanuel',
        texto: [
          'Professora Thatiane,',
          'Conheci você no 9º ano, se não me falha a memória, quando tive a oportunidade de estudar Gramática e Redação com você. Desde então, pude conhecer um pouco do seu jeito de ensinar e, principalmente, da maneira como você se relaciona com os alunos.',
          'Uma das coisas que mais admiro em você é a forma atenciosa com que trata a turma. Você procura se aproximar dos estudantes, conversar e criar uma conexão com eles. Gosto especialmente dessa sua maneira mais descontraída e extrovertida de conduzir as aulas, buscando se aproximar da realidade dos alunos e estabelecer uma relação que vai além da simples transmissão de conteúdo.',
          'Sei que cada professor tem seu próprio jeito de ensinar e que nem todos os alunos enxergam isso da mesma maneira. Mas acredito que essa sua disposição para se aproximar da turma é algo muito positivo. Afinal, não é apenas sobre ensinar uma matéria, mas também sobre conseguir criar um ambiente em que os estudantes se sintam à vontade para participar e aprender.',
          'Nas aulas, você apresenta as questões, explica os conteúdos e procura fazer com que a turma compreenda aquilo que está sendo trabalhado. Essa dedicação, somada ao seu jeito jovem e comunicativo, torna sua presença marcante na sala de aula.',
          'Talvez eu não tenha tantas histórias para contar ou tantas palavras para descrever nossa convivência, mas isso não diminui a importância de deixar registrado meu agradecimento. Obrigado por cada aula, pela atenção e pela maneira como você procura se aproximar dos seus alunos.',
          'Que Deus continue abençoando sua caminhada, sua vida profissional e sua família. Que você conserve essa alegria e essa disposição de ensinar, e que nunca lhe faltem motivos para continuar fazendo a diferença na vida dos estudantes.'
        ],
        foto: 'fotos/thatiane_1.jpg',
        fotoAlt: 'Fotografia em homenagem a Thatiane'
      },
      {
        autor: 'José Lucas',
        texto: [
          'À professora Thatiana,',
          'É muito fácil se sentir à vontade perto da senhora. A alegria, o bom humor, o jeito extrovertido e a naturalidade com que a senhora conversa com todo mundo criam um clima leve e acolhedor, sem qualquer barreira ou artificialidade.',
          'O que também chama muita atenção é a paixão da senhora em ensinar, a vontade de explicar cada assunto e o cuidado constante de perguntar se alguém ficou com dúvida. Essa dedicação, junto com a proximidade que construímos ao longo deste ano, torna o aprendizado muito mais próximo e humano.',
          'Quero agradecer sinceramente por todas as conversas deste ano, pelo jeito leve de dialogar comigo e com a turma, pela nossa proximidade e por ter a senhora como professora — algo que considero uma sorte muito grande. Muito obrigado pela entrega em cada aula e por fazer o dia a dia na escola ser tão agradável.',
          'Desejo à senhora um ótimo final de ano, repleto de paz, alegria e bons momentos. Que a senhora continue brilhando com essa energia leve e essa paixão pelo que faz.'
        ],
        foto: 'fotos/thatiane_2.jpeg',
        fotoAlt: 'Fotografia em homenagem a Thatiane'
      }
    ]
  },

  {
    senha: 'coruja95',
    nome: 'Mário',
    funcao: 'Professor de Filosofia e Sociologia',
    saudacao: 'Querido professor',
    fraseAbertura: 'Obrigado por nos ensinar a pensar e a dialogar.',
    homenagens: [
      {
        autor: 'Emanuel',
        texto: [
          'Professor Mário,',
          'Ao longo da minha trajetória na escola, tive a oportunidade de conhecer seu trabalho em diferentes disciplinas. No primeiro ano, você foi meu professor de Geografia e, atualmente, tenho a oportunidade de aprender com você nas aulas de Filosofia e Sociologia. E posso dizer que sua maneira de ensinar e de se relacionar com os alunos é algo que merece ser destacado.',
          'Uma das características que mais admiro em você é essa facilidade de se aproximar dos estudantes. Você consegue estabelecer uma relação de confiança, dando liberdade para que a gente converse, compartilhe nossas experiências e até procure você quando precisa de uma palavra de apoio. Às vezes, uma conversa e um conselho na hora certa fazem bastante diferença, e considero muito positiva essa sua disposição de ouvir e acolher os alunos.',
          'Nas aulas, você procura trabalhar os conteúdos de maneira que consigamos compreendê-los. Aquilo que é apresentado durante as explicações aparece nas avaliações, que exigem principalmente interpretação e reflexão. Além disso, os mapas mentais e as atividades ajudam a organizar as ideias e a fixar o conhecimento. Filosofia e Sociologia são disciplinas que nos convidam a pensar, questionar e enxergar a sociedade de diferentes maneiras, e acredito que sua metodologia contribui para esse processo.',
          'Uma experiência que merece destaque foi o júri simulado realizado neste semestre. Foi muito interessante participar de uma atividade que nos permitiu sair um pouco da rotina tradicional das aulas e colocar em prática habilidades que são importantes dentro e fora da escola. Tivemos a oportunidade de exercitar a argumentação, a comunicação, o pensamento crítico e até a capacidade de ouvir opiniões diferentes das nossas. São aquelas habilidades que hoje conhecemos como soft skills, e poder desenvolvê-las de uma maneira tão prática tornou a experiência ainda mais especial.',
          'Acredito que atividades assim mostram que a escola não deve se limitar à transmissão de conteúdos ou à preparação para avaliações. Ela também precisa nos preparar para situações reais, para o diálogo, para a convivência e para os desafios que encontraremos ao longo da vida. E fico feliz por ter vivenciado uma experiência como essa em suas aulas.',
          'Professor, obrigado pela sua dedicação, pela liberdade que proporciona aos alunos e por essa disposição de estar próximo da turma. Que Deus continue abençoando sua vida, sua família e sua missão como educador. Que você continue sendo esse professor acessível, comunicativo e disposto a contribuir não apenas com a formação acadêmica, mas também com o crescimento pessoal de cada estudante.'
        ],
        foto: 'fotos/mario_1.jpg',
        fotoAlt: 'Fotografia em homenagem a Mário'
      },
      {
        autor: 'José Lucas',
        texto: [
          'Ao professor Mário,',
          'Chama atenção o jeito próprio do senhor de conduzir as aulas, registrando tudo no quadro para concentrar a explicação no final e tratando questões filosóficas e sociológicas de forma direta. Ainda assim, o senhor mantém um tom descontraído no diálogo com a turma e não perde a chance de fazer piada com qualquer coisa, unindo leveza e objetividade no mesmo espaço.',
          'Há também uma postura firme e serena que se destaca no dia a dia, quase como uma estoicidade diante do que acontece na sala e nos debates. Essa combinação entre a tranquilidade para encarar as situações, o humor constante e a clareza ao falar das ideias torna o contato com a Filosofia e a Sociologia muito mais acessível.',
          'Gostaria de agradecer especialmente pela forma do senhor de dialogar e por essa estoicidade que transmite confiança e equilíbrio ao longo deste segundo ano. Muito obrigado, professor, pelas conversas, pelas risadas e por cada explicação compartilhada.',
          'Desejo ao senhor um ótimo Natal e um final de ano repleto de paz, tranquilidade e felicidade. Que o senhor continue exercendo seu trabalho com essa mesma firmeza tranquila e bom humor.'
        ],
        foto: 'fotos/mario_2.jpeg',
        fotoAlt: 'Fotografia em homenagem a Mário'
      }
    ]
  },

  {
    senha: 'semente16',
    nome: 'Thiago Lorena',
    funcao: 'Professor de Voluntariado',
    saudacao: 'Querido professor',
    fraseAbertura: 'O senhor nos ensina a olhar para o outro.',
    homenagens: [
      {
        autor: 'Emanuel',
        texto: [
          'Professor Thiago Lorena,',
          'Ao longo das aulas de Voluntariado, tive a oportunidade de conhecer um pouco mais do seu trabalho e da importância dessa disciplina para nossa formação. Você é uma pessoa muito boa, e acredito que merece receber este reconhecimento pelo trabalho que realiza com os estudantes.',
          'Sei que, para alguns alunos, Voluntariado talvez não seja uma das disciplinas que mais despertam interesse. Entretanto, considero que ela possui uma importância muito grande, justamente por trabalhar valores e atitudes que vão além dos conteúdos tradicionais da escola. Afinal, falar sobre voluntariado é também falar sobre como podemos contribuir para a vida do outro e para a construção de uma sociedade melhor.',
          'Durante as aulas, trabalhamos diferentes atitudes e reflexões, registrando os conteúdos e desenvolvendo atividades relacionadas aos temas apresentados. Além disso, temos a oportunidade de exercitar a escrita e a produção de redações, colocando nossas ideias no papel e refletindo sobre questões importantes para a sociedade.',
          'Gosto especialmente da possibilidade de discutir assuntos como o amor ao próximo, a caridade, a solidariedade e tantos outros valores fundamentais para a formação de qualquer pessoa. São temas que nos fazem olhar para além de nós mesmos e perceber que viver em sociedade também significa ter responsabilidade com aqueles que estão ao nosso redor.',
          'Acredito que esse seja um dos maiores méritos da disciplina: lembrar que nossa formação não deve se limitar ao conhecimento acadêmico. Precisamos também desenvolver valores, consciência social e disposição para fazer o bem. De pouco adianta acumular conhecimentos se não aprendermos a utilizá-los para construir relações mais humanas e ajudar quem precisa.',
          'Professor, obrigado por sua dedicação e por contribuir com essa parte tão importante da nossa formação. Que Deus continue abençoando sua vida, sua família e sua missão como educador. Que você siga incentivando seus alunos a enxergarem a importância da solidariedade e a compreenderem que pequenas atitudes também podem transformar a realidade de alguém.'
        ],
        foto: 'fotos/lorena_1.jpg',
        fotoAlt: 'Fotografia em homenagem a Thiago Lorena'
      },
      {
        autor: 'José Lucas',
        texto: [
          'Ao professor Thiago Lorena,',
          'A seriedade com que o senhor conduz a sua disciplina chama atenção, mas o que marca ainda mais é o respeito constante pelas pessoas, pelas suas formas de pensar e pelas suas ações — mesmo quando surgem atitudes erradas no dia a dia. O senhor une essa firmeza a um jeito bastante conversativo e a um olhar atento para as necessidades dos alunos.',
          'Ao longo da minha trajetória escolar, cada aula teve seu valor, mas o que vivenciei no ano passado e neste ano com as aulas de voluntariado transformou algo profundo dentro de mim. Essa experiência humana mudou a forma como eu trato as pessoas, como eu as enxergo e como eu consigo perdoá-las.',
          'Sou imensamente grato por todas as aulas lecionadas, por essa atenção verdadeira aos alunos e, acima de tudo, pela sua dedicação à formação humana de cada um dos seus alunos. Ainda assim, estou longe de me tornar uma pessoa exemplar. Por isso, conto com o senhor no próximo ano para me guiar na minha formação como pessoa. Muito obrigado, professor, por fazer a diferença na minha caminhada.',
          'Desejo ao senhor um ótimo final de ano, repleto de paz, saúde e alegrias. Que o senhor continue semeando esse cuidado e essa humanidade em suas aulas.'
        ],
        foto: 'fotos/lorena_2.jpeg',
        fotoAlt: 'Fotografia em homenagem a Thiago Lorena'
      }
    ]
  },

  {
    senha: 'veleiro43',
    nome: 'Washington',
    funcao: 'Professor de Geografia',
    saudacao: 'Querido professor',
    fraseAbertura: 'Cada conversa sua amplia o nosso olhar sobre o mundo.',
    homenagens: [
      {
        autor: 'Emanuel',
        texto: [
          'Professor Washington,',
          'Existem professores que conseguem transformar uma aula em algo muito maior do que a simples transmissão de conteúdos, e acredito que você seja um desses profissionais. Sua maneira de ensinar Geografia é excepcional, e uma das coisas que mais admiro no seu trabalho é justamente a forma como conduz as aulas.',
          'Você não se limita a apresentar um assunto, passar os slides e seguir para o próximo conteúdo. Muitas vezes, uma aula acaba tomando um caminho diferente daquele inicialmente planejado, porque você abre espaço para a participação dos alunos, conversa, levanta questionamentos e aproveita as próprias contribuições da turma para aprofundar determinado tema. E isso é muito interessante, pois faz com que a aula se torne um espaço de diálogo, reflexão e troca de conhecimentos.',
          'Além disso, você nos incentiva constantemente a ir além do básico, a não aceitar simplesmente aquilo que nos é apresentado, mas a desenvolver nosso pensamento crítico. Seus trabalhos e atividades têm justamente esse propósito. Embora algumas propostas sejam um pouco desafiadoras, elas nos tiram da zona de conforto e nos fazem pesquisar, questionar e construir nossas próprias conclusões.',
          'Um exemplo disso foi o trabalho mais recente, no qual tivemos que realizar uma entrevista envolvendo assuntos relacionados ao Oriente Médio e à União Soviética, entre outros temas. Foi uma experiência bastante proveitosa, porque nos permitiu entrar em contato com questões históricas e geopolíticas de uma maneira diferente, indo além do que normalmente encontramos nos materiais utilizados em sala de aula.',
          'Também admiro a maneira como você trata os estudantes. É uma pessoa muito atenciosa, que procura estabelecer uma boa relação com cada um e demonstra preocupação com o desenvolvimento da turma. Essa atenção, somada à sua forma de ensinar, torna sua presença muito especial na nossa caminhada escolar.',
          'Professor, obrigado por cada aula, por cada conversa, pelos questionamentos e por todas as oportunidades de aprendizado que você nos proporciona. Que Deus continue abençoando sua vida, sua família e sua missão como educador. Que você continue despertando nos seus alunos a curiosidade, o pensamento crítico e a vontade de compreender melhor o mundo em que vivemos.'
        ],
        foto: 'fotos/washington_1.jpg',
        fotoAlt: 'Fotografia em homenagem a Washington'
      },
      {
        autor: 'José Lucas',
        texto: [
          'Ao professor Washington,',
          'A tranquilidade do senhor chama a atenção logo de cara, ainda mais quando surge uma piada espontânea com qualquer detalhe que escapa durante a aula. Mesmo nesse clima descontraído, o respeito da turma acontece de forma natural, fruto da parceria amistosa que o senhor constrói com os alunos e que torna o ambiente escolar muito mais leve.',
          'Aprecio muito os momentos em que a conversa vai além do conteúdo do quadro, trazendo curiosidades geopolíticas e assuntos externos à aula. Essas trocas ampliam o olhar sobre o mundo e deixam a rotina de estudos bem mais interessante.',
          'Gostaria de agradecer sinceramente por todas as risadas ao longo deste ano e pelas conversas que tivemos. Ter essa abertura para dialogar fez diferença na minha trajetória neste segundo ano.',
          'Muito obrigado, professor, pela paciência, pelo bom humor, pela parceria e por cada conversa compartilhada.',
          'Desejo ao senhor um ótimo Natal e um final de ano repleto de paz, tranquilidade e felicidade. Que o senhor continue sendo esse professor tão acessível, bem-humorado e respeitado por todos.'
        ],
        foto: 'fotos/washington_2.jpeg',
        fotoAlt: 'Fotografia em homenagem a Washington'
      }
    ]
  },

  {
    senha: 'ampulheta68',
    nome: 'Douglas',
    funcao: 'Professor de História',
    saudacao: 'Querido professor',
    fraseAbertura: 'Com o senhor, o passado fica mais perto da gente.',
    homenagens: [
      {
        autor: 'Emanuel',
        texto: [
          'Professor Douglas,',
          'Estudar História é, por si só, uma experiência muito interessante. Afinal, é a oportunidade de conhecer a trajetória da humanidade, compreender acontecimentos que marcaram diferentes épocas e perceber como o passado ajuda a explicar muito do mundo em que vivemos. E ter você como professor torna essa experiência ainda mais interessante.',
          'Uma das coisas que admiro na sua maneira de ensinar é a forma como organiza e apresenta os conteúdos. Você utiliza slides bem elaborados, com o auxílio de ferramentas como o NotebookLM, e conduz as explicações de maneira que possamos acompanhar os acontecimentos e compreender os assuntos estudados. Além disso, quando surgem dúvidas, você está disposto a esclarecê-las e aprofundar aquilo que está sendo apresentado.',
          'Mas existe também um detalhe que torna suas aulas bastante particulares: seu jeito descontraído de explicar determinados acontecimentos históricos. Às vezes, você utiliza brincadeiras, comparações e trocadilhos para ilustrar situações que, em um primeiro momento, poderiam parecer complicadas. Um exemplo que ficou marcado foi sua comparação sobre a Primeira Guerra Mundial, como se fosse uma grande confusão entre irmãos disputando a casa da vovó. É justamente esse tipo de analogia que acaba tornando a explicação mais leve e ajuda a guardar o conteúdo na memória.',
          'Acredito que essa combinação entre conhecimento, explicação e bom humor faz diferença na sala de aula. História possui acontecimentos, conflitos, transformações e personagens que nem sempre são simples de compreender, mas quando o professor consegue aproximar esses assuntos da nossa realidade, o aprendizado se torna muito mais interessante.',
          'Também considero admirável sua trajetória profissional, atuando em diferentes espaços de ensino, inclusive no ambiente universitário. É muito bom ter contato com alguém que carrega experiências de diferentes níveis da educação e que compartilha parte desse conhecimento conosco durante as aulas.',
          'Professor, obrigado por cada explicação, pelas curiosidades, pelas brincadeiras e por tornar nossas aulas de História momentos tão interessantes. Que Deus continue abençoando sua vida, sua família e sua caminhada profissional. Que você siga compartilhando seus conhecimentos e despertando nos alunos o interesse por compreender a história da humanidade e o mundo que nos cerca.'
        ],
        foto: 'fotos/douglas_1.jpg',
        fotoAlt: 'Fotografia em homenagem a Douglas'
      },
      {
        autor: 'José Lucas',
        texto: [
          'Querido professor Douglas,',
          'A sua tranquilidade quase infinita, somada ao seu jeito muito próprio de conduzir as aulas — a começar pelo seu icônico "pessoas", que já faz parte do seu vocabulário e da identidade das nossas turmas —, é algo que marca muito. Essa calma, junto com o seu humor ao falar de figuras e eventos históricos e as conversas sobre curiosidades, torna as aulas um momento de imersão na história e nunca deixa os assuntos parecerem distantes ou cansativos.',
          'Aprecio muito a sua didática de explicação, sempre dinâmica e sem ser estática, além dos momentos nas aulas de História com jogos sobre o tema. Isso deixa o aprendizado muito mais envolvente e faz a gente participar de verdade, em vez de apenas assistir de longe.',
          'Também sou muito grato pela sua paciência e atenção quando tiro dúvidas sobre o TCEM. Ter alguém disponível para orientar e ajudar a clarear as ideias nesse processo faz muita diferença na nossa caminhada escolar.',
          'Por tudo isso, quero deixar o meu sincero agradecimento por este ano. Muito obrigado, professor, pela sua tranquilidade, pelo humor, pelas aulas tão bem conduzidas e pela ajuda em cada dúvida que levo até você.',
          'Desejo a você um ótimo Natal e um final de ano repleto de paz, tranquilidade e felicidade. Que você continue sendo esse professor tão marcante e cheio de boas histórias para contar.'
        ],
        foto: 'fotos/douglas_2.jpeg',
        fotoAlt: 'Fotografia em homenagem a Douglas'
      }
    ]
  },

  {
    senha: 'aurora24',
    nome: 'Lizandra',
    funcao: 'Professora de Química',
    saudacao: 'Querida professora',
    fraseAbertura: 'Sua paciência torna o difícil mais leve.',
    homenagens: [
      {
        autor: 'Emanuel',
        texto: [
          'Professora Lizandra,',
          'A Química é uma disciplina que, para muitos estudantes, pode representar alguns desafios. Confesso que também tenho minhas dificuldades com determinados conteúdos, mas uma coisa que considero muito positiva é a maneira como você procura tornar essa matéria mais acessível para nós.',
          'Sei que nem todos os alunos possuem tanta afinidade com a Química, mas acredito que sua abordagem contribui bastante para aproximar a turma da disciplina. Você procura apresentar as questões, estimular nosso raciocínio e fazer com que participemos da construção das respostas. Não é simplesmente entregar o conteúdo pronto: existe também esse incentivo para que a gente pense, tente resolver e compreenda o que está sendo trabalhado.',
          'Outro aspecto que admiro é seu jeito descontraído de conduzir as aulas. Você consegue manter um ambiente agradável, no qual podemos aprender, tirar dúvidas e acompanhar as explicações sem que tudo se torne excessivamente rígido. Essa leveza faz diferença, principalmente quando estamos diante de assuntos que exigem mais atenção e dedicação.',
          'Mas, para além da professora e do conteúdo que ensina, existe também a pessoa que você demonstra ser no convívio com os estudantes. Você tem um carinho especial pela turma e uma maneira muito atenciosa de tratar cada aluno. São essas pequenas atitudes, muitas vezes presentes no cotidiano, que fazem um professor ser lembrado não apenas pelo que ensinou, mas também pela forma como marcou a vida de seus estudantes.',
          'Professora, quero deixar registrado meu reconhecimento por sua dedicação e por todo o esforço em facilitar nossa aprendizagem. Mesmo diante das dificuldades que a disciplina pode apresentar, é muito bom contar com uma professora que procura nos incentivar e tornar esse caminho mais leve. Você é uma pessoa excepcional, e espero que saiba o quanto seu trabalho é importante.',
          'Que Deus continue abençoando sua vida, sua família e sua caminhada profissional. Desejo que você tenha muitas realizações, saúde, felicidade e motivos para continuar exercendo essa missão tão bonita de ensinar. Que nunca lhe faltem forças e alegria para seguir fazendo a diferença na vida de seus alunos.'
        ],
        foto: 'fotos/lizandra_1.jpg',
        fotoAlt: 'Fotografia em homenagem a Lizandra'
      },
      {
        autor: 'José Lucas',
        texto: [
          'À professora Lizandra,',
          'A maneira especial com que a senhora nos ensina e interage conosco marcou muito o meu ano. Sua personalidade acolhedora, alegre e serena faz com que as suas aulas, os momentos em si de Química, sejam leves, muito mais do que costumam parecer, com o seu sorriso e a sua paciência que deixa todo mundo calmo.',
          'Aprecio muito a forma como a senhora explica os conteúdos de um jeito simples e acessível, tratando a todos com carinho e atenção, quase como filhos. Por conta da sua tranquilidade e da sua paciência, sinto muito mais confiança para perguntar, mostrar minhas dificuldades e errar sem medo, sabendo que serei ouvido com respeito e compreensão. E também tem o cuidado que a senhora tem ao tornar as coisas mais fáceis de entender.',
          'Por mais que tudo isso já seja incrível, o que também fica guardado de forma muito especial são os conselhos que a senhora sempre nos dá. Nunca me esqueço de quando nos lembra de agradecer pela oportunidade de estudar na nossa escola, de não abandonar os estudos e de procurar melhorar sempre. São palavras que fazem a gente olhar para frente com mais responsabilidade e vontade de seguir tentando.',
          'Por tudo isso, gostaria de deixar registrado o meu sincero agradecimento. Muito obrigado, professora, por todo o ensino, pela alegria, pelo acolhimento e pela paciência que a senhora tem comigo e com todos. Espero que a senhora guarde a certeza de que eu sou muito grato por tudo o que faz por mim e pelos outros.',
          'Desejo à senhora um ótimo Natal e um final de ano repleto de paz, tranquilidade e felicidade. Que continue iluminando as aulas com esse sorriso e essa serenidade tão marcantes.'
        ],
        foto: 'fotos/lizandra_2.jpeg',
        fotoAlt: 'Fotografia em homenagem a Lizandra'
      }
    ]
  },

  {
    senha: 'pergaminho57',
    nome: 'Auri',
    funcao: 'Professor de Redação',
    saudacao: 'Querido professor',
    fraseAbertura: 'Obrigado por nos ajudar a transformar ideias em palavras.',
    homenagens: [
      {
        autor: 'Emanuel',
        texto: [
          'Professor Auri,',
          'Neste ano, tive a oportunidade de conhecer seu trabalho no itinerário de Redação e, durante esse período, pude perceber algumas características muito importantes da sua metodologia de ensino. Sua abordagem possui um caráter mais acadêmico e prático, voltado justamente para desenvolver em nós as habilidades necessárias para a produção de uma boa redação.',
          'Uma das coisas que considero mais interessantes em suas aulas é a importância que você atribui à prática. Afinal, aprender a escrever uma redação não consiste apenas em conhecer estruturas, compreender teorias ou estudar os critérios de avaliação. É necessário colocar tudo isso em ação, exercitar a escrita, testar nossas ideias e aprender também com aquilo que precisamos melhorar.',
          'É justamente nesse sentido que entram os exercícios que você frequentemente propõe para realizarmos em casa. Eles nos permitem colocar em prática aquilo que foi trabalhado durante as aulas, desenvolver nossa argumentação e compreender melhor como construir um texto. Além disso, você nos incentiva a buscar repertórios e ampliar nosso conhecimento sobre diferentes assuntos, algo fundamental para quem deseja produzir redações mais consistentes.',
          'É verdade que, em alguns momentos, a quantidade de atividades pode tornar a rotina um pouco cansativa. Entretanto, compreendo que existe um propósito por trás dessa metodologia. A escrita exige constância, dedicação e aperfeiçoamento, e não existe uma maneira de desenvolver essa habilidade sem praticar. Por isso, mesmo quando o exercício parece trabalhoso, sabemos que ele faz parte de um processo importante para nossa formação.',
          'Acredito que essa seja uma das grandes contribuições do seu trabalho: mostrar que o conhecimento precisa sair da teoria e encontrar espaço na prática. Não basta apenas saber o que é uma redação bem estruturada; precisamos aprender a construí-la, desenvolver nosso pensamento e encontrar maneiras de expressar nossas ideias com clareza e coerência.',
          'Professor, obrigado por sua dedicação, pelas orientações e por cada oportunidade de exercitar aquilo que aprendemos. Que Deus continue abençoando sua vida, sua família e sua trajetória profissional. Que você siga contribuindo para a formação de estudantes mais preparados, críticos e capazes de transformar suas ideias em palavras.'
        ],
        foto: 'fotos/auri_1.jpg',
        fotoAlt: 'Fotografia em homenagem a Auri'
      },
      {
        autor: 'José Lucas',
        texto: [
          'Ao professor Auri,',
          'O senhor tem um jeito muito especial de estar em sala: é gente boa, alegre, acolhedor e delicado com os alunos, mas sabe ser firme e chamar atenção quando a situação pede.',
          'Nas aulas de Redação, sou muito grato pela forma como o senhor sempre nos incentiva a escrever redações para estimular a aprendizagem e nos ajuda a construir repertório.',
          'Quero agradecer sinceramente por este ano e por todas as aulas que o senhor ministrou, além de parabenizar pelo seu trabalho. Muito obrigado pela dedicação e pela paciência ao longo do caminho. Espero formar mais memórias com o senhor durante o próximo ano!',
          'Desejo ao senhor um ótimo final de ano, com paz, saúde e descanso. Que o senhor continue desenvolvendo esse trabalho com muita energia e conquistas.'
        ],
        foto: 'fotos/auri_2.jpeg',
        fotoAlt: 'Fotografia em homenagem a Auri'
      }
    ]
  },

  {
    senha: 'lanterna82',
    nome: 'Irmã Andressa',
    funcao: 'Pastoral',
    saudacao: 'Querida',
    fraseAbertura: 'A senhora aproxima os jovens da fé com alegria.',
    homenagens: [
      {
        autor: 'Emanuel',
        texto: [
          'Querida Irmã Andressa,',
          'Existem pessoas que possuem uma missão muito especial: aproximar outras pessoas de Deus e mostrar que a Igreja também é um lugar de acolhimento, alegria e comunhão. Ao observar seu trabalho à frente da Pastoral, consigo perceber um pouco dessa missão tão bonita que a senhora desempenha em nossa comunidade escolar.',
          'Uma das coisas que mais admiro em seu trabalho é justamente essa capacidade de chamar os jovens para perto. Sabemos que, nos dias de hoje, muitos acabam se afastando da Igreja, às vezes por não encontrarem um espaço no qual se sintam verdadeiramente acolhidos e compreendidos. Afinal, existem realidades, dúvidas e experiências próprias da juventude que nem sempre são compreendidas pelas gerações mais velhas. Por isso, considero tão importante esse seu esforço para construir pontes entre os jovens e a vivência da fé.',
          'Os eventos organizados pela Pastoral são uma demonstração disso. Com toda aquela energia, as atividades, as pregações, os momentos de descontração e, principalmente, a evangelização, conseguimos experimentar a fé de uma maneira diferente, mais próxima da nossa realidade. São ocasiões que despertam nosso interesse, fortalecem nossa espiritualidade e nos lembram de que caminhar com Deus também pode ser uma experiência de alegria e fraternidade.',
          'E não posso deixar de mencionar a atenção que a senhora dedica a cada detalhe dessas iniciativas. Neste ano, tivemos o circuito e, no ano passado, a temática da Fórmula 1. São propostas diferentes, mas que demonstram o cuidado e a criatividade colocados na organização de cada evento. Percebemos que nada é feito de qualquer maneira: existe dedicação, planejamento e, acima de tudo, o desejo de proporcionar aos jovens experiências que realmente marquem suas vidas.',
          'Como consagrada a Nosso Senhor, a senhora exerce uma missão que vai muito além da organização de eventos. Seu trabalho pastoral é também uma forma de servir a Deus, evangelizar e contribuir para que outras pessoas encontrem ou fortaleçam sua caminhada de fé. E acredito que esse empenho merece todo o nosso reconhecimento e gratidão.',
          'Irmã Andressa, muito obrigado por sua dedicação, por sua disponibilidade e por não medir esforços para aproximar os jovens de Cristo. Que Deus continue conduzindo seus passos, fortalecendo sua vocação e abençoando grandemente seu trabalho pastoral e sua vida religiosa. Que São Padre Pio interceda sempre pela senhora e que Nossa Senhora a cubra com seu manto de amor e proteção.',
          'Espero que possamos nos encontrar novamente no próximo ano, continuando essa caminhada de fé, aprendizado e evangelização.'
        ],
        foto: 'fotos/andressa_1.jpg',
        fotoAlt: 'Fotografia em homenagem a Irmã Andressa'
      }
    ]
  },

  {
    senha: 'estrela31',
    nome: 'Irmã Raíssa',
    funcao: 'Pastoral',
    saudacao: 'Querida',
    fraseAbertura: 'Seu testemunho de vocação inspira a nossa comunidade.',
    homenagens: [
      {
        autor: 'Emanuel',
        texto: [
          'Querida Irmã Raíssa,',
          'Algumas escolhas na vida exigem muita coragem, discernimento e, acima de tudo, confiança nos planos de Deus. A decisão de ingressar na vida religiosa é certamente uma delas. Saber que a senhora deixou um caminho que estava seguindo, inclusive seus estudos universitários, para atender a um chamado vocacional é algo que merece nossa admiração. É uma escolha ousada, que nem todos teriam coragem de fazer, mas que demonstra a disposição de entregar a própria vida a uma missão maior.',
          'Desde que chegou à nossa comunidade escolar, pude perceber um pouco dessa disposição em seu trabalho. Sendo uma religiosa mais jovem, a senhora traz consigo uma energia e uma maneira de se comunicar que acabam aproximando muitas pessoas, especialmente os jovens. É muito importante termos pessoas que consigam dialogar com essa geração, compreender sua realidade e mostrar que a vivência da fé também pode ser próxima, alegre e cheia de significado.',
          'Embora eu não tenha tantas oportunidades de conversar diretamente com a senhora, consigo reconhecer seu empenho por meio das atividades que desenvolve, especialmente na Pastoral e nos momentos do SPH, o Só Por Hoje. Esses encontros das quintas-feiras, dedicados à adoração ao Santíssimo Sacramento, são experiências muito especiais. É bonito poder reservar um momento da semana para silenciar um pouco, estar diante de Jesus Eucarístico e fortalecer nossa espiritualidade.',
          'Neste ano, procurei participar mais desses momentos e posso dizer que tem sido uma experiência única. A maneira como a senhora conduz a adoração, apresenta o Evangelho e nos convida à reflexão torna esses encontros ainda mais significativos. São momentos nos quais podemos nos aproximar de Cristo, escutar sua Palavra e perceber a importância de reservar um espaço em nossa rotina para Deus.',
          'Acredito que sua presença também representa algo muito importante para os jovens: o testemunho de alguém que decidiu responder ao chamado de Deus e colocar sua vida a serviço do Reino. Em um mundo no qual tantas coisas disputam nossa atenção, encontrar pessoas dispostas a dedicar sua existência à evangelização é algo que merece ser valorizado.',
          'Irmã Raíssa, obrigado por sua dedicação, pelo serviço pastoral e por conduzir esses momentos tão bonitos de oração e adoração. Que Deus continue fortalecendo sua vocação, iluminando suas decisões e renovando diariamente sua alegria em servir. Que Nossa Senhora acompanhe seus passos e que São Padre Pio interceda por sua missão. Que sua caminhada religiosa seja repleta de bênçãos e que, por meio dela, muitas outras pessoas também possam encontrar o caminho de Cristo.'
        ],
        foto: 'fotos/raissa_1.jpg',
        fotoAlt: 'Fotografia em homenagem a Irmã Raíssa'
      }
    ]
  },

  {
    senha: 'carvalho49',
    nome: 'Mariana',
    funcao: 'Diretora',
    saudacao: 'Querida diretora',
    fraseAbertura: 'Liderar também é acolher, e a senhora faz isso.',
    homenagens: [
      {
        autor: 'Emanuel',
        texto: [
          'Querida diretora Mariana,',
          'Existem pessoas cuja presença naturalmente se destaca, não apenas pela posição que ocupam, mas pela maneira como conduzem sua missão e se relacionam com aqueles que estão ao seu redor. A senhora é uma dessas pessoas. Sua trajetória e sua forma de atuar em nossa instituição demonstram que a educação também é construída por meio do acolhimento, da dedicação e do compromisso com o próximo.',
          'Algo que considero interessante em sua trajetória é justamente o fato de ocupar uma função de liderança em uma instituição na qual muitas das escolas são conduzidas por religiosas. A senhora, como leiga consagrada à missão educativa da instituição, demonstra que existem diferentes maneiras de servir e contribuir para a construção de uma educação fundamentada em valores cristãos.',
          'Além de sua atuação como diretora, admiro muito sua trajetória acadêmica como professora universitária de Direito. Tive a oportunidade, no ano passado, de participar de uma aula ministrada pela senhora, e posso dizer que foi uma experiência muito especial. A maneira como apresenta os assuntos, organiza o raciocínio e conduz as explicações é impressionante. Existe uma clareza e uma desenvoltura na sua comunicação que tornam o aprendizado algo realmente envolvente. É aquele tipo de experiência que nos faz perceber o quanto um bom educador pode despertar o interesse pelo conhecimento.',
          'Mas, para além de sua competência profissional, existe algo que considero ainda mais marcante: sua capacidade de acolher as pessoas. Mesmo com uma rotina cheia de responsabilidades e compromissos, a senhora procura dar atenção àqueles que a procuram. Essa disponibilidade, esse cuidado em ouvir e essa preocupação com cada pessoa revelam uma característica muito bonita. Afinal, ocupar uma posição de liderança não significa apenas administrar, organizar e tomar decisões, mas também compreender que, por trás de cada estudante e colaborador, existe uma história que merece atenção.',
          'Guardo com carinho também a lembrança do presente que tive a oportunidade de lhe entregar neste ano: aquela camisa de São Padre Pio. Foi um gesto simples, mas que carregava um significado especial para mim. Fico feliz por ter podido expressar, daquela maneira, um pouco da admiração e da gratidão que tenho pela senhora.',
          'Diretora Mariana, sei que o caminho de quem assume tantas responsabilidades não é fácil. Existem desafios, decisões difíceis e momentos que exigem muita força e perseverança. Mas existe uma frase que considero muito verdadeira: Deus nem sempre facilita o caminho, mas nos torna possível caminhar com Ele. Que essa certeza continue fortalecendo sua missão e iluminando cada decisão.',
          'Obrigado por sua dedicação, pelo acolhimento e por tudo aquilo que representa em nossa comunidade escolar. Que Deus abençoe abundantemente sua vida, sua família e sua caminhada profissional. Que São Padre Pio interceda sempre pela senhora e que Nossa Senhora acompanhe seus passos. Espero que, no próximo ano, tenhamos novamente a oportunidade de nos encontrar e compartilhar outros momentos.'
        ],
        foto: 'fotos/mariana_1.jpg',
        fotoAlt: 'Fotografia em homenagem a Mariana'
      }
    ]
  },

  {
    senha: 'cachoeira73',
    nome: 'Jaíne',
    funcao: 'Professora de Educação Física',
    saudacao: 'Querida professora',
    fraseAbertura: 'Sua alegria fez a gente se sentir parte.',
    homenagens: [
      {
        autor: 'Emanuel',
        texto: [
          'Professora Jaine,',
          'Existem professores que conseguem marcar seus alunos não apenas pelo conteúdo que ensinam, mas principalmente pela maneira como se relacionam com cada um. Acredito que você seja uma dessas pessoas. Sua forma de conversar, acolher e procurar se aproximar dos estudantes é algo que merece ser reconhecido.',
          'Uma das características que mais admiro em você é justamente essa disposição de estabelecer contato com cada aluno, mesmo com aqueles que nem sempre demonstram tanta vontade de participar. Posso até usar a mim mesmo como exemplo: não sou exatamente uma pessoa que possui tanta afinidade com as atividades físicas e, às vezes, acabo ficando um pouco distante delas. Mas você procura conversar, incentivar e encontrar uma maneira de envolver cada estudante, sem deixar de lado essa atenção individual.',
          'Isso me faz pensar que a Educação Física vai muito além da prática de exercícios, dos esportes e das atividades realizadas durante as aulas. Assim como em qualquer outra disciplina, existe uma dimensão humana muito importante no trabalho do professor. É necessário compreender os estudantes, respeitar suas particularidades e perceber que cada pessoa possui seu próprio ritmo e suas próprias dificuldades.',
          'Sei que sua missão não é simples. Trabalhar com Educação Física significa lidar com diferentes personalidades, interesses e níveis de participação, procurando fazer com que todos encontrem alguma forma de se envolver. E considero muito positivo esse seu esforço para tornar as aulas também um espaço de convivência, incentivo e acolhimento.',
          'Professora, obrigado por sua atenção, pela paciência e por não deixar de procurar aqueles alunos que, às vezes, acabam ficando um pouco mais afastados das atividades. São atitudes que demonstram que ensinar não é apenas transmitir conhecimentos, mas também cuidar, acolher e contribuir para o desenvolvimento de cada pessoa.',
          'Que Deus continue abençoando sua vida, sua família e sua caminhada profissional. Que você conserve essa alegria, esse carinho e essa disposição de se aproximar dos estudantes. Que seu trabalho continue produzindo bons frutos e que você nunca deixe de perceber a importância que possui na formação de cada aluno.'
        ],
        foto: 'fotos/jaine_1.jpg',
        fotoAlt: 'Fotografia em homenagem a Jaíne'
      },
      {
        autor: 'José Lucas',
        texto: [
          'À professora Jaíne,',
          'A alegria, a serenidade e o jeito acolhedor e extrovertido da senhora sempre tornaram as aulas de Educação Física um espaço leve e próximo. A senhora faz questão de criar proximidade com os alunos, puxa papo sempre que dá e torna cada conversa e cada risada algo natural no dia a dia.',
          'Para mim, a senhora não foi apenas uma professora — e sim a professora de Educação Física que se tornou uma amiga de fato. Desde que me lembro, foi uma das primeiras educadoras com quem criei intimidade; antes disso, eu quase não puxava conversa com professores, e foi a partir da senhora que comecei a construir relações mais pessoais na escola. E, entre tantas lembranças boas, não posso deixar de pedir perdão à senhora por todas as boladas sem querer que acabei dando durante as aulas.',
          'Sou muito grato por todo o tempo em que tive a senhora como professora, pelas conversas, pelas risadas e pelo esforço constante do seu trabalho. A senhora é uma grande profissional, e vou sentir muita saudade.',
          'Mesmo com a notícia triste da sua demissão, peço de coração que a senhora não se desanime e siga em frente. Desejo à senhora um ótimo final de ano, com muita paz, força e novos caminhos.'
        ],
        foto: 'fotos/jaine_2.jpeg',
        fotoAlt: 'Fotografia em homenagem a Jaíne'
      }
    ]
  },

  {
    senha: 'passaporte92',
    nome: 'Bianca Salveti',
    funcao: 'Professora de Inglês',
    saudacao: 'Querida professora',
    fraseAbertura: 'A senhora nos abriu portas para outros mundos.',
    homenagens: [
      {
        autor: 'Emanuel',
        texto: [
          'Professora Bianca,',
          'Aprender uma língua estrangeira é muito mais do que memorizar palavras, conhecer regras gramaticais ou realizar exercícios. É também descobrir novas formas de comunicação, compreender outras culturas e ampliar nossos horizontes. E, durante as aulas de Inglês, pude perceber o quanto sua maneira de ensinar contribui para esse processo.',
          'Uma das características que mais admiro em seu trabalho é a diversidade de metodologias que você apresenta. Suas aulas não se limitam a uma única forma de ensinar: você procura trazer dinâmicas, atividades e diferentes abordagens para tornar o aprendizado mais interessante e acessível aos estudantes.',
          'É verdade que nem sempre todos os alunos correspondem a essas iniciativas da maneira esperada. Às vezes, falta atenção, participação ou até mesmo interesse por parte da turma. Entretanto, acredito que isso não diminui a qualidade do trabalho que você realiza. Pelo contrário, demonstra que existe uma professora disposta a apresentar diferentes possibilidades de aprendizagem e a fazer sua parte para que o conhecimento chegue até nós.',
          'E posso dizer que, quando prestamos atenção e realmente acompanhamos suas explicações, conseguimos perceber o quanto o Inglês pode ser interessante. Existe muito conhecimento por trás de cada aula, e sua capacidade com os idiomas, especialmente por ser uma professora poliglota, demonstra uma bagagem que certamente enriquece sua prática pedagógica.',
          'Acredito que aprender com alguém que possui domínio de diferentes línguas é uma oportunidade muito valiosa. Afinal, essa experiência amplia nossa percepção sobre a comunicação e nos mostra que estudar um idioma pode abrir portas para conhecer pessoas, culturas e realidades diferentes.',
          'Professora Bianca, obrigado por sua dedicação, pelas atividades, pelas dinâmicas e por todas as oportunidades de aprendizado proporcionadas durante suas aulas. Que Deus continue abençoando sua vida, sua família e sua trajetória profissional. Que você continue compartilhando seus conhecimentos e despertando nos estudantes a curiosidade e o interesse por novos idiomas e por tudo aquilo que o conhecimento pode nos proporcionar.'
        ],
        foto: 'fotos/bianca_1.jpg',
        fotoAlt: 'Fotografia em homenagem a Bianca Salveti'
      },
      {
        autor: 'José Lucas',
        texto: [
          'À professora Bianca,',
          'Poucas pessoas deixam uma marca tão profunda quanto a senhora deixou no meu aprendizado e no meu dia a dia escolar. Sua leveza, sua animação e a paciência rara — quase impossível de ver a senhora brava ou fazendo alguma reclamação — criavam um clima muito especial, sempre marcado pela gentileza e por uma comunicação natural que muitas vezes tomava a aula inteira em boas conversas.',
          'Tenho enorme respeito pela senhora por ser poliglota e, mais ainda, pelo impacto direto que teve na minha relação com os idiomas. Muito obrigado por reacender a minha vontade de estudar línguas, por me incentivar a voltar a treinar o inglês intensamente e, acima de tudo, por reacender a minha esperança em mim mesmo nessa jornada. As nossas conversas relaxantes e os seus conselhos sobre como estudar inglês e outros idiomas vão fazer muita falta.',
          'Para mim, a senhora não foi apenas uma professora que passou pela minha vida ao longo de quase dois anos, mas sim a professora de inglês da minha vida — a mais emblemática que já tive. Sou imensamente grato por todo o seu trabalho e pelo ser humano incrível que a senhora é.',
          'Mesmo diante dessa notícia tão triste da sua saída da escola, torço de coração para que a senhora não se desanime. Onde quer que vá e para qualquer instituição que a acolha, desejo que a senhora seja muito bem tratada e muito bem remunerada, à altura do valor que tem.',
          'Vou sentir muitas saudades. Desejo à senhora um ótimo final de ano, repleto de paz, força e novos caminhos.'
        ],
        foto: 'fotos/bianca_2.jpeg',
        fotoAlt: 'Fotografia em homenagem a Bianca Salveti'
      }
    ]
  },

  {
    senha: 'jasmim35',
    nome: 'Manu',
    funcao: 'Acompanhamento e supervisão',
    saudacao: 'Querida',
    fraseAbertura: 'Uma boa conversa também transforma caminhos.',
    homenagens: [
      {
        autor: 'Emanuel',
        texto: [
          'Querida Manu,',
          'Embora eu não tenha tido tantas oportunidades de conversar com você ao longo da minha trajetória na escola, os momentos em que tivemos contato foram suficientes para perceber a pessoa especial que você é.',
          'Sei que você desempenha um trabalho de acompanhamento e supervisão, estando próxima de pessoas que precisam de uma atenção especial. É uma missão que exige dedicação, sensibilidade e, acima de tudo, humanidade. Afinal, cada pessoa possui sua própria história, suas particularidades e suas necessidades, e ter alguém disposto a acompanhar essa caminhada faz muita diferença.',
          'Nas últimas aulas, tive a oportunidade de conversar um pouco mais com você, e foram momentos que considero muito positivos. Suas palavras e nossas conversas contribuíram para fortalecer algumas reflexões sobre minha própria trajetória acadêmica e sobre os caminhos que desejo seguir. É interessante como, às vezes, uma conversa aparentemente simples pode nos incentivar a olhar para o futuro com mais determinação.',
          'Sabemos que a caminhada acadêmica possui seus desafios. Existem dificuldades, renúncias e momentos em que precisamos ter paciência e perseverança. Mas também sabemos que toda conquista exige dedicação. Como diz aquela ideia que muitas vezes precisamos recordar: tudo tem seu preço, e aquilo que desejamos construir exige de nós compromisso e disposição para seguir em frente.',
          'Quero agradecer pela atenção, pela disponibilidade e por essas conversas que contribuíram de alguma maneira para minhas reflexões. Você é uma pessoa muito boa, gente fina e que transmite uma sensação agradável a quem tem a oportunidade de conhecê-la.',
          'Que Deus continue abençoando sua vida, sua família e seu trabalho. Que Ele lhe conceda sabedoria, força e serenidade para continuar desempenhando sua missão, e que nunca lhe faltem motivos para seguir fazendo o bem e contribuindo para a vida das pessoas que passam pelo seu caminho.'
        ],
        foto: 'fotos/manu_1.jpg',
        fotoAlt: 'Fotografia em homenagem a Manu'
      },
      {
        autor: 'José Lucas',
        texto: [
          'Manu, mesmo não tendo proximidade, quero agradecer por todo seu trabalho e sua forma de conversar comigo e com todos.'
        ],
        foto: 'fotos/manu_2.jpeg',
        fotoAlt: 'Fotografia em homenagem a Manu'
      }
    ]
  },

  {
    senha: 'marcador18',
    nome: 'Luana',
    funcao: 'Professora de Literatura',
    saudacao: 'Querida professora',
    fraseAbertura: 'Sua seriedade mostra o valor de cada aula.',
    fecho: 'Com respeito e gratidão,',
    homenagens: [
      {
        autor: 'José Lucas',
        texto: [
          'À professora Luana,',
          'Mesmo sem termos tanta intimidade no dia a dia, tenho um respeito muito grande pela senhora. A postura séria e o cuidado com o ambiente de sala — especialmente quando a senhora chama atenção para o barulho que atrapalha quem quer aprender e quebra a linha de raciocínio — mostram o quanto o foco e o estudo são levados a sério.',
          'Também admiro o empenho em fazer o máximo em cada aula, mesmo tendo apenas uma aula por semana. Esse aproveitamento do tempo, somado às dinâmicas propostas com as obras literárias exigidas pela escola, ajuda muito a tornar a leitura e o contato com as obras mais proveitosos.',
          'Quero agradecer sinceramente pela seriedade com que a senhora conduz o seu trabalho, pelo respeito com todos na turma e por toda a dedicação em cada encontro. Muito obrigado por este ano.',
          'Desejo à senhora um ótimo final de ano, com paz, saúde e descanso.'
        ],
        foto: 'fotos/luana_1.jpg',
        fotoAlt: 'Fotografia em homenagem a Luana'
      },
      {
        autor: 'Emanuel',
        texto: [
          'À professora Luana,',
          'A senhora tem um jeito próprio de conduzir as aulas. Às vezes, uma postura um pouco mais firme, mas que também demonstra o quanto leva a sério o aprendizado e a participação da turma. Uma coisa que admiro é a sua capacidade de se integrar com os alunos e tornar as aulas mais dinâmicas, mostrando que somos capazes de ir além do que imaginamos.',
          'Neste ano, tivemos a oportunidade de realizar diversos trabalhos e atividades que tornaram as aulas de literatura muito mais envolventes. Um exemplo que ficou marcado foi o júri simulado envolvendo Pedro Bala, personagem de Capitães da Areia. Foi uma experiência muito interessante, com apresentações, participação da turma e diferentes perspectivas sobre a obra.',
          'Acredito que essas propostas fazem a diferença, pois não se trata apenas de estudar uma obra literária, mas de vivenciá-la, desenvolver ideias, argumentar e descobrir nossas próprias capacidades. É muito bom ter uma professora que busca maneiras diferentes de trabalhar o conteúdo e envolver os alunos no processo de aprendizagem.',
          'Quero agradecer por todas as experiências, pelos trabalhos e pela dedicação ao longo deste ano. Que a senhora continue levando essa dinâmica e esse entusiasmo para suas aulas, ajudando outros alunos a descobrirem o quanto podem aprender e realizar.'
        ],
        foto: '',
        fotoAlt: ''
      }
    ]
  }
];
