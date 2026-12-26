// Textos da página inicial. Desde 2026-12-26 a página mostra o que o app faz,
// com as telas de verdade (public/telas/), e deixa grátis × Premium para a
// seção de planos: nos recursos pagos, só uma etiqueta discreta "Premium".
// Os demais textos do site (instalar, lista de espera, contato, páginas
// legais) continuam em content.js e nos arquivos *Content.js.
//
// Títulos em duas linhas: [linha normal, linha em itálico laranja]. Quando
// uma linha quebra em duas, ela vem como lista (ver `lines`).

export const home = {
  pt: {
    nav: { about: 'O aplicativo', how: 'Como funciona', features: 'Recursos', pricing: 'Planos', cta: 'Começar agora', login: 'Entrar', openMenu: 'Abrir menu', closeMenu: 'Fechar menu', main: 'Navegação principal', mobile: 'Navegação móvel', language: 'Idioma', skip: 'Pular para o conteúdo', home: "Jesus' Corner, início" },
    cta: { trial: 'Começar 3 dias grátis', discover: 'Ver o que o app faz', start: 'Começar agora' },
    hero: {
      line1: 'A Bíblia inteira,', line2: 'no seu ', em: 'ritmo.',
      desc: "Você diz quanto tempo tem por dia. O Jesus' Corner monta o plano, mostra o que ler hoje, guia sua oração e lê com você.",
      visualLabel: "Tela inicial do Jesus' Corner: o progresso na Bíblia e a leitura de hoje",
      startLabel: 'Crie a sua conta', startPoints: ['Um plano que cabe no seu dia', 'No iPhone, no Android e na web'], playTop: 'Disponível na', appleTop: 'Baixar na', download: 'Baixar o app', webTop: 'No navegador', webMain: 'Usar pela web',
    },
    how: {
      title1: 'Três passos.', title2: 'Todo dia.',
      intro: 'Sem ter que decidir o que ler, sem se perder no caminho. O app cuida do plano; você só abre e lê.',
      steps: [
        { title: 'Diga quanto tempo você tem', desc: 'De 5 minutos a uma hora, nos dias que você escolher. O app calcula quando você termina a Bíblia.', img: 'tempo', alt: 'Tela "Quanto tempo você quer ler?", com 20 minutos por dia, cinco dias por semana e a previsão de 1 ano e 8 meses' },
        { title: 'Leia o trecho de hoje', desc: 'O texto completo, que sempre termina no fim de um capítulo. Marque como lido e pronto.', img: 'biblia', alt: 'Leitura do Salmo 23 no app' },
        { title: 'Veja o caminho que já fez', desc: 'Capítulos lidos, semanas na meta e quanto da Bíblia já passou. Perdeu um dia? Nada zera.', img: 'progresso', alt: 'Progresso: 4,2% da Bíblia, 50 de 1.189 capítulos e 18 semanas na meta', wide: true },
      ],
    },
    showcase: {
      title1: 'Tudo para o seu', title2: 'tempo com Deus.',
      intro: 'A leitura é o centro. Em volta dela, o que ajuda a orar, entender e continuar.',
      premium: 'Premium',
      items: [
        { kicker: 'Oração guiada', title: 'Ore mesmo quando faltam palavras', desc: 'Adoração, confissão, gratidão e súplica, com tempo para cada etapa e frases para começar. Seus pedidos aparecem na hora de pedir.', img: 'oracao', alt: 'Tela da oração guiada, na etapa de adoração', premium: true },
        { kicker: 'Pergunte sobre o texto', title: 'Entenda o que você leu', desc: 'Selecione um versículo e pergunte. A resposta sempre cita a Bíblia. Cada capítulo traz ainda o contexto histórico e geográfico, com mapa.', ask: true, premium: true },
        { kicker: 'Bíblia em áudio', title: 'Ouça no carro ou na caminhada', desc: 'A gravação da Nova Almeida Atualizada e o modo mãos-livres, que conduz oração, leitura e reflexão só pela voz.', img: 'maoslivres', alt: 'Tela do modo mãos-livres: oração, leitura e reflexão em 22 minutos', premium: true },
        { kicker: 'Pedidos de oração', title: 'Ore por quem você ama', desc: 'Guarde seus pedidos, marque quando Deus responder e ore pelos pedidos do seu grupo e dos seus amigos.', img: 'pedidos', alt: 'Tela de pedidos de oração, com 47 orações pelos outros', premium: true },
        { kicker: 'Comunidade', title: 'Leia junto com seu grupo', desc: 'Grupos com a mesma meta de leitura, amigos e uma sala por capítulo para conversar sobre o que cada um leu.', img: 'comunidade', alt: 'Tela da comunidade, com grupos, amigos e mensagens', premium: true },
        { kicker: 'Biblioteca', title: 'Guarde o que tocou você', desc: 'Marcações, notas, reflexões e anotações de pregações num só lugar, fáceis de achar depois.', img: 'biblioteca', alt: 'Tela da biblioteca, com notas, marcações, reflexões e pregações', premium: true },
      ],
      askExample: { label: 'Exemplo', verse: 'Mateus 13:13', question: 'Por que Jesus ensinava por parábolas?', answer: 'Para que quem estava aberto entendesse e guardasse (Mateus 13:10-13). Mateus ainda lembra que assim se cumpriu o Salmo 78:2 (Mateus 13:34-35).' },
    },
    story: {
      line1: 'Não é sobre fazer mais.', line2: 'É sobre estar mais perto.',
      quote: '“Mas, quando orarem, cada um vá para seu quarto, feche a porta e ore a seu Pai, em segredo.”', ref: 'Mateus 6:6',
      desc: "O Jesus' Corner nasceu para criar esse cantinho na sua rotina. Um espaço sem pressão, sem comparação, onde cada pequeno encontro com a Palavra importa.",
    },
    pricing: {
      title1: 'Dois planos.', title2: 'Sem letras miúdas.',
      intro: 'Ler a Bíblia e seguir o seu plano é grátis e sem anúncios. O Premium abre a oração guiada, o áudio, os estudos e a comunidade.',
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
      nowTitle: 'Web e Android', iphoneTitle: 'No iPhone',
    },
    faq: {
      title1: 'Perguntas boas.', title2: 'Respostas simples.',
      intro: 'Se ainda ficou alguma dúvida, estamos por aqui.', contact: 'Falar com a equipe',
      items: [
        { q: "O que é o Jesus' Corner?", a: 'Um app para ler a Bíblia inteira no seu ritmo. Você escolhe quanto tempo tem e em quais dias, e ele monta o plano, mostra o que ler hoje e acompanha o seu progresso. Com o Premium, também guia a oração, lê para você e reúne o seu grupo.' },
        { q: 'Quais traduções da Bíblia tem?', a: 'Em português, NVT e NTLH; em inglês, NLT. O áudio em português usa a gravação da Nova Almeida Atualizada.' },
        { q: 'E se eu perder um dia de leitura?', a: 'Tudo bem. Suas conquistas continuam lá. A meta é semanal, não uma sequência de dias que quebra. Retome quando puder.' },
        { q: 'Dá para ler com a minha igreja ou o meu grupo?', a: 'Sim. Com o Premium você cria um grupo, convida as pessoas e todos seguem a mesma meta de leitura, com uma sala por capítulo para conversar.' },
        { q: 'Preciso pagar para usar?', a: 'Não. Ler a Bíblia inteira, seguir o plano com o seu tempo, escrever a reflexão e ver os seus números é grátis e sem anúncios. Ao criar a conta pela web ou no Android, o Premium fica 3 dias grátis, sem cartão.' },
        { q: 'Posso usar no celular e no computador?', a: "Sim. O Jesus' Corner funciona na web, no Android pela Google Play e no iPhone pela App Store." },
        { q: 'Qual a idade mínima para usar?', a: "O Jesus' Corner é destinado exclusivamente a maiores de 18 anos." },
      ],
    },
    closing: {
      title1: 'Um capítulo pode', title2: 'mudar o seu dia.',
      desc: 'Comece hoje. Sem pressa, sem cobrança, com espaço para o que realmente importa.',
      cta: 'Começar minha jornada', download: 'Baixar o app', available: 'Disponível na web, na Google Play e na App Store.',
    },
    footer: { explore: 'Explore', find: 'Encontre a gente', download: 'Baixar o app', faq: 'Perguntas', email: 'E-mail', web: 'Acessar o app', rights: 'Todos os direitos reservados.', privacy: 'Privacidade', terms: 'Termos de uso' },
  },

  en: {
    nav: { about: 'The app', how: 'How it works', features: 'Features', pricing: 'Plans', cta: 'Get started', login: 'Log in', openMenu: 'Open menu', closeMenu: 'Close menu', main: 'Main navigation', mobile: 'Mobile navigation', language: 'Language', skip: 'Skip to content', home: "Jesus' Corner, home" },
    cta: { trial: 'Start 3 free days', discover: 'See what the app does', start: 'Get started' },
    hero: {
      line1: 'The whole Bible,', line2: 'at your ', em: 'pace.',
      desc: "Tell us how much time you have each day. Jesus' Corner builds your plan, shows what to read today, guides your prayer and reads with you.",
      visualLabel: "Jesus' Corner home screen: your progress through the Bible and today's reading",
      startLabel: 'Create your account', startPoints: ['A plan that fits your day', 'On iPhone, Android and the web'], playTop: 'Get it on', appleTop: 'Download on the', download: 'Download the app', webTop: 'In your browser', webMain: 'Use on the web',
    },
    how: {
      title1: 'Three steps.', title2: 'Every day.',
      intro: "No deciding what to read, no getting lost along the way. The app handles the plan; you just open it and read.",
      steps: [
        { title: 'Tell us how much time you have', desc: 'From 5 minutes to an hour, on the days you choose. The app works out when you will finish the Bible.', img: 'tempo', alt: '"How long do you want to read?" screen, with 20 minutes a day, five days a week and an estimate of 1 year and 8 months' },
        { title: "Read today's passage", desc: 'The full text, always ending at the end of a chapter. Mark it as read and you are done.', img: 'biblia', alt: 'Psalm 23 in the app' },
        { title: "See how far you've come", desc: "Chapters read, weeks on target and how much of the Bible is behind you. Missed a day? Nothing resets.", img: 'progresso', alt: 'Progress: 4.2% of the Bible, 50 of 1,189 chapters and 18 weeks on target', wide: true },
      ],
    },
    showcase: {
      title1: 'Everything for your', title2: 'time with God.',
      intro: 'Reading is at the center. Around it, what helps you pray, understand and keep going.',
      premium: 'Premium',
      items: [
        { kicker: 'Guided prayer', title: 'Pray even when words fail', desc: 'Adoration, confession, thanksgiving and supplication, with time for each step and phrases to get you started. Your requests show up when it is time to ask.', img: 'oracao', alt: 'Guided prayer screen, on the adoration step', premium: true },
        { kicker: 'Ask about the text', title: 'Understand what you read', desc: 'Select a verse and ask. The answer always cites Scripture. Every chapter also brings its historical and geographical context, with a map.', ask: true, premium: true },
        { kicker: 'The Bible in audio', title: 'Listen in the car or on a walk', desc: 'A natural audiobook voice and hands-free mode, which guides prayer, reading and reflection by voice alone.', img: 'maoslivres', alt: 'Hands-free mode screen: prayer, reading and reflection in 22 minutes', premium: true },
        { kicker: 'Prayer requests', title: 'Pray for the people you love', desc: "Keep your requests, mark when God answers and pray for your group's and your friends' requests.", img: 'pedidos', alt: 'Prayer requests screen, with 47 prayers for others', premium: true },
        { kicker: 'Community', title: 'Read together with your group', desc: 'Groups with the same reading goal, friends and a room for every chapter to talk about what everyone read.', img: 'comunidade', alt: 'Community screen, with groups, friends and messages', premium: true },
        { kicker: 'Library', title: 'Keep what spoke to you', desc: 'Highlights, notes, reflections and sermon notes in one place, easy to find later.', img: 'biblioteca', alt: 'Library screen, with notes, highlights, reflections and sermons', premium: true },
      ],
      askExample: { label: 'Example', verse: 'Matthew 13:13', question: 'Why did Jesus teach in parables?', answer: 'So that those who were open would understand and keep the message (Matthew 13:10-13). Matthew also notes that this fulfilled Psalm 78:2 (Matthew 13:34-35).' },
    },
    story: {
      line1: "It isn't about doing more.", line2: "It's about drawing closer.",
      quote: '“When you pray, go into your room, close the door and pray to your Father in secret.”', ref: 'Matthew 6:6',
      desc: "Jesus' Corner was created to give your daily routine that quiet little place. No pressure. No comparison. Every small moment in the Word matters.",
    },
    pricing: {
      title1: 'Two plans.', title2: 'No fine print.',
      intro: 'Reading the Bible and following your plan is free, with no ads. Premium opens guided prayer, audio, studies and community.',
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
      nowTitle: 'Web and Android', iphoneTitle: 'On iPhone',
    },
    faq: {
      title1: 'Good questions.', title2: 'Simple answers.',
      intro: "Still have questions? We're here.", contact: 'Talk to our team',
      items: [
        { q: "What is Jesus' Corner?", a: 'An app for reading the whole Bible at your pace. You choose how much time you have and on which days, and it builds your plan, shows what to read today and tracks your progress. With Premium, it also guides your prayer, reads to you and brings your group together.' },
        { q: 'Which Bible translations does it have?', a: 'In English, the NLT; in Portuguese, the NVT and the NTLH.' },
        { q: 'What if I miss a day?', a: 'That is okay. Your milestones stay. The goal is weekly, not a streak that breaks. Continue when you can.' },
        { q: 'Can I read with my church or small group?', a: 'Yes. With Premium you create a group, invite people and everyone follows the same reading goal, with a room for every chapter to talk.' },
        { q: 'Do I have to pay to use it?', a: 'No. Reading the whole Bible, following a plan built on your time, writing your reflection and seeing your numbers is free, with no ads. When you sign up on the web or on Android, Premium is free for 3 days, no card needed.' },
        { q: 'Can I use it on mobile and desktop?', a: "Yes. Jesus' Corner works on the web, on Android through Google Play, and on iPhone through the App Store." },
        { q: 'What is the minimum age?', a: "Jesus' Corner is intended for adults age 18 and over." },
      ],
    },
    closing: {
      title1: 'One chapter can', title2: 'change your day.',
      desc: 'Begin today. No rush or pressure, just room for what truly matters.',
      cta: 'Begin my journey', download: 'Download the app', available: 'Available on the web, Google Play, and the App Store.',
    },
    footer: { explore: 'Explore', find: 'Find us', download: 'Download the app', faq: 'FAQ', email: 'Email', web: 'Open the app', rights: 'All rights reserved.', privacy: 'Privacy', terms: 'Terms of use' },
  },
}
