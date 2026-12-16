// Textos da página inicial (layout "Um espaço para o essencial", 2026-12).
// Os demais textos do site (instalar, lista de espera, contato, páginas
// legais) continuam em content.js e nos arquivos *Content.js.
//
// Títulos em duas linhas: [linha normal, linha em itálico laranja]. Quando
// uma linha quebra em duas, ela vem como lista (ver `lines`).

export const home = {
  pt: {
    nav: { about: 'O aplicativo', how: 'Como funciona', features: 'Recursos', pricing: 'Planos', cta: 'Começar agora', login: 'Entrar', openMenu: 'Abrir menu', closeMenu: 'Fechar menu', main: 'Navegação principal', mobile: 'Navegação móvel', language: 'Idioma', skip: 'Pular para o conteúdo', home: "Jesus' Corner, início" },
    cta: { trial: 'Começar 3 dias grátis', discover: 'Descobrir como funciona' },
    hero: {
      line1: 'Abra espaço', line2: 'para o ', em: 'essencial.',
      desc: 'Um tempo só seu com Deus. Bíblia, oração e reflexão em uma rotina leve, possível e feita para a vida real.',
      visualLabel: "Demonstração ilustrativa da tela inicial do Jesus' Corner",
      mockLabel: 'Prévia ilustrativa do aplicativo',
      startLabel: 'Crie a sua conta', startPoints: ['Um plano de leitura do seu jeito', 'Comece hoje mesmo'], playTop: 'Disponível na', appleTop: 'App Store em breve', appleMain: 'Usar pela web', appleSoonTop: 'Em breve na', webTop: 'No navegador', webMain: 'Usar pela web',
    },
    phone: {
      hello: 'Bom dia, você', date: 'Um novo dia para recomeçar', percent: '4,2%', bible: 'da Bíblia', yourBible: 'SUA BÍBLIA', chapters: '50 de 1.189 capítulos', progress: 'Um capítulo de cada vez',
      weeks: 'SEMANAS', target: 'na meta', days: 'ESTA SEMANA', of: 'de', atPace: 'no seu ritmo', books: 'LIVROS', complete: 'concluído',
      today: 'SEU PLANO DE HOJE', chapter: 'Gênesis 42', continue: 'Continuar meu plano', trail: 'SUA TRILHA', journey: 'A jornada continua',
    },
    story: {
      line1: 'Não é sobre fazer mais.', line2: 'É sobre estar mais perto.',
      quote: '“Mas, quando orarem, cada um vá para seu quarto, feche a porta e ore a seu Pai, em segredo.”', ref: 'Mateus 6:6',
      desc: "O Jesus' Corner nasceu para criar esse cantinho na sua rotina. Um espaço sem pressão, sem comparação, onde cada pequeno encontro com a Palavra importa.",
    },
    daily: {
      title1: 'Sua rotina.', title2: 'Seu ritmo.',
      intro: 'Quatro maneiras de fazer do seu tempo com Deus um momento que você realmente quer viver. Escolha o que cabe no seu dia.',
      tablist: 'Etapas da rotina',
      steps: [
        { tab: 'Oração', title: 'A oração ganha', em: 'um espaço.', description: 'A oração guiada faz parte do Premium: adoração, confissão, gratidão e súplica, em um roteiro simples que transforma intenção em encontro.' },
        { tab: 'Leitura', title: 'Um capítulo.', em: 'Um encontro.', description: 'Leia a Bíblia inteira, no seu ritmo, com o contexto que ajuda a compreender cada passagem.' },
        { tab: 'Estudo', title: 'Descubra ainda', em: 'mais sentido.', description: 'No Premium, explore estudos guiados, cronologia e temas que fazem a Palavra se conectar com seu dia.' },
        { tab: 'Reflexão', title: 'Termine o dia', em: 'com presença.', description: 'Registre o que tocou você. No Premium, perguntas guiadas ajudam a reviver, entender e aplicar.' },
      ],
    },
    features: {
      title1: 'A Palavra perto.', title2: 'Em qualquer momento.',
      intro: 'Leia, ouça, registre e siga em frente. Sua jornada de fé acompanha você, e não o contrário.',
      reading: { book: 'Salmos 23', tag: 'SALMO 23', verse: 'O Senhor é meu pastor, e nada me faltará.', lines: ['A Bíblia inteira.', 'Um capítulo de cada vez.'], desc: 'Leia no seu ritmo, com o contexto histórico de cada livro. No Premium, grife, anote e ouça o texto.' },
      audio: { lines: ['Ouça enquanto', 'a vida acontece.'], desc: 'Da caminhada ao trajeto de carro: com o Premium, sua rotina guiada também pode ser em áudio.' },
      growth: { lines: ['Progresso sem', 'pressão por perfeição.'], desc: 'Acompanhe capítulos, semanas na meta e marcos alcançados. Se você parar, nada zera.' },
    },
    belonging: {
      title1: 'A fé é pessoal.', title2: ['Mas não precisa', 'ser solitária.'],
      desc: 'Compartilhe pedidos de oração, leia com amigos e faça parte de grupos — quando e se quiser. A comunidade faz parte do Premium.',
      cta: 'Descobrir a comunidade', pills: ['Orar juntos', 'Crescer juntos', 'Ler juntos'],
    },
    pricing: {
      title1: 'Comece gratuitamente.', title2: 'Fique porque faz sentido.',
      intro: 'A leitura da Bíblia é para todos. Escolha o plano que combina com este momento da sua vida.',
      free: {
        name: 'Grátis', price: 'R$ 0', term: 'para sempre', cta: 'Criar conta grátis',
        items: ['Bíblia inteira no seu ritmo', 'Plano de leitura com meta: você escolhe o prazo', 'Reflexão livre e versículo do dia', 'Métricas básicas da sua jornada', 'Sem anúncios'],
      },
      premium: {
        name: 'Premium', badge: '3 DIAS GRÁTIS', price: 'R$ 29,90', term: '/ mês', yearly: 'ou R$ 299,90/ano · 2 meses grátis',
        items: ['Tudo do plano grátis', 'Plano guiado de oração, leitura, estudo e reflexão', 'Bíblia em áudio e modo mãos-livres', 'Estudos temáticos e assistente de leitura', 'Biblioteca, comunidade e métricas completas'],
      },
      note: 'O teste Premium não exige cartão e não gera cobrança automática. Ao terminar, sua conta volta ao plano grátis. Assine apenas se quiser.',
    },
    download: {
      title1: 'Baixe onde quiser.', title2: 'Comece hoje.',
      intro: 'No celular ou no computador, sua leitura continua de onde parou.',
      nowTitle: 'Web e Android', soonTitle: 'Em breve no iPhone',
    },
    faq: {
      title1: 'Perguntas boas.', title2: 'Respostas simples.',
      intro: 'Se ainda ficou alguma dúvida, estamos por aqui.', contact: 'Falar com a equipe',
      items: [
        { q: 'Preciso pagar para usar?', a: 'Não. O plano grátis permite ler a Bíblia inteira, seguir um plano de leitura com meta, refletir e acompanhar suas métricas básicas. Sem anúncios.' },
        { q: 'Como funcionam os 3 dias grátis?', a: 'Você experimenta todos os recursos Premium por 3 dias sem cadastrar cartão. Depois disso, o acesso volta ao plano grátis automaticamente. Não há cobrança automática.' },
        { q: 'E se eu perder um dia de leitura?', a: 'Tudo bem. Suas conquistas continuam lá. A meta é semanal, não uma sequência de dias que quebra. Retome quando puder.' },
        { q: 'Posso usar no celular e no computador?', a: "Sim. O Jesus' Corner funciona na web e no Android pela Google Play. O aplicativo para iPhone chega em breve à App Store." },
        { q: 'Qual a idade mínima para usar?', a: "O Jesus' Corner é destinado exclusivamente a maiores de 18 anos." },
      ],
    },
    closing: {
      title1: 'Um capítulo pode', title2: 'mudar o seu dia.',
      desc: 'Comece hoje. Sem pressa, sem cobrança, com espaço para o que realmente importa.',
      cta: 'Começar minha jornada', available: 'Disponível na web e no Android. Em breve na App Store.',
    },
    footer: { explore: 'Explore', find: 'Encontre a gente', faq: 'Perguntas', email: 'E-mail', web: 'Acessar o app', rights: 'Todos os direitos reservados.', privacy: 'Privacidade', terms: 'Termos de uso' },
  },

  en: {
    nav: { about: 'The app', how: 'How it works', features: 'Features', pricing: 'Plans', cta: 'Get started', login: 'Log in', openMenu: 'Open menu', closeMenu: 'Close menu', main: 'Main navigation', mobile: 'Mobile navigation', language: 'Language', skip: 'Skip to content', home: "Jesus' Corner, home" },
    cta: { trial: 'Start 3 free days', discover: 'See how it works' },
    hero: {
      line1: 'Make room', line2: 'for what ', em: 'matters.',
      desc: 'A moment of your own with God. Scripture, prayer and reflection in a gentle routine that fits real life.',
      visualLabel: "Illustrative preview of the Jesus' Corner home screen",
      mockLabel: 'Illustrative app preview',
      startLabel: 'Create your account', startPoints: ['A reading plan made your way', 'Start today'], playTop: 'Get it on', appleTop: 'App Store coming soon', appleMain: 'Use on the web', appleSoonTop: 'Coming soon on the', webTop: 'In your browser', webMain: 'Use on the web',
    },
    phone: {
      hello: 'Good morning, you', date: 'A new day to begin again', percent: '4.2%', bible: 'of the Bible', yourBible: 'YOUR BIBLE', chapters: '50 of 1,189 chapters', progress: 'One chapter at a time',
      weeks: 'WEEKS', target: 'on target', days: 'THIS WEEK', of: 'of', atPace: 'your pace', books: 'BOOKS', complete: 'completed',
      today: 'YOUR PLAN TODAY', chapter: 'Genesis 42', continue: 'Continue my plan', trail: 'YOUR TRAIL', journey: 'The journey goes on',
    },
    story: {
      line1: "It isn't about doing more.", line2: "It's about drawing closer.",
      quote: '“When you pray, go into your room, close the door and pray to your Father in secret.”', ref: 'Matthew 6:6',
      desc: "Jesus' Corner was created to give your daily routine that quiet little place. No pressure. No comparison. Every small moment in the Word matters.",
    },
    daily: {
      title1: 'Your routine.', title2: 'Your pace.',
      intro: 'Four ways to turn time with God into a moment you actually look forward to. Choose what fits your day.',
      tablist: 'Routine steps',
      steps: [
        { tab: 'Prayer', title: 'Prayer finds', em: 'its place.', description: 'Guided prayer is part of Premium: adoration, confession, thanksgiving and supplication, in a gentle structure that turns intention into connection.' },
        { tab: 'Reading', title: 'One chapter.', em: 'One encounter.', description: 'Read the whole Bible at your own pace, with context that brings each passage to life.' },
        { tab: 'Study', title: 'Find even', em: 'more meaning.', description: 'With Premium, explore guided studies, Bible chronology and subjects that connect Scripture with daily life.' },
        { tab: 'Reflection', title: 'End your day', em: 'with presence.', description: 'Write what spoke to you. Premium offers guided questions to recall, understand and apply.' },
      ],
    },
    features: {
      title1: 'The Word, close.', title2: 'Wherever you are.',
      intro: 'Read, listen, capture what matters and keep going. Your faith journey fits around your life.',
      reading: { book: 'Psalm 23', tag: 'PSALM 23', verse: 'The Lord is my shepherd; I have all that I need.', lines: ['The whole Bible.', 'One chapter at a time.'], desc: 'Read at your pace with the historical context of each book. With Premium, highlight and take notes.' },
      audio: { lines: ['Listen while', 'life happens.'], desc: 'On a walk or a drive: Premium can guide your daily routine entirely through audio.' },
      growth: { lines: ['Progress without', 'the pressure.'], desc: 'See chapters, weeks on target and milestones reached. Miss a day and nothing resets.' },
    },
    belonging: {
      title1: 'Faith is personal.', title2: ['But it need not', 'be lonely.'],
      desc: 'Share prayer requests, read with friends and join groups — if and whenever you like. Community is part of Premium.',
      cta: 'Explore community', pills: ['Pray together', 'Grow together', 'Read together'],
    },
    pricing: {
      title1: 'Start for free.', title2: 'Stay because it matters.',
      intro: 'The Bible is for everyone. Choose the plan that fits this season of your life.',
      free: {
        name: 'Free', price: 'US$ 0', term: 'forever', cta: 'Create a free account',
        items: ['Entire Bible at your own pace', 'Reading plan with a goal: you choose the deadline', 'Freeform reflection and verse of the day', 'Basic journey metrics', 'No ads'],
      },
      premium: {
        name: 'Premium', badge: '3 DAYS FREE', price: 'US$ 7.99', term: '/ month', yearly: 'or US$ 79.99/year · 2 months free',
        items: ['Everything in Free', 'Guided prayer, reading, study and reflection', 'Natural voice and hands-free mode', 'Thematic studies and reading assistant', 'Library, community and full metrics'],
      },
      note: 'The Premium trial requires no credit card and never charges you automatically. After the trial, your account returns to Free. Subscribe only if you choose.',
    },
    download: {
      title1: 'Get it anywhere.', title2: 'Start today.',
      intro: 'On your phone or your computer, your reading picks up where you left off.',
      nowTitle: 'Web and Android', soonTitle: 'Coming soon to iPhone',
    },
    faq: {
      title1: 'Good questions.', title2: 'Simple answers.',
      intro: "Still have questions? We're here.", contact: 'Talk to our team',
      items: [
        { q: 'Do I have to pay to use it?', a: "No. The free plan lets you read the entire Bible, follow a reading plan with a goal, reflect and see basic metrics. No ads." },
        { q: 'How does the 3-day trial work?', a: 'Try every Premium feature for three days without entering card details. Afterward your account automatically returns to Free. No automatic billing.' },
        { q: 'What if I miss a day?', a: 'That is okay. Your milestones stay. The goal is weekly, not a streak that breaks. Continue when you can.' },
        { q: 'Can I use it on mobile and desktop?', a: "Yes. Jesus' Corner works on the web and on Android through Google Play. The iPhone app is coming soon to the App Store." },
        { q: 'What is the minimum age?', a: "Jesus' Corner is intended for adults age 18 and over." },
      ],
    },
    closing: {
      title1: 'One chapter can', title2: 'change your day.',
      desc: 'Begin today. No rush or pressure, just room for what truly matters.',
      cta: 'Begin my journey', available: 'Available on the web and Android. Coming soon to the App Store.',
    },
    footer: { explore: 'Explore', find: 'Find us', faq: 'FAQ', email: 'Email', web: 'Open the app', rights: 'All rights reserved.', privacy: 'Privacy', terms: 'Terms of use' },
  },
}
