// Plano (24 aulas) e conteúdo das aulas prontas.
// Marcação nos textos: {inglês} vira palavras com áudio; **negrito**.
// Exercícios: mc = a 1ª opção é a certa (a página embaralha); fill = completar; dic = ditado; ord = montar frase; match = ligar.
window.MODULOS = [
  { nome: 'Primeiros passos', desc: 'Sons, cumprimentos e falar de você', icone: 'fala' },
  { nome: 'Dia a dia', desc: 'Rotina, horários, comida e casa', icone: 'xicara' },
  { nome: 'Pé na estrada', desc: 'Aeroporto, hotel, restaurante e rua', icone: 'mala' },
  { nome: 'Por conta própria', desc: 'Resolver problemas, contar histórias e conversar', icone: 'bussola' }
];
// t: título, l: o que vai aprender, f: falsos cognatos [inglês, significa, não é]
window.PLANO = [
  { t: 'Sons do inglês e cumprimentos', l: ['Cumprimentar e se despedir em cada hora do dia', 'Perguntar e responder “tudo bem?”', 'Quatro sons que confundem brasileiros'], f: [['push', 'empurrar', 'puxar (pull)'], ['educated', 'instruído, com estudo', 'educado (polite)']] },
  { t: 'Quem sou eu', l: ['Dizer nome, cidade, país e profissão', 'Usar I am, you are e as formas curtas', 'Fazer perguntas e negar com o verbo to be'], f: [['actually', 'na verdade', 'atualmente (currently)'], ['college', 'faculdade', 'colégio (school)']] },
  { t: 'Números, telefone e soletrar', l: ['Contar de 0 a 100 sem confundir 13 e 30', 'Dizer telefone, idade e preço', 'Soletrar nome e e-mail'], f: [['data', 'dados', 'data do calendário (date)'], ['notice', 'aviso; notar', 'notícia (news)']] },
  { t: 'Minha família: he, she, it', l: ['Apresentar a família e os amigos', 'Usar he is, she is, it is', 'Dizer de quem é: my, your, his, her'], f: [['parents', 'pais (pai e mãe)', 'parentes (relatives)'], ['familiar', 'conhecido', 'da família (family)']] },
  { t: 'As perguntas essenciais', l: ['What, where, who, when e how', 'Pedir para repetir e falar devagar', 'Apontar coisas: this e that'], f: [['assist', 'ajudar', 'assistir (watch)'], ['realize', 'perceber', 'realizar (carry out)']] },
  { t: 'Revisão do módulo 1', r: 1, l: ['Uma apresentação completa de você', 'Jogo dos números e das perguntas', 'Conversa de 5 minutos com a Clara'], f: [] },
  { t: 'Minha rotina', l: ['Verbos do dia a dia: wake up, cook, clean, eat', 'O presente simples com I e you', 'Always, usually, sometimes, never'], f: [['lunch', 'almoço', 'lanche (snack)'], ['library', 'biblioteca', 'livraria (bookstore)']] },
  { t: 'Horas, dias e meses', l: ['Perguntar e dizer as horas', 'Dias da semana, meses e datas', 'In, on e at para falar de tempo'], f: [['eventually', 'por fim, no final', 'eventualmente (occasionally)'], ['journal', 'diário; revista científica', 'jornal (newspaper)']] },
  { t: 'Do you…? Perguntar e negar', l: ['Perguntas com do e does', 'Negar com don’t e doesn’t', 'Falar do que você gosta: música, pintura, artesanato'], f: [['attend', 'comparecer, frequentar', 'atender (answer, help)'], ['support', 'apoiar', 'suportar (stand, bear)']] },
  { t: 'Comida e mercado', l: ['Alimentos e bebidas', 'Some, any, how much e how many', 'Fazer compras no mercado'], f: [['pasta', 'massa, macarrão', 'pasta de papéis (folder)'], ['beef', 'carne bovina', 'bife (steak)']] },
  { t: 'Casa e clima', l: ['Descrever a casa com there is e there are', 'Falar do tempo lá fora', 'In, on, under, next to'], f: [['fabric', 'tecido', 'fábrica (factory)'], ['terrific', 'ótimo', 'terrível (terrible)']] },
  { t: 'Revisão do módulo 2', r: 1, l: ['Contar um dia inteiro da sua semana', 'Exercícios misturados do módulo', 'Conversa sobre gostos e rotina'], f: [] },
  { t: 'No aeroporto e na imigração', l: ['Check-in, bagagem e portão', 'Responder às perguntas da imigração', 'Entender os avisos'], f: [['policy', 'regra, política', 'polícia (police)'], ['assign', 'designar', 'assinar (sign)']] },
  { t: 'No hotel', l: ['Fazer check-in e check-out', 'Pedir coisas para o quarto', 'Explicar um problema com gentileza'], f: [['balcony', 'sacada', 'balcão (counter)'], ['sensible', 'sensato', 'sensível (sensitive)']] },
  { t: 'No restaurante e no café', l: ['Pedir com I’d like e can I have', 'Falar de restrições e preferências', 'Pedir a conta e entender a gorjeta'], f: [['cup', 'xícara', 'copo (glass)'], ['soap', 'sabonete', 'sopa (soup)']] },
  { t: 'Direções e transporte', l: ['Perguntar como chegar', 'Metrô, ônibus, trem e táxi', 'Turn left, go straight, across from'], f: [['exit', 'saída', 'êxito (success)'], ['large', 'grande', 'largo (wide)']] },
  { t: 'Compras e dinheiro', l: ['Tamanhos, cores e provador', 'Perguntar preço e forma de pagamento', 'Trocar e devolver'], f: [['costume', 'fantasia', 'costume (custom, habit)'], ['novel', 'romance (livro)', 'novela (soap opera)']] },
  { t: 'Revisão do módulo 3', r: 1, l: ['Um dia de viagem do aeroporto ao jantar', 'Exercícios misturados do módulo', 'Simulação com a professora'], f: [] },
  { t: 'Pedir ajuda: can e could', l: ['O que sei e o que não sei fazer', 'Pedidos educados', 'Oferecer e aceitar ajuda'], f: [['intend', 'pretender', 'entender (understand)'], ['pretend', 'fingir', 'pretender (intend)']] },
  { t: 'Farmácia e emergências', l: ['Partes do corpo e sintomas', 'Pedir ajuda numa emergência', 'Contar que perdeu algo'], f: [['constipated', 'com prisão de ventre', 'resfriado (having a cold)'], ['injury', 'ferimento', 'injúria (insult)']] },
  { t: 'O que eu fiz ontem', l: ['Was e were', 'Passado dos verbos mais usados', 'Contar um passeio ao museu'], f: [['lecture', 'palestra', 'leitura (reading)'], ['ultimately', 'no fim das contas', 'ultimamente (lately)']] },
  { t: 'Planos: going to', l: ['Falar de planos', 'Convidar e combinar', 'Aceitar e recusar com simpatia'], f: [['appointment', 'consulta, hora marcada', 'apontamento (note)'], ['compromise', 'acordo com concessões', 'compromisso (commitment)']] },
  { t: 'Conversa com gente nova', l: ['Puxar assunto sobre música, viagem e arte', 'Reagir e manter a conversa', 'Dizer o que você faz e trocar contatos'], f: [['sympathetic', 'compreensivo', 'simpático (nice, friendly)'], ['exciting', 'empolgante', 'excitante (arousing)']] },
  { t: 'Revisão final: a viagem inteira', r: 1, l: ['Simulação do embarque à volta', 'Checagem do que você já sabe no A1', 'Próximos passos rumo ao A2'], f: [] }
];

window.AULAS = {
1: {
  resumo: 'Hoje você aprende a chegar, cumprimentar e ir embora com simpatia. São poucas frases, usadas o tempo todo em viagem.',
  objetivos: ['Cumprimentar de manhã, à tarde e à noite', 'Perguntar “tudo bem?” e responder', 'Pronunciar o th, o h, o r e o final das palavras'],
  blocos: [
    { h: 'Olá a qualquer hora', p: '{Hello} serve para todo mundo. {Hi} é como o nosso “oi”, mais informal. Em português mudamos a frase conforme a hora, e em inglês também:', v: [['Good morning', 'bom dia', 'gud mórnin'], ['Good afternoon', 'boa tarde', 'gud éfter-nún'], ['Good evening', 'boa noite (ao chegar)', 'gud ívnin'], ['Good night', 'boa noite (ao ir dormir ou se despedir)', 'gud náit']] },
    { h: 'Tudo bem?', p: 'Nós perguntamos “tudo bem?”. Eles perguntam **como você está**: {How are you?} A resposta curta leva obrigado e devolve a pergunta.', v: [['How are you?', 'como você está?', 'ráu ar iú'], ["I'm fine, thank you.", 'estou bem, obrigada', 'aim fáin, fénk iú (língua nos dentes)'], ['And you?', 'e você?', 'end iú'], ['Not bad.', 'nada mal', 'nót béd']] },
    { h: 'Prazer e até logo', p: '“Prazer” vira uma frase inteira: {Nice to meet you.} Ela só serve no **primeiro** encontro. Para responder, junte {too} (também).', v: [['Nice to meet you.', 'prazer em conhecer você', 'náis tu mít iú'], ['Nice to meet you too.', 'o prazer é meu', 'náis tu mít iú tú'], ['See you later.', 'até mais', 'sí iú lêirer'], ['Goodbye', 'tchau', 'gud-bái'], ['Have a nice day!', 'tenha um bom dia!', 'rév a náis dêi']] },
    { h: 'Palavrinhas mágicas', p: 'Em inglês, o “por favor” aparece mais do que em português. Pedir sem {please} pode soar seco. E {excuse me} chama a atenção ou pede passagem, enquanto {sorry} pede desculpa.', v: [['Please', 'por favor', 'plíz'], ['Thank you', 'obrigada', 'fénk iú'], ["You're welcome", 'de nada', 'iór uélcam'], ['Excuse me', 'com licença', 'ekskiúz mi'], ['Sorry', 'desculpe', 'sóri']] },
    { h: 'Quatro sons novos', p: '**Th**: ponta da língua entre os dentes e sopre, como em {thank} e {three}. **H**: é o nosso “rr” bem suave, como em {hello} e {how}. **R**: a língua se curva para trás e não encosta em nada, como o “r” caipira de “porta”. Treine com {red} e {right}. **Final da palavra**: pare na consoante. {Good} não é “gúdi” e {night} não é “náiti”.' }
  ],
  pegadinhas: [
    ['Good evening ou Good night?', 'Os dois são “boa noite”. Ao chegar ao restaurante, diga {Good evening}. {Good night} é só para ir embora ou dormir.'],
    ['Push na porta', '{Push} parece “puxe”, mas quer dizer **empurre**. Para puxar, a placa diz {pull}.'],
    ['Educated', '{Educated} é quem tem estudo. A pessoa educada, gentil, é {polite}.'],
    ['Obrigada ou obrigado?', 'Em inglês não muda: {thank you} vale para mulher e para homem.']
  ],
  dialogos: [
    { t: 'Chegando ao hotel', p: ['Receptionist', 'Luciana'], l: [[0, 'Good evening! Welcome.', 'Boa noite! Bem-vinda.'], [1, 'Good evening. How are you?', 'Boa noite. Como vai?'], [0, "I'm fine, thank you. And you?", 'Estou bem, obrigado. E você?'], [1, "I'm fine, thanks.", 'Estou bem, obrigada.'], [0, 'Have a nice stay!', 'Tenha uma boa estadia!'], [1, 'Thank you. Good night!', 'Obrigada. Boa noite!']] },
    { t: 'Numa oficina de aquarela', p: ['Emma', 'Luciana'], l: [[1, 'Excuse me. Hi!', 'Com licença. Oi!'], [0, "Hello! I'm Emma.", 'Olá! Eu sou a Emma.'], [1, "Hi, Emma. I'm Luciana.", 'Oi, Emma. Eu sou a Luciana.'], [0, 'Nice to meet you, Luciana.', 'Prazer, Luciana.'], [1, 'Nice to meet you too.', 'O prazer é meu.'], [0, 'See you later!', 'Até mais!'], [1, 'Goodbye! Have a nice day!', 'Tchau! Tenha um bom dia!']] }
  ],
  ex: [
    { t: 'mc', q: 'São 9 da manhã. O que você diz ao entrar na padaria?', o: ['Good morning', 'Good evening', 'Good night'], w: 'Morning é manhã.' },
    { t: 'mc', q: 'São 20h e você chega ao restaurante.', o: ['Good evening', 'Good night', 'Good afternoon'], w: 'Good night só na despedida ou na hora de dormir.' },
    { t: 'mc', q: 'Na porta está escrito PUSH. Você…', o: ['empurra', 'puxa', 'toca a campainha'], w: 'Push é empurrar. Puxar é pull.' },
    { t: 'match', p: [['Good morning', 'bom dia'], ['Thank you', 'obrigada'], ['Please', 'por favor'], ['Sorry', 'desculpe'], ['Goodbye', 'tchau']] },
    { t: 'fill', q: 'How ___ you?', a: ['are'], pt: 'Como você está?' },
    { t: 'fill', q: "I'm ___, thank you.", a: ['fine', 'good', 'well', 'great', 'ok', 'okay'], pt: 'Estou bem, obrigada.' },
    { t: 'fill', q: 'Nice to ___ you.', a: ['meet'], pt: 'Prazer em conhecer você.' },
    { t: 'dic', a: 'Good morning' },
    { t: 'dic', a: 'Thank you' },
    { t: 'dic', a: 'How are you?' },
    { t: 'ord', a: 'Nice to meet you too', pt: 'O prazer é meu.' },
    { t: 'ord', a: 'Have a nice day', pt: 'Tenha um bom dia.' },
    { t: 'mc', q: 'Alguém diz “Thank you”. Você responde:', o: ["You're welcome", 'Please', 'Excuse me'], w: 'De nada é You’re welcome.' },
    { t: 'mc', q: 'Você quer passar entre as pessoas no metrô:', o: ['Excuse me', 'Good night', 'Not bad'], w: 'Excuse me pede licença.' },
    { t: 'match', p: [['See you later', 'até mais'], ['And you?', 'e você?'], ['Not bad', 'nada mal'], ['Excuse me', 'com licença']] },
    { t: 'fill', q: 'See you ___!', a: ['later', 'soon', 'tomorrow'], pt: 'Até mais!' },
    { t: 'mc', q: 'Uma pessoa gentil, bem-educada, é…', o: ['polite', 'educated', 'push'], w: 'Educated é quem tem estudo.' }
  ],
  conversa: { cena: 'Você acabou de chegar ao hotel, à noite. A professora faz o papel da recepcionista e quer saber como você está.', foco: 'greetings, how are you, nice to meet you, please, thank you, goodbye', roteiro: [['Good evening! Welcome to the hotel. How are you?', 'Boa noite! Bem-vinda ao hotel. Como vai?', "Good evening! I'm fine, thank you. And you?"], ["I'm fine, thanks. I'm Clara. Nice to meet you!", 'Estou bem, obrigada. Eu sou a Clara. Prazer!', "Nice to meet you too. I'm Luciana."], ['Have a nice stay, Luciana. Good night!', 'Boa estadia, Luciana. Boa noite!', 'Thank you. Good night!']] },
  fim: ['Ao chegar à noite: {Good evening}. Ao ir embora: {Good night}.', '{How are you?} pede {I’m fine, thank you. And you?}', 'No primeiro encontro: {Nice to meet you.}', 'Pare na consoante final: {good}, {night}, {meet}.'],
  tarefa: ['Cumprimente alguém da casa em inglês por três dias seguidos', 'Ouça o diálogo do hotel no modo lento e repita cada frase em voz alta', 'Ouça uma música em inglês de que você goste e tente pescar uma palavra da aula']
},
2: {
  resumo: 'Hoje você se apresenta: nome, de onde vem e o que faz. Tudo com um verbo só, o to be, que vale por “ser” e “estar”.',
  objetivos: ['Dizer nome, cidade, país e profissão', 'Usar I am e you are nas formas longa e curta', 'Perguntar e dizer “não” com o to be'],
  blocos: [
    { h: 'Um verbo que vale por dois', p: 'Em português separamos “sou” e “estou”. Em inglês é tudo {I am}. O sentido vem do resto da frase.', v: [['I am Brazilian.', 'eu sou brasileira', 'ai em brazílian'], ['I am tired.', 'eu estou cansada', 'ai em táierd'], ['You are nice.', 'você é legal', 'iú ar náis'], ['You are late.', 'você está atrasada', 'iú ar lêit']] },
    { h: 'A forma curta', p: 'Na fala, as palavras se juntam e o apóstrofo marca a letra que sumiu. Nós fazemos algo parecido quando dizemos “tô” em vez de “estou”.', v: [["I'm Luciana.", 'eu sou a Luciana', 'aim luciana'], ["You're right.", 'você está certa', 'iór ráit'], ["We're from Brazil.", 'nós somos do Brasil', 'uír from brazíl']] },
    { h: 'O “eu” não pode sumir', p: 'Em português dizemos “sou do Brasil”, sem o “eu”. Em inglês o sujeito é **obrigatório**: {I’m from Brazil.} E {I} é sempre maiúsculo, mesmo no meio da frase.', v: [["I'm from Brazil.", 'sou do Brasil', 'aim from brazíl'], ["I'm from Bahia.", 'sou da Bahia', 'aim from baía'], ['Where are you from?', 'de onde você é?', 'uér ar iú from']] },
    { h: 'Profissão pede a ou an', p: 'Nós dizemos “sou professora”. Eles dizem “sou **uma** professora”. Use {a} antes de som de consoante e {an} antes de som de vogal.', v: [["I'm a teacher.", 'sou professora', 'aim a títcher'], ["I'm a nurse.", 'sou enfermeira', 'aim a nârs'], ["I'm an engineer.", 'sou engenheira', 'aim en endjinír'], ["I'm a homemaker.", 'sou dona de casa', 'aim a rôum-mêiker'], ["I'm an artist.", 'sou artista', 'aim en ártist'], ["What's your job?", 'qual é o seu trabalho?', 'uóts iór djób']] },
    { h: 'Perguntar e negar', p: 'Em português só mudamos a entonação: “Você é daqui?”. Em inglês o verbo **troca de lugar**: {You are} vira {Are you}. Para negar, ponha {not} depois do verbo.', v: [['Are you Brazilian?', 'você é brasileira?', 'ar iú brazílian'], ['Yes, I am.', 'sim, sou', 'iés, ai em'], ["No, I'm not.", 'não, não sou', 'nou, aim nót'], ["I'm not American.", 'não sou americana', 'aim nót amérikan']] }
  ],
  pegadinhas: [
    ['Actually', '{Actually} não é “atualmente”. É **na verdade**: {Actually, I’m Brazilian.}'],
    ['College', '{College} é **faculdade**. Colégio é {school}.'],
    ['Yes, I’m', 'Na resposta curta afirmativa não se encurta: diga {Yes, I am}. Já no “não” pode: {No, I’m not}.'],
    ['Brazilian com maiúscula', 'Nacionalidade leva letra maiúscula em inglês: {Brazilian}, {American}.']
  ],
  dialogos: [
    { t: 'No avião', p: ['Tom', 'Luciana'], l: [[0, "Hi! I'm Tom. What's your name?", 'Oi! Eu sou o Tom. Qual é o seu nome?'], [1, "I'm Luciana. Nice to meet you.", 'Eu sou a Luciana. Prazer.'], [0, 'Nice to meet you too. Are you Spanish?', 'O prazer é meu. Você é espanhola?'], [1, "No, I'm not. I'm Brazilian.", 'Não, não sou. Sou brasileira.'], [0, 'Oh, nice! Where in Brazil?', 'Ah, que legal! De que lugar do Brasil?'], [1, "I'm from Bahia. And you?", 'Sou da Bahia. E você?'], [0, "I'm from London.", 'Eu sou de Londres.']] },
    { t: 'Na excursão ao museu de arte', p: ['Guide', 'Luciana'], l: [[0, 'Good morning! Are you with the group?', 'Bom dia! Você está com o grupo?'], [1, "Yes, I am. I'm Luciana.", 'Sim, estou. Eu sou a Luciana.'], [0, 'Welcome! Are you an artist?', 'Bem-vinda! Você é artista?'], [1, "No, I'm not. But I love art!", 'Não, não sou. Mas eu amo arte!'], [0, 'Are you on vacation?', 'Você está de férias?'], [1, 'Yes, I am.', 'Sim, estou.'], [0, 'Great! Are you ready?', 'Ótimo! Está pronta?'], [1, "Yes, I'm ready!", 'Sim, estou pronta!']] }
  ],
  ex: [
    { t: 'mc', q: '“Eu estou cansada” em inglês:', o: ['I am tired', 'I tired', 'Am tired'], w: 'Precisa do sujeito e do verbo.' },
    { t: 'fill', q: 'I ___ Brazilian.', a: ['am'], pt: 'Eu sou brasileira.' },
    { t: 'fill', q: 'You ___ late.', a: ['are'], pt: 'Você está atrasada.' },
    { t: 'mc', q: 'Qual frase está certa?', o: ["I'm from Brazil.", 'Am from Brazil.', 'I from Brazil.'], w: 'O I e o verbo são obrigatórios.' },
    { t: 'mc', q: 'I’m ___ engineer.', o: ['an', 'a', '(nada)'], w: 'Engineer começa com som de vogal.' },
    { t: 'mc', q: 'I’m ___ teacher.', o: ['a', 'an', '(nada)'], w: 'Teacher começa com som de consoante.' },
    { t: 'match', p: [['teacher', 'professora'], ['nurse', 'enfermeira'], ['artist', 'artista'], ['tired', 'cansada'], ['late', 'atrasada']] },
    { t: 'fill', q: '___ are you from?', a: ['where'], pt: 'De onde você é?' },
    { t: 'dic', a: "I'm from Brazil." },
    { t: 'dic', a: 'Where are you from?' },
    { t: 'dic', a: "No, I'm not." },
    { t: 'ord', a: 'Are you from London?', pt: 'Você é de Londres?' },
    { t: 'ord', a: 'I am not American', pt: 'Eu não sou americana.' },
    { t: 'mc', q: '“Actually, I’m Brazilian” quer dizer:', o: ['Na verdade, sou brasileira', 'Atualmente sou brasileira', 'Ainda sou brasileira'], w: 'Atualmente é currently.' },
    { t: 'mc', q: 'Are you Brazilian?', o: ['Yes, I am.', "Yes, I'm.", 'Yes, you are.'], w: 'A resposta curta com yes usa a forma inteira.' },
    { t: 'mc', q: 'College é…', o: ['faculdade', 'colégio', 'colega'], w: 'Colégio é school.' },
    { t: 'fill', q: "I'm ___ vacation.", a: ['on'], pt: 'Estou de férias.' },
    { t: 'match', p: [["I'm ready", 'estou pronta'], ["You're right", 'você está certa'], ["We're from Brazil", 'somos do Brasil'], ["I'm not American", 'não sou americana']] }
  ],
  conversa: { cena: 'Você está no avião. A passageira ao lado quer saber seu nome, de onde você é e o que você faz.', foco: 'to be with I and you, name, country, city, job, are you questions, short answers', roteiro: [["Hi! I'm Clara. What's your name?", 'Oi! Eu sou a Clara. Qual é o seu nome?', "Hi, Clara! I'm Luciana. Nice to meet you."], ['Nice to meet you! Where are you from?', 'Prazer! De onde você é?', "I'm from Brazil. And you?"], ["I'm from Canada. Are you on vacation?", 'Eu sou do Canadá. Você está de férias?', "Yes, I am. I'm on vacation."]] },
  fim: ['{I am} vale por “sou” e “estou”.', 'Nunca corte o sujeito: {I’m from Brazil.}', 'Pergunta inverte: {Are you…?} Negação leva {not}.', 'Profissão com {a} ou {an}: {I’m a teacher.}'],
  tarefa: ['Escreva cinco frases sobre você com {I’m}', 'Grave no celular sua apresentação em 20 segundos e ouça depois', 'Descubra como se diz a sua profissão em inglês e anote no caderno']
},
3: {
  resumo: 'Hoje entram os números, que aparecem no portão de embarque, no quarto, no preço e no telefone. E você aprende a soletrar o seu nome.',
  objetivos: ['Contar de 0 a 100', 'Dizer telefone, idade e preço', 'Soletrar nome e e-mail'],
  blocos: [
    { h: 'De 0 a 12: de cor', p: 'Como em português, os primeiros números têm nomes próprios. Toque em cada um e repita.', v: [['zero, one, two, three', '0, 1, 2, 3', 'zírou, uân, tú, frí (língua nos dentes)'], ['four, five, six', '4, 5, 6', 'fór, fáiv, síks'], ['seven, eight, nine', '7, 8, 9', 'séven, êit, náin'], ['ten, eleven, twelve', '10, 11, 12', 'tén, iléven, tuélv']] },
    { h: 'Teen ou ty?', p: 'De 13 a 19 terminam em **teen**, com a força no fim. As dezenas terminam em **ty**, com a força no começo. Na dúvida, pergunte: {One three or three zero?}', v: [['thirteen', '13', 'fâr-TÍN'], ['thirty', '30', 'FÂR-ri'], ['fifteen', '15', 'fif-TÍN'], ['fifty', '50', 'FÍF-ti'], ['sixteen', '16', 'siks-TÍN'], ['sixty', '60', 'SÍKS-ti']] },
    { h: 'Juntando dezenas', p: 'Nós dizemos “vinte **e** um”. Eles não usam “e”: {twenty-one}. Na escrita entra um hífen.', v: [['twenty-one', '21', 'tuénti-uân'], ['forty-five', '45', 'fórti-fáiv'], ['seventy-eight', '78', 'séventi-êit'], ['ninety-nine', '99', 'náinti-náin'], ['one hundred', '100', 'uân hândred']] },
    { h: 'Telefone, idade e preço', p: 'Telefone vai número a número, e o zero costuma virar {oh}. Na idade, nós “temos” anos, mas eles “**são**” anos: {I’m forty years old.}', v: [["What's your phone number?", 'qual é o seu telefone?', 'uóts iór fôun nâmber'], ['How old are you?', 'quantos anos você tem?', 'ráu ôuld ar iú'], ["I'm forty years old.", 'tenho quarenta anos', 'aim fórti íerz ôuld'], ['How much is it?', 'quanto custa?', 'ráu mâtch iz it'], ["It's ten dollars.", 'são dez dólares', 'its tén dólarz']] },
    { h: 'Soletrando', p: 'O nome das letras muda. Cuidado com o trio que confunde brasileiros: {A} soa “êi”, {E} soa “í”, {I} soa “ái”. No e-mail, @ é {at} e o ponto é {dot}.', v: [['How do you spell that?', 'como se soletra?', 'ráu du iú spél dét'], ['L, U, C, I, A, N, A', 'Luciana', 'él, iú, sí, ái, êi, én, êi'], ['at', '@ arroba', 'ét'], ['dot com', '.com', 'dót cóm'], ['Can you repeat, please?', 'pode repetir, por favor?', 'ken iú ripít, plíz']] }
  ],
  pegadinhas: [
    ['Tenho 40 anos', 'Não diga “I have 40 years”. Idade usa o to be: {I’m forty.}'],
    ['Data e date', '{Data} são **dados**. A data do calendário é {date}.'],
    ['Notice', '{Notice} é **aviso** ou “notar”. Notícia é {news}.'],
    ['Forty sem u', '{Four} e {fourteen} têm u, mas {forty} perdeu a letra.']
  ],
  dialogos: [
    { t: 'No balcão da locadora', p: ['Clerk', 'Luciana'], l: [[0, "What's your name, please?", 'Qual é o seu nome, por favor?'], [1, "I'm Luciana.", 'Eu sou a Luciana.'], [0, 'How do you spell that?', 'Como se soletra?'], [1, 'L, U, C, I, A, N, A.', 'L, U, C, I, A, N, A.'], [0, "Thank you. And what's your phone number?", 'Obrigada. E qual é o seu telefone?'], [1, "It's five five five, oh one four two.", 'É 555-0142.'], [0, 'Perfect. Thank you!', 'Perfeito. Obrigada!']] },
    { t: 'Na loja de materiais de arte', p: ['Seller', 'Luciana'], l: [[1, 'Excuse me. How much is the brush?', 'Com licença. Quanto custa o pincel?'], [0, "It's fifteen dollars.", 'São quinze dólares.'], [1, 'Sorry, fifteen or fifty?', 'Desculpe, quinze ou cinquenta?'], [0, 'Fifteen. One five.', 'Quinze. Um, cinco.'], [1, 'Great! Two, please.', 'Ótimo! Dois, por favor.'], [0, "That's thirty dollars.", 'São trinta dólares.'], [1, 'Here you are. Thank you!', 'Aqui está. Obrigada!']] }
  ],
  ex: [
    { t: 'match', p: [['three', '3'], ['eight', '8'], ['twelve', '12'], ['twenty', '20'], ['one hundred', '100']] },
    { t: 'mc', q: 'Como se escreve 13?', o: ['thirteen', 'thirty', 'threeteen'], w: 'Thirty é 30.' },
    { t: 'mc', q: 'Fifty é…', o: ['50', '15', '5'], w: 'Ty é dezena. Fifteen é 15.' },
    { t: 'mc', q: 'Ouça e escolha o número.', s: 'sixteen', o: ['16', '60', '6'], w: 'Sixteen, com força no fim, é 16.' },
    { t: 'mc', q: 'Ouça e escolha o número.', s: 'forty', o: ['40', '14', '4'], w: 'Forty, com força no começo, é 40.' },
    { t: 'fill', q: 'Escreva 21 por extenso: ___', a: ['twenty-one', 'twenty one'], pt: 'vinte e um' },
    { t: 'fill', q: 'Escreva 40 por extenso: ___', a: ['forty'], pt: 'quarenta' },
    { t: 'fill', q: 'How ___ is it?', a: ['much'], pt: 'Quanto custa?' },
    { t: 'mc', q: '“Tenho quarenta anos” é…', o: ["I'm forty years old", 'I have forty years', 'I forty years'], w: 'Idade usa o to be.' },
    { t: 'dic', a: 'How much is it?' },
    { t: 'dic', a: "It's ten dollars." },
    { t: 'dic', a: 'How do you spell that?' },
    { t: 'ord', a: "What's your phone number?", pt: 'Qual é o seu telefone?' },
    { t: 'ord', a: 'Can you repeat please?', pt: 'Pode repetir, por favor?' },
    { t: 'mc', q: 'Ouça a letra. Qual é?', s: 'E', o: ['E', 'I', 'A'], w: 'O nome da letra E soa “í”. O I soa “ái”.' },
    { t: 'mc', q: 'No e-mail, o símbolo @ se lê…', o: ['at', 'dot', 'oh'], w: 'Dot é o ponto.' },
    { t: 'match', p: [['date', 'data do calendário'], ['data', 'dados'], ['news', 'notícia'], ['notice', 'aviso']] },
    { t: 'fill', q: 'How ___ are you?', a: ['old'], pt: 'Quantos anos você tem?' }
  ],
  conversa: { cena: 'Você está no balcão de informações. A atendente preenche uma ficha e pede seu nome soletrado e um telefone. Use dados inventados.', foco: 'numbers 0 to 100, spelling a name, phone number (tell her to invent it), prices, how much is it', roteiro: [['Hello! What is your name, and how do you spell it?', 'Olá! Qual é o seu nome e como se soletra?', "Hello! I'm Luciana. L, U, C, I, A, N, A."], ["Thank you! What's your phone number? You can invent it.", 'Obrigada! Qual é o seu telefone? Pode inventar.', "It's five five five, oh one four two."], ['The city map is fifteen dollars. Is that OK?', 'O mapa da cidade custa quinze dólares. Pode ser?', 'Fifteen or fifty? Sorry, can you repeat, please?']] },
  fim: ['{Thirteen} tem força no fim, {thirty} no começo.', 'Sem “e” nas dezenas: {twenty-one}.', 'Idade com to be: {I’m forty years old.}', 'Não entendeu? {Can you repeat, please?}'],
  tarefa: ['Leia em voz alta três números que você vir na rua: placa, preço, ônibus', 'Soletre seu nome completo três vezes, sem olhar', 'Escreva por extenso as idades de quatro pessoas da família']
}
};
