// Content Collections - Easy to edit data for the portfolio

export interface Book {
  id: string;
  titulo: string;
  ano: string;
  categoria: string;
  sinopse: string;
  capa: string;
  status: 'publicado' | 'em-edicao';
  destaque?: 'mais-procurado' | 'mais-recente' | 'escolas';
  links: {
    comprar?: string;
    release?: string;
    imprensa?: string;
  };
}

export interface Evento {
  id: string;
  titulo: string;
  tipo: 'palestra' | 'bienal' | 'oficina' | 'encontro' | 'turma' | 'bastidor' | 'lancamento';
  local: string;
  data: string;
  descricao: string;
  imagens: string[];
}

export interface Servico {
  id: string;
  nome: string;
  subtitulo: string;
  descricao: string;
  entregas: string[];
  cta: string;
  ctaAction: string;
  icone: string;
}

export const livros: Book[] = [
  {
    id: '1',
    titulo: 'Toby the Brave and the Enchanted Grove',
    ano: '2024',
    categoria: 'Infantil',
    sinopse: 'In a magical realm, Toby explores an enchanted forest and discovers radiant friends. Yet, a villain threatens a mystical spring. With his friends\' help, Toby confronts the villain, safeguards the spring, and learns about courage and friendship. "Toby the Brave and the Enchanted Grove" is an adventure brimming with magic and heartwarming lessons.',
    capa: '/livros/toby-brave.jpg',
    status: 'publicado',
    destaque: 'mais-recente',
    links: { comprar: '#', release: '#' }
  },
  {
    id: '2',
    titulo: 'O Menino Que Não Acredita em Deus',
    ano: '2020',
    categoria: 'Autobiografia',
    sinopse: 'O que se passa na cabeça de um menino de 14 anos, negro, Afro-Angolano, nascido em uma família religiosa, em que o amor era sinônimo de ser espancado? Quem, vivendo em uma situação dessa, não questionaria sobre os princípios religiosos? Com fúria em seus olhos e pensamento filosófico; desde cedo, usou a mente para que o tempo ficasse a seu favor. Quando se depara com dificuldades que o levam a tomar decisões difíceis, nas quais tem que escolher, ele passou a ser sua prioridade, e suas crenças seguiram outro rumo, enquanto sua família movimenta-se para um plano maior.',
    capa: '/livros/menino-nao-acredita-deus.jpg',
    status: 'publicado',
    destaque: 'mais-procurado',
    links: { comprar: '#', release: '#', imprensa: '#' }
  },
  {
    id: '3',
    titulo: 'O Homem Ainda Não Acredita em Deus',
    ano: '2023',
    categoria: 'Ficção',
    sinopse: 'Continuação da jornada espiritual e filosófica, agora na perspectiva adulta do protagonista.',
    capa: '/livros/homem-nao-acredita-deus.jpg',
    status: 'publicado',
    links: { comprar: '#' }
  },
  {
    id: '4',
    titulo: 'A Heresia das Palavras',
    ano: '2021',
    categoria: 'Poesia',
    sinopse: 'O segredo não é o cerne de tudo. "Nostis Omnia Perdet Omnia" conhecer tudo é perder tudo. No entanto, não é o entendimento total que se revela. Há algo além, um enigma distante, que permanece fora do alcance de quem busca simplesmente saber. Não há garantia de que a verdade será encontrada; apenas que sua presença, uma vez tocada, altera o curso inevitável de quem a procura. Muitos seguirão esse caminho, alguns até esquecerão o que buscavam. O risco não está na busca, mas no que pode ser deixado para trás, quando nada mais resta.',
    capa: '/livros/heresia-palavras.jpg',
    status: 'publicado',
    links: { comprar: '#', release: '#' }
  },
  {
    id: '5',
    titulo: 'Psicose',
    ano: '2020',
    categoria: 'Contos',
    sinopse: '"Psicose" é uma coletânea envolvente de contos que mergulha nas profundezas da mente humana. Nessa jornada repleta de mistério e suspense, segredos ancestrais, desejos proibidos e identidades em transformação desafiam os limites da realidade. Com uma escrita visceral e prosa envolvente, cada história nos leva a explorar os recessos mais sombrios da psique, revelando conexões surpreendentes e levantando questões sobre a natureza da própria existência. Prepare-se para se perder em um mundo de intriga e revelações chocantes, enquanto desvenda os enigmas ocultos por trás das palavras.',
    capa: '/livros/psicose.jpg',
    status: 'publicado',
    links: { comprar: '#' }
  },
  {
    id: '6',
    titulo: '300 Milhões de Anos: África em Prosa',
    ano: '2019',
    categoria: 'Poesia e Prosa',
    sinopse: 'Uma viagem literária pela história do continente africano através de narrativas entrelaçadas.',
    capa: '/livros/300-milhoes-anos.jpg',
    status: 'publicado',
    destaque: 'escolas',
    links: { comprar: '#', release: '#', imprensa: '#' }
  },
  {
    id: '7',
    titulo: 'Cresça com as Dificuldades',
    ano: '2018',
    categoria: 'Autoajuda',
    sinopse: 'Ninguém sai da vida sem tropeços. Este livro fala disso sem rodeios: as dores, as quedas e os dias que parecem não acabar. Mas mostra como essas pancadas nos moldam, nos fortalecem e nos levam mais longe. Com histórias reais e passos práticos, você vai aprender a se levantar, transformar o caos em força e crescer de verdade porque o caminho duro é o que nos faz quem somos.',
    capa: '/livros/cresca-dificuldades.jpg',
    status: 'publicado',
    links: { comprar: '#' }
  },
  {
    id: '8',
    titulo: 'Versos para Elas',
    ano: '2017',
    categoria: 'Poesia',
    sinopse: 'Aqui, as mulheres não cabem só em março. Elas pulsam em cada poema, mostrando a força quieta de quem cuida, luta e sonha dia a dia. Da mãe que segura o mundo nos ombros à amiga que te faz rir nas noites ruins, esses versos capturam o que elas são de verdade: reais, profundas, cheias de vida. Leia e sinta essa essência no peito, o ano inteiro.',
    capa: '/livros/versos-para-elas.jpg',
    status: 'publicado',
    links: { comprar: '#', release: '#' }
  },
  {
    id: '9',
    titulo: 'Coletânea dos Novos Escritores Angolanos',
    ano: '2016',
    categoria: 'Poesias e Prosas',
    sinopse: 'É uma obra literária que reúne poemas e contos de escritores angolanos emergentes, produzidos dentro e fora de Angola. A coletânea abrange todos os gêneros literários de escritores, estudantes, pesquisadores e amantes da literatura angolana, na diáspora e em Angola, prestando uma homenagem especial aos primeiros movimentos literários do país. O objetivo da coletânea é promover e celebrar a riqueza da literatura angolana, unindo vozes diversas e proporcionando uma plataforma inclusiva para os talentos literários que buscam seu lugar na tradição literária angolana. A coletânea tem dois volumes atualmente (2023 e 2024), organizada, produzida e editada pelo diretor editorial Pau de Cabinda.',
    capa: '/livros/fragmentos-vidas.jpg',
    status: 'publicado',
    links: { comprar: '#' }
  },
  {
    id: '10',
    titulo: 'Contos para Minha Filha',
    ano: '2014',
    categoria: 'Infantil',
    sinopse: 'Contos para minha filha é um livro para crianças, adolescentes e adultos, que oferece uma jornada emocionante através do continente africano, com histórias incríveis e personagens memoráveis. Desde o nascimento de uma criança até a adolescência, e do crescimento de uma menina bailarina até se tornar uma estrela mundial. O livro também inclui histórias sobre a culinária africana, a cerimônia de nascimento e as brincadeiras das crianças nos anos 80 e 90, além de contar sobre os super-heróis africanos e como eles inspiraram os heróis modernos. Cada história é uma janela para o mundo africano, repleto de aventura, mistério e sabedoria. Os leitores terão a oportunidade de explorar os costumes e tradições do continente e desvendar seus tesouros escondidos nos países. Este livro é uma oportunidade para crianças, adolescentes e adultos mergulharem em um mundo encantado e descobrirem as maravilhas de África.',
    capa: '/livros/contos-minha-filha.jpg',
    status: 'publicado',
    links: { comprar: '#', release: '#' }
  },
  {
    id: '11',
    titulo: 'O Peso de Ser Deus',
    ano: '2024',
    categoria: 'Ficção',
    sinopse: 'E se ser Deus fosse um fardo? Todo mundo quer poder, mas ninguém fala sobre o peso de carregá-lo. Ninguém avisa que, no topo, o ar é rarefeito, a solidão é esmagadora e os olhares esperam que você nunca tropece porque um erro de Deus não é erro, é tragédia. Este livro não vem com respostas prontas, não traz heróis intocáveis nem verdades absolutas. Aqui, o divino sangra, duvida, cansa. Aqui, o poder cobra um preço alto demais, e a fé, quando cega, pode destruir tudo ao redor. O peso de ser Deus não é uma leitura confortável. É um convite para questionar tudo o que você já acreditou sobre destino, conhecimento e sacrifício.',
    capa: '/livros/peso-ser-deus.jpg',
    status: 'publicado',
    links: { comprar: '#' }
  },
  {
    id: '12',
    titulo: 'O Black Power',
    ano: '2024',
    categoria: 'Infantil',
    sinopse: 'Zaki tem um Black mágico que não para de crescer e brilhar! Junte-se a ele nesta aventura musical cheia de alegria, autoestima e descobertas incríveis. Uma história para ler, cantar e se orgulhar de quem você é.',
    capa: '/livros/black-power.jpg',
    status: 'publicado',
    links: { comprar: '#' }
  },
  {
    id: '13',
    titulo: 'Mila e o Pó de Imaginação',
    ano: '2024',
    categoria: 'Infantil',
    sinopse: 'Este livro é um espelho mágico, nele, a pequena Morena se transforma em uma princesa africana, descobrindo o brilho de sua própria coroa e a beleza poderosa de sua herança. É uma aventura onde a imaginação celebra a identidade negra, o cabelo crespo e os traços fortes. Para pais, mães e educadores, esta história é uma ferramenta vital. Ela ressalta a importância de semear a autoestima e a representatividade em casa, na escola e na comunidade. Ao verem princesas de pele de ébano voando, todas as crianças negras e não-negras aprendem que a diversidade é a verdadeira realeza do mundo. Com isso, Cultive a coroa que já existe. A realeza reside na história que contamos sobre nós mesmos.',
    capa: '/livros/mila-po-imaginacao.jpg',
    status: 'publicado',
    links: { comprar: '#' }
  },
  {
    id: '14',
    titulo: 'Tales for My Daughter',
    ano: '2024',
    categoria: 'Infantil',
    sinopse: 'Welcome to the enchanted world of African tales! Get ready to embark on a thrilling journey through a continent filled with incredible stories and memorable characters. Learn the story of a baby born under unexpected circumstances, follow the ballerina girl who became a world star, and be enchanted by the story of the grandmother who tells stories around a campfire in Africa. Discover the secrets of African cuisine, and marvel at African heroes who possess astonishing powers.',
    capa: '/livros/tales-for-my-daughter.jpg',
    status: 'publicado',
    links: { comprar: '#', release: '#' }
  }
];

export const servicos: Servico[] = [
  {
    id: '1',
    nome: 'Publicação de Livro',
    subtitulo: 'Da ideia à realização',
    descricao: 'Acompanhamento completo do processo editorial, desde a concepção até a publicação final.',
    entregas: [
      'Leitura crítica do manuscrito',
      'Preparação e edição de texto',
      'Orientação de publicação',
      'Planejamento editorial estratégico'
    ],
    cta: 'Quero publicar meu livro',
    ctaAction: 'publicacao',
    icone: 'book'
  },
  {
    id: '2',
    nome: 'Consultoria',
    subtitulo: 'Da idealização à construção em ação',
    descricao: 'Mentoria personalizada para escritores em qualquer estágio de suas carreiras literárias.',
    entregas: [
      'Mentoria individual',
      'Organização de projeto literário',
      'Revisão estratégica',
      'Plano de carreira literária'
    ],
    cta: 'Agendar consultoria',
    ctaAction: 'consultoria',
    icone: 'lightbulb'
  },
  {
    id: '3',
    nome: 'Palestra',
    subtitulo: 'Eventos literários e atividades acadêmicas',
    descricao: 'Apresentações envolventes sobre literatura, cultura africana e diáspora.',
    entregas: [
      'Palestras em eventos',
      'Oficinas de escrita criativa',
      'Mesas de debate',
      'Formação docente'
    ],
    cta: 'Convidar para palestra',
    ctaAction: 'palestra',
    icone: 'mic'
  }
];

export const eventos: Evento[] = [
  {
    id: '1',
    titulo: 'FLIM - Maringá - PR',
    tipo: 'encontro',
    local: 'Maringá, PR',
    data: '2026',
    descricao: 'FLIM - Maringá - PR',
    imagens: [
      '/eventos/flim-maringa/capa.jpeg',
      '/eventos/flim-maringa/foto-1.jpeg',
      '/eventos/flim-maringa/foto-2.jpeg',
      '/eventos/flim-maringa/foto-3.jpeg',
      '/eventos/flim-maringa/foto-4.jpeg',
      '/eventos/flim-maringa/foto-5.jpeg',
      '/eventos/flim-maringa/foto-6.jpeg',
    ]
  },
  {
    id: '2',
    titulo: 'Palestra sobre literaturas africanas em língua portuguesa - UNEB - Bahia',
    tipo: 'palestra',
    local: 'UNEB, Bahia',
    data: '2026',
    descricao: 'Palestra sobre literaturas africanas em língua portuguesa - UNEB - Bahia',
    imagens: [
      '/eventos/palestra-uneb-bahia/capa.jpeg',
      '/eventos/palestra-uneb-bahia/foto-1.jpeg',
      '/eventos/palestra-uneb-bahia/foto-2.jpeg',
      '/eventos/palestra-uneb-bahia/foto-3.jpeg',
      '/eventos/palestra-uneb-bahia/foto-4.jpeg',
      '/eventos/palestra-uneb-bahia/foto-5.jpeg',
      '/eventos/palestra-uneb-bahia/foto-6.jpeg',
      '/eventos/palestra-uneb-bahia/foto-7.jpeg',
      '/eventos/palestra-uneb-bahia/foto-8.jpeg',
      '/eventos/palestra-uneb-bahia/foto-9.jpeg',
      '/eventos/palestra-uneb-bahia/foto-10.jpeg',
    ]
  },
  {
    id: '3',
    titulo: 'FLIPF - BAHIA',
    tipo: 'encontro',
    local: 'Bahia',
    data: '2026',
    descricao: 'FLIPF - BAHIA',
    imagens: [
      '/eventos/flipf-bahia/foto-1.jpeg',
      '/eventos/flipf-bahia/foto-2.jpeg',
      '/eventos/flipf-bahia/foto-3.jpeg',
      '/eventos/flipf-bahia/foto-4.jpeg',
      '/eventos/flipf-bahia/foto-5.jpeg',
      '/eventos/flipf-bahia/foto-6.jpeg',
      '/eventos/flipf-bahia/foto-7.jpeg',
      '/eventos/flipf-bahia/foto-8.jpeg',
    ]
  },
  {
    id: '4',
    titulo: 'BIBLIOTECA ESTADUAL DO CEARÁ - BECE',
    tipo: 'palestra',
    local: 'Fortaleza, CE',
    data: '2026',
    descricao: 'BIBLIOTECA ESTADUAL DO CEARÁ - BECE',
    imagens: [
      '/eventos/bece-ceara/media-1.jpeg',
      '/eventos/bece-ceara/media-2.jpeg',
      '/eventos/bece-ceara/media-3.jpeg',
      '/eventos/bece-ceara/media-4.jpeg',
      '/eventos/bece-ceara/media-5.jpeg',
      '/eventos/bece-ceara/media-6.mp4',
    ]
  },
  {
    id: '5',
    titulo: 'FLICA',
    tipo: 'encontro',
    local: 'Cachoeira, Bahia',
    data: '2026',
    descricao: 'FLICA',
    imagens: [
      '/eventos/flica/media-1.mp4',
      '/eventos/flica/media-2.mp4',
      '/eventos/flica/media-3.jpeg',
    ]
  },
  {
    id: '6',
    titulo: 'Banca de TCC',
    tipo: 'encontro',
    local: 'Curitiba, PR',
    data: '2024',
    descricao: 'Participação em banca de TCC',
    imagens: [
      '/eventos/banca-tcc/foto-1.jpeg',
      '/eventos/banca-tcc/foto-2.jpeg',
    ]
  },
  {
    id: '7',
    titulo: 'OFF BIENAL - CURITIBA - PR',
    tipo: 'bienal',
    local: 'Curitiba, PR',
    data: '2026',
    descricao: 'OFF BIENAL - CURITIBA - PR',
    imagens: [
      '/eventos/off-bienal-curitiba/media-1.mp4',
      '/eventos/off-bienal-curitiba/media-2.mp4',
      '/eventos/off-bienal-curitiba/media-3.mp4',
      '/eventos/off-bienal-curitiba/media-4.jpeg',
    ]
  },
  {
    id: '8',
    titulo: 'FLIPOÇOS - Minas Gerais',
    tipo: 'bienal',
    local: 'Poços de Caldas, MG',
    data: '2026',
    descricao: 'Participação na Feira Internacional no Livro de Poços de Caldas - Flipoços',
    imagens: [
      '/eventos/flipocos-minas/capa.jpeg',
    ]
  },
];

export const formacoes = [
  { id: '1', titulo: 'Doutorando em Estudos Literários', instituicao: 'UFPR', periodo: 'Em andamento', tipo: 'doutorado' },
  { id: '2', titulo: 'Mestre em Estudos da Linguagem', instituicao: 'UNILAB', periodo: '2020-2022', tipo: 'mestrado' },
  { id: '3', titulo: 'Graduado em Letras — Língua Portuguesa', instituicao: 'UNILAB', periodo: '2015-2019', tipo: 'graduacao' },
  { id: '4', titulo: 'Especialista em Ensino de Língua e Literatura', instituicao: 'UFPA', periodo: '2019-2020', tipo: 'especializacao' },
  { id: '5', titulo: 'Especialista em Gestão Escolar', instituicao: 'UFNT', periodo: '', tipo: 'especializacao' }
];

export const vinculos = [
  { id: '1', titulo: 'Docente', instituicao: 'Academia de Gestão e Administração — ADMANGOLA' },
  { id: '2', titulo: 'Membro', instituicao: 'CEAP — Centro de Estudos Afro-Portugueses' },
  { id: '3', titulo: 'Coordenador', instituicao: 'Centro Literário dos Autores Angolanos' },
  { id: '4', titulo: 'Membro', instituicao: 'Grupo GEREL (Pós-Crítica) — UNEB' },
  { id: '5', titulo: 'Diretor', instituicao: 'Editora Afrobooks' },
  { id: '6', titulo: 'Diretor Editorial', instituicao: 'Editora Terapia Lírica' }
];

export const atualidades = [
  {
    id: '1',
    titulo: 'Curador do espaço "Vozes Negras"',
    descricao: 'Bienal Internacional do Livro do Paraná',
    detalhes: 'Curadoria focada em debates sobre literatura afro-brasileira, africana e diaspórica, promovendo o protagonismo negro na cena literária nacional.',
    icone: 'star'
  },
  {
    id: '2',
    titulo: 'Professor de Literaturas Africanas',
    descricao: 'Em Língua Portuguesa',
    detalhes: 'Ensino voltado para vozes independentes e narrativas de resistência, explorando a riqueza das literaturas do continente africano.',
    icone: 'graduation-cap'
  },
  {
    id: '3',
    titulo: 'Professor do Curso de Aperfeiçoamento',
    descricao: 'UFPR — Universidade Federal do Paraná',
    detalhes: 'Formação continuada em temas de identidade, cultura afrodiaspórica e literatura como ferramenta de transformação social.',
    icone: 'book-open'
  },
  {
    id: '4',
    titulo: 'Diretor da Editora Afrobooks',
    descricao: 'CEO e Fundador',
    detalhes: 'Selo editorial voltado a autores afrodescendentes e africanos independentes, promovendo oficinas e fomento à leitura e escrita.',
    icone: 'briefcase'
  }
];

export const artigos = [
  { id: '1', titulo: 'Memórias da infância na narrativa: "O nascer do sol" de Luandino Vieira' },
  { id: '2', titulo: 'Literatura angolana e o mercado editorial brasileiro: coleção de autores africanos (Editora Ática)' },
  { id: '3', titulo: 'Desconstrução da identidade colonial nas literaturas africanas contemporâneas' },
  { id: '4', titulo: 'Literatura e linguística na era da IA: assistência à escrita e impacto na criatividade no ensino' },
  { id: '5', titulo: 'Nome e Identidade Cultural em Angola: O Papel do Nome em Kikongo Como Símbolo de Preservação Cultural Bakongo' },
  { id: '6', titulo: 'NOME E IDENTIDADE CULTURAL EM ANGOLA O PAPEL DO NOME EM KIKONGO COMO SÍMBOLO DE PRESERVAÇÃO CULTURAL BAKONGO' }
];

export const areas = [
  'Literatura afro-brasileira',
  'Literatura africana',
  'Diáspora',
  'Curadoria cultural',
  'Ensino',
  'Editorial',
  'Consultoria',
  'Palestras'
];

export const fotosPessoais = [
  { id: '1', imagem: '/fotos-pessoais/foto-1.jpeg', descricao: 'Momento especial' },
  { id: '2', imagem: '/fotos-pessoais/foto-2.jpeg', descricao: 'Registro pessoal' },
  { id: '3', imagem: '/fotos-pessoais/foto-3.jpeg', descricao: 'Bastidores' },
  { id: '4', imagem: '/fotos-pessoais/foto-4.jpeg', descricao: 'Momento de inspiração' },
  { id: '5', imagem: '/fotos-pessoais/foto-5.jpeg', descricao: 'Registro especial' },
  { id: '6', imagem: '/fotos-pessoais/foto-6.jpeg', descricao: 'Dia a dia' },
  { id: '7', imagem: '/fotos-pessoais/foto-7.jpeg', descricao: 'Momento criativo' },
  { id: '8', imagem: '/fotos-pessoais/foto-8.jpeg', descricao: 'Registro pessoal' },
];

export const faq = [
  {
    pergunta: 'Como funciona a consultoria editorial?',
    resposta: 'A consultoria começa com um diagnóstico do seu projeto literário. Após análise inicial, desenvolvemos um plano personalizado que pode incluir leitura crítica, orientação de publicação e estratégias de mercado.'
  },
  {
    pergunta: 'Qual o prazo para leitura crítica de um manuscrito?',
    resposta: 'O prazo varia de acordo com a extensão do texto, mas geralmente entre 15 a 30 dias úteis para uma análise completa com devolutiva detalhada.'
  },
  {
    pergunta: 'Vocês publicam autores iniciantes?',
    resposta: 'Sim! A Editora Afrobooks tem um selo dedicado a novos talentos, especialmente vozes afrodescendentes e africanas. Entre em contato para saber mais sobre nosso processo de seleção.'
  },
  {
    pergunta: 'Como contratar uma palestra?',
    resposta: 'Preencha o formulário de contato com detalhes sobre o evento (data, local, público, tema desejado). Respondemos em até 48 horas com disponibilidade e proposta.'
  },
  {
    pergunta: 'Há cursos online disponíveis?',
    resposta: 'Periodicamente oferecemos oficinas e cursos online sobre escrita criativa, literatura africana e técnicas editoriais. Siga nossas redes sociais para ficar por dentro.'
  },
  {
    pergunta: 'Qual o valor dos serviços?',
    resposta: 'Os valores variam conforme o serviço e escopo do projeto. Após o briefing inicial, enviamos uma proposta detalhada sem compromisso.'
  }
];

export const contatos = {
  telefone: '+55 85 991992097',
  emails: ['pcabinda26@gmail.com', 'afroboooks@gmail.com'],
  website: 'editoraafrobooks.com.br',
  cnpj: '52.018.938/0001-32',
  endereco: 'Rua Saldanha Marinho 764 — Curitiba/PR',
  redes: {
    instagram: 'https://www.instagram.com/pau_de_cabinda_?igsh=dWw0dHZxbGgwNm81',
    youtube: '#',
    linkedin: 'www.linkedin.com/in/mbiavanga-garcia-026852148',
    facebook: 'https://www.facebook.com/stressmugaby.dorap',
    tiktok: '#'
  }
};
