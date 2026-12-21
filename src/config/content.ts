/* Todo o texto e dado mutável das páginas d'O Melhor Ano da Sua Vida.

   Marcação usada nos textos (lida pelo componente <Rich>):
     **texto**   negrito
     ==texto==   destaque na cor Menta
     ^^texto^^   destaque na cor Dourado (contraste negativo, ex.: "atrapalhando")
     [[TEXTO]]   pendência: aparece marcada na página até receber o valor real

   ⚠️ Pendência aberta: o link do Grupo VIP (CONFIG.GRUPO_VIP_URL). */

export const CONFIG = {
  /** Rotas da API (site principal, mesmo domínio). */
  API_INSCRICAO: '/api/o-melhor-ano/inscricao',
  API_CHECKIN: '/api/o-melhor-ano/checkin',
  /** Para onde a inscrição leva. */
  OBRIGADO_URL: '/obrigado',
  /** Link de convite do Grupo VIP do WhatsApp. */
  GRUPO_VIP_URL: '[[LINK DO GRUPO]]',
  COMPANY_NAME: 'Marcelo Toledo',
  DOMAIN: 'territoriodaforja.com.br',
} as const

/* ---------------------------------------------------------------------------
   Comum às três LPs
--------------------------------------------------------------------------- */

export const EVENTO = {
  nome: 'O Melhor Ano da Sua Vida',
  data: '27 de janeiro às 19h',
  dataLinha: '27 de janeiro às 19h',
  formato: 'Ao vivo, online e gratuito',
} as const

export const FORM = {
  nomePlaceholder: 'Seu nome completo',
  whatsappPlaceholder: 'Seu WhatsApp com DDD',
  ddi: '+55',
  botao: 'Garantir minha vaga na imersão',
  enviando: 'Enviando…',
  micro: 'Acesso 100% gratuito. Seus dados não serão compartilhados com terceiros.',
  erros: {
    nome: 'Digite seu nome completo.',
    whatsapp: 'Confira o WhatsApp: DDD + número, só do Brasil.',
    envio: 'Não conseguimos enviar agora. Confira a conexão e toque de novo.',
  },
} as const

export const CTA = {
  padrao: 'Garantir minha vaga na imersão',
  bio: 'Me inscrever na imersão',
} as const

export const ALCANCE = {
  titulo:
    '+2 milhões de pessoas impactadas todo mês com reflexões para repensar a forma de viver. ==Chegou a hora do melhor ano da sua vida.==',
} as const

export const BIO = {
  label: 'Quem está por trás da imersão O Melhor Ano da Sua Vida?',
  citacao: '“Todo dia eu preciso provar para mim mesmo que ainda sou capaz de fazer o que é difícil.”',
  paragrafos: [
    'Minha experiência não é de sucesso ininterrupto. Fui atleta, programador, empreendedor, mas vivi o fechamento da minha empresa e uma separação no mesmo ano e precisei me reconstruir do zero.',
    '**Fui sócio e diretor de engenharia no Nubank, escrevi bestsellers e hoje tenho 2 milhões de seguidores. Esse sucesso veio depois das quedas, quando troquei a busca por motivação pela construção de estrutura.**',
    'A banheira de gelo, que uso há mais de 750 dias seguidos, é o meu laboratório para responder a uma pergunta: **você consegue fazer o que é difícil quando não quer?** Quem supera o desconforto físico para de negociar com o desconforto da mudança.',
  ],
  nome: 'Marcelo Toledo',
} as const

const FAQ_PAGO = {
  q: 'Este evento é pago?',
  a: 'Não. O Melhor Ano da Sua Vida é **100% gratuito**, por um motivo: queremos despertar o maior número de pessoas possível. Para não perder nada (materiais de apoio, avisos e o link da imersão ao vivo de 27 de janeiro), inscreva-se nesta página e entre no **GRUPO VIP do WhatsApp**.',
}
const FAQ_INSCRICAO = {
  q: 'Por que preciso me inscrever se é gratuita?',
  a: 'O link da transmissão ao vivo e os materiais de apoio só serão enviados para quem se inscrever e entrar no **GRUPO VIP do WhatsApp**.',
}

export const FOOTER = {
  copyright: '© 2027 Marcelo Toledo | marcelotoledo.com',
  aviso:
    'Todos os dados coletados são usados exclusivamente para envio do acesso à imersão e comunicações relacionadas ao evento.',
  creditos: 'Desenvolvido por: Nova Dimensão',
} as const

/* ---------------------------------------------------------------------------
   Fotos
--------------------------------------------------------------------------- */

export const FOTOS = {
  hero: {
    src: 'assets/fotos/marcelo-hero.webp',
    alt: 'Marcelo Toledo, com a mão no peito',
    w: 1283,
    h: 1600,
    menor: { src: 'assets/fotos/marcelo-hero-720.webp', w: 720 },
  },
  /** Já espelhada (peças à esquerda, transparente à direita). */
  xadrez: { src: 'assets/fotos/xadrez.webp', alt: 'Peças de xadrez', w: 1920, h: 1080 },
  gelo: { src: 'assets/fotos/marcelo-banheira.webp', alt: 'Marcelo Toledo na banheira de gelo', w: 520, h: 660 },
  camisa: {
    src: 'assets/fotos/marcelo-camisa.webp',
    alt: 'Marcelo Toledo de costas, com a camiseta “Don’t let excuses win”',
    w: 900,
    h: 1126,
    menor: { src: 'assets/fotos/marcelo-camisa-480.webp', w: 480 },
  },
  sacosGelo: {
    src: 'assets/fotos/marcelo-sacos-gelo.webp',
    alt: 'Marcelo Toledo carregando sacos de gelo',
    w: 900,
    h: 1349,
    menor: { src: 'assets/fotos/marcelo-sacos-gelo-480.webp', w: 480 },
  },
} as const

/* ---------------------------------------------------------------------------
   As três LPs
--------------------------------------------------------------------------- */

export type Origem = 'metas' | 'prosperidade' | 'saude'

type Print = { src: string; alt: string; w: number; h: number }
/** Foto do trio da seção de alcance. Sem `foto`, a página mostra a vaga
    marcada como pendente, com a sugestão do artifact. */
/** `menor`: versão reduzida para telas comuns (srcset), com a largura dela. */
export type Foto = { src: string; alt: string; w: number; h: number; menor?: { src: string; w: number } }

export type FotoTrio = {
  foto?: Foto
  sugestao: string
  /** Preto e branco (a do gelo, no centro). */
  pb?: boolean
}
type Stat = { valor: string; texto: string }

export type LandingContent = {
  origem: Origem
  /** Rótulo da origem no banco e no painel. */
  rotulo: string
  hero: {
    /** Uma linha por item. */
    h1: string[]
    sub: string
    formTitulo: string
  }
  alcance: { trio: [FotoTrio, FotoTrio, FotoTrio]; citacao: string; texto: string }
  /** Só em prosperidade. */
  padroes?: { titulo: string; itens: string[]; fecho: string }
  numeros: {
    titulo: string
    prints: Print[]
    stats: Stat[]
    /** Só em metas: comparação Janeiro × hábito novo. */
    grafico?: { linhas: { rotulo: string; valor: string; dias: number }[]; legenda: string }
    fecho: string
  }
  /** Só em saúde. */
  pilares?: { titulo: string; intro: string; itens: { titulo: string; texto: string }[] }
  mecanismo: { titulo: string; intro: string; itens: string[]; citacao: string }
  depoimentos: { titulo: string; itens: { nome: string; origem: string; texto: string }[] }
  bioFecho: string
  faq: { q: string; a: string }[]
}

export const METAS: LandingContent = {
  origem: 'metas',
  rotulo: 'Metas',
  hero: {
    h1: [
      '==Compreenda os mecanismos internos==',
      'que vão te fazer cumprir',
      'todas as suas metas de 2027',
    ],
    sub: 'Entenda por que a maioria das pessoas **NÃO BATEM METAS** e aprenda a **vencer a procrastinação** para construir o melhor ano da sua vida.',
    formTitulo: 'Preencha o formulário abaixo e garanta sua vaga gratuita nesta imersão',
  },
  alcance: {
    trio: [
      { foto: FOTOS.camisa, sugestao: 'De costas, com a camiseta “Don’t let excuses win”.' },
      { foto: FOTOS.gelo, sugestao: 'Na banheira de gelo, em preto e branco.', pb: true },
      { foto: FOTOS.sacosGelo, sugestao: 'Carregando os sacos de gelo.' },
    ],
    citacao:
      '“**Meta sem estrutura vira promessa.** E cada janeiro repetido mostra **por que você ainda não é quem quer ser.**”',
    texto: 'Nesta imersão, você descobre o que precisa mudar por dentro para que as metas de 2027 **saiam do papel**.',
  },
  numeros: {
    titulo: 'Em janeiro, todo mundo escreve a lista. Em fevereiro, a maioria já ficou pelo caminho.',
    prints: [
      { src: 'assets/noticias/metas-1.webp', alt: 'Forbes: A maioria das pessoas já abandonou as metas para 2025', w: 900, h: 537 },
      { src: 'assets/noticias/metas-2.webp', alt: 'g1: Maioria dos brasileiros chega ao fim do ano sem cumprir metas planejadas', w: 900, h: 321 },
      { src: 'assets/noticias/metas-3.webp', alt: 'Terra: Alcançar metas de Ano Novo exige regulação emocional', w: 900, h: 373 },
      { src: 'assets/noticias/metas-4.webp', alt: 'Boa Forma: Por que 57% dos brasileiros não conseguiram cumprir as metas de exercícios em 2026', w: 900, h: 244 },
    ],
    stats: [
      { valor: '79%', texto: 'dos brasileiros não cumprem as metas que definem para o ano.' },
      { valor: '66 dias', texto: 'é o tempo médio para um hábito novo ficar automático.' },
    ],
    grafico: {
      linhas: [
        { rotulo: 'Janeiro', valor: '31 dias', dias: 31 },
        { rotulo: 'Hábito novo', valor: '66 dias', dias: 66 },
      ],
      legenda: 'Janeiro acaba antes de o hábito nascer.',
    },
    fecho: 'A motivação de janeiro acaba antes de o hábito nascer. É nesse intervalo que a maioria desiste.',
  },
  mecanismo: {
    titulo: 'Na imersão, você entende por que as metas travam e o que ajustar antes de recomeçar.',
    intro: 'Uma imersão online que vai colocar a sua lista de 2027 à prova:',
    itens: [
      'A diferença entre **perseguir uma meta e construir um padrão**, e por que só o segundo está sob o seu controle;',
      'Por que tentar mudar o comportamento **não funciona sem mudar a sua autoimagem** (quem você acredita ser);',
      'O que você **ganha ficando igual**, e por que isso pesa mais do que a meta;',
      'O que **mais de 750 dias seguidos** de desconforto intencional ensinam sobre constância quando a motivação acaba.',
    ],
    citacao: '“Disciplina, confronto e desconforto têm o poder de mudar seus resultados em todas as áreas da sua vida.”',
  },
  depoimentos: {
    titulo: 'Quem decidiu parar de desistir de si mesmo',
    itens: [
      {
        nome: 'Regiane',
        origem: 'Desafio 28 Dias',
        texto:
          '“No início, não vou negar que queria desistir, **como várias coisas que já me propus a fazer**, mas dessa vez eu prometi para mim mesma que não ia desistir e **consegui me superar**. Agora é continuar, um dia de cada vez.”',
      },
      {
        nome: 'Bianca',
        origem: 'Desafio 28 Dias',
        texto:
          '“Estou aprendendo que **mudar não significa acertar todos os dias**, mas reconhecer as falhas, ajustar o caminho e não desistir. A verdadeira mudança **não está apenas em começar, mas em conseguir continuar**.”',
      },
      {
        nome: 'Anderson, 58 anos',
        origem: 'Desafio 28 Dias',
        texto:
          '“Sempre fui desorganizado e, depois de aposentado, **veio a procrastinação**. (...) Vi que não tem fórmula mágica e **foquei na constância**. (...) A minha mudança **já é perceptível**.”',
      },
    ],
  },
  bioFecho:
    'Sei o que é recomeçar e o que separa quem reconstrói de quem repete o mesmo ano. É isso que você vai entender em 27 de janeiro.',
  faq: [
    FAQ_PAGO,
    {
      q: 'Preciso ter feito algo antes para assistir?',
      a: 'Não. A imersão é aberta para qualquer pessoa que quer entender por que as metas ficam pelo caminho e o que muda quando a mudança começa por dentro. Nenhum conhecimento prévio é necessário.',
    },
    FAQ_INSCRICAO,
    {
      q: 'Preciso preparar alguma coisa?',
      a: 'Traga a sua lista de metas para 2027, mesmo que ela ainda esteja só na cabeça. Durante a imersão, você vai olhar para ela de outro jeito.',
    },
  ],
}

export const PROSPERIDADE: LandingContent = {
  origem: 'prosperidade',
  rotulo: 'Prosperidade',
  hero: {
    h1: ['==Quantas vezes você já começou o ano prometendo==', 'que teria uma virada financeira na sua vida?'],
    sub: 'Força de vontade nunca será o suficiente, muito menos metas vazias. Descubra **o que está te travando internamente** de viver uma vida próspera e bem-sucedida.',
    formTitulo: 'Preencha o formulário e garanta sua vaga na minha Imersão Online',
  },
  alcance: {
    trio: [
      { foto: FOTOS.camisa, sugestao: 'De costas, com a camiseta “Don’t let excuses win”.' },
      { foto: FOTOS.gelo, sugestao: 'Na banheira de gelo, em preto e branco.', pb: true },
      { foto: FOTOS.sacosGelo, sugestao: 'Carregando os sacos de gelo.' },
    ],
    citacao:
      '“**Abundância não é sorte nem segredo.** É o resultado de **quem você é quando ninguém está olhando**, repetido todos os dias.”',
    texto: 'Nesta imersão, você descobre o que precisa mudar por dentro para **destravar a sua prosperidade** em 2027.',
  },
  padroes: {
    titulo: 'Você reconhece algum desses padrões?',
    itens: [
      'Todo dezembro você promete que o próximo ano vai ser o da virada financeira.',
      'Você sabe exatamente o que deveria fazer com o dinheiro. E não faz.',
      'Quando entra mais, sai mais. O fim do mês continua igual.',
      'Você adia as decisões importantes esperando a hora certa, que nunca chega.',
    ],
    fecho: 'Não é falta de informação. **É padrão.** E padrão se muda por dentro.',
  },
  numeros: {
    titulo: 'Não é só com você: o Brasil inteiro fecha o mês no aperto.',
    prints: [
      { src: 'assets/noticias/prosperidade-1.webp', alt: 'g1: Mais da metade dos brasileiros fecha o mês sem dinheiro ou no vermelho, diz pesquisa', w: 900, h: 445 },
      { src: 'assets/noticias/prosperidade-2.webp', alt: 'g1: Recorde: quase 72 milhões de brasileiros estão inadimplentes', w: 900, h: 384 },
      { src: 'assets/noticias/prosperidade-3.webp', alt: 'g1: Metade dos trabalhadores aponta o dinheiro como maior causa de preocupação, diz pesquisa', w: 900, h: 445 },
      { src: 'assets/noticias/prosperidade-4.webp', alt: 'g1: Brasileiros têm mais dificuldade para poupar que a média mundial, diz pesquisa', w: 900, h: 506 },
    ],
    stats: [
      { valor: '55%', texto: 'dos brasileiros fecham o mês sem dinheiro sobrando ou no vermelho.' },
      { valor: '72%', texto: 'dizem que a saúde financeira afeta a saúde mental e emocional.' },
    ],
    fecho:
      'O dinheiro mexe com as emoções. E são as emoções, repetidas todos os dias, que decidem o que você faz com ele.',
  },
  mecanismo: {
    titulo: 'Na imersão, você entende por que a prosperidade começa na pessoa, e não na conta.',
    intro: 'Uma imersão online que vai colocar à prova a sua relação com o dinheiro:',
    itens: [
      'Por que **ganhar mais não muda o padrão**: quem não sustenta disciplina com pouco repete os mesmos erros com muito;',
      'Como **hábitos e emoções repetidos no automático** mantêm você no mesmo lugar, mesmo quando você jura que vai mudar;',
      'O que é **parar de negociar consigo mesmo**, e por que a disciplina vem antes da abundância;',
      'Quem você **precisa se tornar** para sustentar o que quer construir em 2027.',
    ],
    citacao: '“Os ganhos não começam no dinheiro. Começam na pessoa que você decide se tornar.”',
  },
  depoimentos: {
    titulo: 'Quem parou de se deixar para depois',
    itens: [
      {
        nome: 'Pércio Luiz, 43 anos',
        origem: 'Imersão presencial',
        texto:
          '“É você ter coragem de assumir os seus sentimentos, de saber que você pode estar **sem grana** (...), mas **entender que é nesse lugar que você tá para que você possa sair desse lugar**. Ele te dá o fardo e **só depende de você carregar**.”',
      },
      {
        nome: 'Sérgio',
        origem: 'Território da Forja',
        texto:
          '“Acabo de encerrar minha passagem após **9,9 anos como gestor de um hospital**. (...) Realmente foi **o maior investimento que fiz em mim mesmo** depois de quase 10 anos **me deixando em último plano**.”',
      },
      {
        nome: 'Kiiti Oshima',
        origem: 'Território da Forja',
        texto:
          '“A forma com que eu **visualizei o meu futuro, sem travas e limitações**, conseguir avançar e realizar todos os meus objetivos, sentir a sensação de dever cumprido (...), **fez eu me sentir mais vivo**.”',
      },
    ],
  },
  bioFecho:
    'Sei o que é perder tudo e recomeçar do zero, e o que separa quem reconstrói de quem repete os mesmos erros com o dinheiro. É isso que você vai entender em 27 de janeiro.',
  faq: [
    FAQ_PAGO,
    {
      q: 'Preciso ter feito algo antes para assistir?',
      a: 'Não. A imersão é aberta para qualquer pessoa que quer entender por que a vida financeira não sai do lugar, mesmo quando a renda muda. Nenhum conhecimento prévio é necessário.',
    },
    FAQ_INSCRICAO,
    {
      q: 'É um curso de finanças ou de investimentos?',
      a: 'Não. Você não vai aprender a investir nem receber planilha. A imersão trata do que vem antes do dinheiro: os hábitos, a disciplina e a forma como você toma decisões.',
    },
  ],
}

export const SAUDE: LandingContent = {
  origem: 'saude',
  rotulo: 'Saúde',
  hero: {
    h1: ['Sua saúde e seu corpo', 'estão te ==ajudando== ou te ^^atrapalhando^^', 'para bater suas metas de 2027?'],
    sub: 'Participe dessa imersão e entenda como **dormir melhor, ter mais energia e foco** para conquistar tudo aquilo que você sonha este ano!',
    formTitulo: 'Preencha o formulário e garanta sua vaga gratuitamente',
  },
  alcance: {
    trio: [
      { foto: FOTOS.camisa, sugestao: 'De costas, com a camiseta “Don’t let excuses win”.' },
      { foto: FOTOS.gelo, sugestao: 'Na banheira de gelo, em preto e branco.', pb: true },
      { foto: FOTOS.sacosGelo, sugestao: 'Carregando os sacos de gelo.' },
    ],
    citacao:
      '“Quando o corpo está em ordem, **sobra energia para todo o resto**: o trabalho, a família e o que você quer construir.”',
    texto: 'Nesta imersão, você descobre por que o corpo é **o alicerce de tudo o que você quer construir em 2027**.',
  },
  numeros: {
    titulo: 'Dormir mal, comer no automático e viver sem energia virou o normal.',
    prints: [
      { src: 'assets/noticias/saude-1.webp', alt: 'g1: Três em cada 10 brasileiros têm sintomas de insônia, diz pesquisa', w: 900, h: 384 },
      { src: 'assets/noticias/saude-2.webp', alt: 'g1: Obesidade: 7 em cada 10 brasileiros adultos estão acima do peso', w: 900, h: 506 },
      { src: 'assets/noticias/saude-3.webp', alt: 'g1: Afastamentos por burnout crescem mais de 800% em quatro anos', w: 900, h: 506 },
      { src: 'assets/noticias/saude-4.webp', alt: 'g1: Segundo o IBGE, 47% dos adultos brasileiros são sedentários', w: 900, h: 357 },
    ],
    stats: [
      { valor: '3 em 10', texto: 'brasileiros têm sintomas de insônia.' },
      {
        valor: '57%',
        texto: 'não cumpriram as metas de exercício em 2026. Quase metade culpa a falta de motivação ou disciplina.',
      },
    ],
    fecho: 'Não falta informação sobre saúde. Falta estrutura para sustentar o básico.',
  },
  pilares: {
    titulo: 'O corpo é o alicerce de todo o resto.',
    intro:
      'Quando ele está em ordem, você tem **mais foco, mais disposição e mais empenho**. É daí que vêm a constância, a disciplina e os resultados, **inclusive no trabalho e nos seus ganhos**.',
    itens: [
      { titulo: 'Movimento', texto: 'O corpo parado cobra em energia e em humor.' },
      { titulo: 'Natureza', texto: 'Sol, ar livre e frio: o que a rotina entre paredes tirou de você.' },
      { titulo: 'Sono', texto: 'Dormir mal sabota o foco e as decisões do dia seguinte.' },
      { titulo: 'Alimentação', texto: 'Comer no automático tira a energia que o dia pede.' },
      { titulo: 'Hidratação', texto: 'O básico que quase todo mundo esquece e que pesa na disposição.' },
    ],
  },
  mecanismo: {
    titulo:
      'Na imersão, você entende por que o corpo é a base da disciplina e o que precisa mudar em você para colocá-lo em ordem.',
    intro: 'Uma imersão online que vai colocar à prova a sua rotina:',
    itens: [
      'Por que **foco, disposição e constância** dependem de um corpo em ordem, e não só de força de vontade;',
      'Por que mudar a rotina **na força** não dura, e o que muda quando você muda **quem acredita ser**;',
      'Como **parar de negociar consigo mesmo** quando a motivação acaba;',
      'O que **mais de 750 dias seguidos** de desconforto intencional ensinam sobre constância.',
    ],
    citacao: '“Disciplina, confronto e desconforto têm o poder de mudar seus resultados em todas as áreas da sua vida.”',
  },
  depoimentos: {
    titulo: 'Quem colocou o corpo a favor da própria rotina',
    itens: [
      {
        nome: 'Junior Cardoso',
        origem: 'Território da Forja',
        texto:
          '“Completei **170 dias consecutivos de atividade física**. Durante a semana, academia às 4:30 AM. **O corpo não quer, mas a mente comanda.** Os pensamentos tentam boicotar, mas o comando dos pensamentos é feito por nós mesmos.”',
      },
      {
        nome: 'João Paulo Botelho Martins',
        origem: 'Território da Forja',
        texto:
          '“Tentei muitas vezes, caí muitas vezes, me distraía fácil, arrumava desculpas e tentava voltar. **Verdadeiro efeito sanfona.** (...) Faço atividade física todo dia. (...) Quando realizamos algumas mudanças no nosso dia a dia, **a disposição aumenta consideravelmente, a mente parece funcionar de maneira mais clara**.”',
      },
      {
        nome: 'Márcia',
        origem: 'Desafio 28 Dias',
        texto:
          '“Confesso: precisei de coragem para entrar naquela banheira de gelo! O corpo reage, a mente procura justificativas e tudo parece dizer: não fique aí! (...) Saí da banheira com uma reflexão: **nem sempre precisamos controlar o que sentimos. Precisamos aprender a não ser controlados por tudo o que sentimos.**”',
      },
    ],
  },
  bioFecho:
    'Sei o que é recomeçar, e o que separa quem sustenta a mudança de quem larga no meio do caminho. É isso que você vai entender em 27 de janeiro.',
  faq: [
    FAQ_PAGO,
    {
      q: 'Preciso ter feito algo antes para assistir?',
      a: 'Não. A imersão é aberta para qualquer pessoa que quer ter mais energia, foco e constância em 2027. Nenhum conhecimento prévio é necessário.',
    },
    FAQ_INSCRICAO,
    {
      q: 'Vai ter dieta ou treino?',
      a: 'Não. A imersão não é programa de emagrecimento e não substitui médico, nutricionista ou educador físico. Ela mostra por que o corpo é a base de todo o resto e o que precisa mudar em você para colocá-lo em ordem.',
    },
  ],
}

export const LANDINGS: Record<Origem, LandingContent> = {
  metas: METAS,
  prosperidade: PROSPERIDADE,
  saude: SAUDE,
}

/* ---------------------------------------------------------------------------
   Obrigado / check-in
--------------------------------------------------------------------------- */

export type Pergunta =
  | { id: string; q: string; tipo: 'opcao'; opcoes: string[] }
  | { id: string; q: string; tipo: 'lista'; placeholder: string; opcoes: string[] }
  | { id: string; q: string; tipo: 'texto'; placeholder: string; minimo: number }

export const CHECKIN = {
  label: 'Inscrição recebida. Falta pouco.',
  titulo: 'Faça seu check-in',
  sub: 'Responda as 10 perguntas para liberar o acesso ao Grupo VIP da imersão.',
  continuar: 'Continuar',
  concluir: 'Concluir check-in',
  voltar: 'Voltar',
  micro: 'Suas respostas são confidenciais.',
  final: {
    label: 'Check-in concluído',
    titulo: 'Agora entre no Grupo VIP do WhatsApp para receber todas as informações da imersão.',
    botao: 'Entrar no Grupo VIP',
    micro: 'Caso não seja redirecionado automaticamente, toque no botão acima.',
  },
  perguntas: [
    {
      id: 'area_travada',
      q: 'Qual área da sua vida está mais travada hoje?',
      tipo: 'opcao',
      opcoes: ['Metas que não saem do papel', 'Vida financeira', 'Corpo e energia', 'Relacionamentos', 'Propósito', 'Disciplina'],
    },
    {
      id: 'anos_promessa',
      q: 'Há quantos anos você promete a mesma mudança?',
      tipo: 'opcao',
      opcoes: ['É a primeira vez', '2 a 3 anos', '4 anos ou mais', 'Nem prometo mais'],
    },
    {
      id: 'ao_vivo',
      q: 'Você vai assistir ao vivo no dia 27 de janeiro, às 19h?',
      tipo: 'opcao',
      opcoes: ['Sim, já bloqueei a agenda', 'Vou tentar', 'Só consigo ver depois'],
    },
    {
      id: 'relacao',
      q: 'Qual a sua relação com o Marcelo hoje?',
      tipo: 'opcao',
      opcoes: [
        'Não conhecia',
        'Acompanho, mas nunca comprei',
        'Fiz o Mapa da Sua Vida',
        'Comprei o Desafio 28 Dias, o Performando em 100% ou o e-book',
        'Sou do Território da Forja',
        'Já fiz a Imersão presencial',
      ],
    },
    {
      id: 'idade',
      q: 'Qual sua idade?',
      tipo: 'opcao',
      opcoes: ['Menos de 18', '18 a 24', '25 a 34', '35 a 49', 'Mais de 49'],
    },
    {
      id: 'estado',
      q: 'Qual seu estado?',
      tipo: 'lista',
      placeholder: 'Selecione o seu estado',
      opcoes: [
        'Acre', 'Alagoas', 'Amapá', 'Amazonas', 'Bahia', 'Ceará', 'Distrito Federal',
        'Espírito Santo', 'Goiás', 'Maranhão', 'Mato Grosso', 'Mato Grosso do Sul',
        'Minas Gerais', 'Pará', 'Paraíba', 'Paraná', 'Pernambuco', 'Piauí', 'Rio de Janeiro',
        'Rio Grande do Norte', 'Rio Grande do Sul', 'Rondônia', 'Roraima', 'Santa Catarina',
        'São Paulo', 'Sergipe', 'Tocantins', 'Não moro no Brasil',
      ],
    },
    {
      id: 'ocupacao',
      q: 'Qual a sua ocupação?',
      tipo: 'opcao',
      opcoes: ['Empresário', 'Profissional liberal ou autônomo', 'CLT', 'Servidor público', 'Outro'],
    },
    {
      id: 'renda',
      q: 'Qual sua renda mensal?',
      tipo: 'opcao',
      opcoes: ['Até R$ 3.000', 'R$ 3.001 a R$ 6.000', 'R$ 6.001 a R$ 10.000', 'R$ 10.001 a R$ 16.000', 'Mais de R$ 16.000'],
    },
    {
      id: 'presencial',
      q: 'Se você pudesse passar um dia inteiro, presencialmente, com o Marcelo trabalhando o seu 2027, teria interesse?',
      tipo: 'opcao',
      opcoes: ['Sim, com certeza', 'Talvez, depende do valor', 'Não'],
    },
    {
      id: 'pergunta_cafe',
      q: 'Se tivesse uma pergunta para fazer ao Marcelo em um café, qual seria?',
      tipo: 'texto',
      placeholder: 'Escreva a sua pergunta',
      minimo: 3,
    },
  ] satisfies Pergunta[] as Pergunta[],
} as const
