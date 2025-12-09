/* ============================================================
   PERSISTÊNCIA DE DADOS (LocalStorage)
============================================================ */
function loadData() {
  const localData = localStorage.getItem('newsData');
  if (localData) {
    return JSON.parse(localData);
  }
  return [
    // ============================================================
    // NOTÍCIAS INICIAIS (ID 1 a 5)
    // ============================================================
    {
      id: 1,
      title: "IA supera médicos em diagnósticos pela primeira vez",
      description: "Modelo clínico de IA acerta 92% dos casos — novo recorde.",
      content:
        "Um novo modelo de Inteligência Artificial alcançou a marca histórica de 92% de precisão em diagnósticos complexos. Este avanço representa um marco significativo na aplicação de IA na medicina, prometendo revolucionar a forma como diagnósticos são realizados em hospitais ao redor do mundo.",
      category: "IA",
      image: "https://picsum.photos/800/400?random=1",
      featured: true,
      date: "2025-01-12",
      views: 0,
      tags: ["IA", "Medicina", "Diagnóstico", "Saúde"],
    },
    {
      id: 2,
      title: "Python 4.0 chega mais rápido e poderoso",
      description: "Novas melhorias tornam o Python até 4x mais rápido.",
      content:
        "O Python 4.0 traz performance amplificada, novo sistema de concorrência e avanços em tipagem estática. A comunidade de desenvolvedores está animada com as melhorias que prometem tornar a linguagem ainda mais eficiente para projetos de grande escala.",
      category: "Programação",
      image: "https://picsum.photos/800/400?random=2",
      featured: false,
      date: "2025-01-10",
      views: 0,
      tags: ["Python", "Programação", "Performance"],
    },
    {
      id: 3,
      title: "Novo ataque zero-day ameaça empresas",
      description: "Vulnerabilidade crítica atinge Windows e Linux.",
      content:
        "Uma falha zero-day foi descoberta em larga escala afetando serviços corporativos. Especialistas em segurança recomendam atualização imediata dos sistemas e implementação de medidas de proteção adicionais para mitigar os riscos.",
      category: "Cybersegurança",
      image: "https://picsum.photos/800/400?random=3",
      featured: true,
      date: "2025-01-08",
      views: 0,
      tags: ["Segurança", "Zero-day", "Vulnerabilidade"],
    },
    {
      id: 4,
      title: "Review: iPhone 17 Pro Max",
      description: "Novo modelo promete bateria de 3 dias.",
      content:
        "O iPhone 17 Pro Max surpreende pela eficiência energética e câmera computacional. Com um design refinado e recursos inovadores, este modelo estabelece novos padrões para smartphones premium no mercado.",
      category: "Reviews",
      image: "https://picsum.photos/800/400?random=4",
      featured: false,
      date: "2025-01-05",
      views: 0,
      tags: ["iPhone", "Apple", "Smartphone", "Review"],
    },
    {
      id: 5,
      title: "Óculos AR promete substituir o smartphone",
      description: "Leve, rápido e alimentado por IA.",
      content:
        "O novo gadget de realidade aumentada possui lentes ultrafinas e exibe notificações no campo de visão. A tecnologia promete transformar a forma como interagimos com o mundo digital, integrando informações diretamente ao nosso campo visual.",
      category: "Gadgets",
      image: "https://picsum.photos/800/400?random=5",
      featured: true,
      date: "2025-01-03",
      views: 0,
      tags: ["AR", "Realidade Aumentada", "Gadgets", "Inovação"],
    },

    // ============================================================
    // NOTÍCIAS ADICIONAIS (ID 6 a 25)
    // ============================================================

    // --- IA (Inteligência Artificial) ---
    {
      id: 6,
      title: "ChatGPT-5 lançado com capacidades multimodais avançadas",
      description: "Nova versão entende vídeo, áudio e imagens simultaneamente.",
      content:
        "A OpenAI anunciou o lançamento do ChatGPT-5, que traz capacidades multimodais revolucionárias. O modelo consegue processar vídeos, áudio e imagens em tempo real, oferecendo respostas contextualizadas e precisas. A nova versão também apresenta melhorias significativas em raciocínio lógico e compreensão de contextos complexos.",
      category: "IA",
      image: "https://picsum.photos/800/400?random=6",
      featured: true,
      date: "2025-01-15",
      views: 0,
      tags: ["IA", "ChatGPT", "OpenAI", "Multimodal"],
    },
    {
      id: 11,
      title: "Google anuncia chip quântico com 1000 qubits",
      description: "Willow 2.0 promete resolver problemas impossíveis para computadores clássicos.",
      content:
        "O Google apresentou o Willow 2.0, seu mais novo chip de computação quântica com 1000 qubits estáveis. O processador é capaz de realizar cálculos que levariam bilhões de anos em supercomputadores tradicionais em questão de minutos. A tecnologia tem aplicações em criptografia, descoberta de medicamentos e otimização de sistemas complexos.",
      category: "IA",
      image: "https://picsum.photos/800/400?random=11",
      featured: true,
      date: "2025-01-07",
      views: 0,
      tags: ["Quântica", "Google", "Processadores", "Tecnologia"],
    },
    {
      id: 17,
      title: "IA cria vacina contra câncer em tempo recorde",
      description: "Tratamento personalizado desenvolvido em 48 horas.",
      content:
        "Pesquisadores utilizaram inteligência artificial para desenvolver uma vacina personalizada contra câncer em apenas 48 horas. O sistema analisa o DNA do tumor e cria uma vacina específica para cada paciente. Os primeiros testes clínicos mostraram taxa de sucesso de 87%, representando um avanço revolucionário no tratamento oncológico.",
      category: "IA",
      image: "https://picsum.photos/800/400?random=17",
      featured: true,
      date: "2024-12-26",
      views: 0,
      tags: ["IA", "Saúde", "Câncer", "Medicina"],
    },
    {
      id: 22,
      title: "DeepMind resolve problema matemático de 100 anos",
      description: "IA demonstra teorema que desafiava matemáticos por um século.",
      content:
        "A DeepMind anunciou que sua IA conseguiu resolver um problema matemático que desafiava pesquisadores há mais de 100 anos. O sistema utilizou técnicas de aprendizado por reforço para explorar bilhões de possibilidades e encontrar uma demonstração válida. A descoberta abre portas para novos avanços em matemática pura e aplicada.",
      category: "IA",
      image: "https://picsum.photos/800/400?random=22",
      featured: false,
      date: "2024-12-16",
      views: 0,
      tags: ["DeepMind", "Matemática", "IA", "Pesquisa"],
    },

    // --- Programação ---
    {
      id: 7,
      title: "Rust se torna linguagem mais amada por desenvolvedores",
      description: "Pesquisa Stack Overflow 2025 revela preferência crescente.",
      content:
        "Pelo sexto ano consecutivo, Rust conquista o título de linguagem de programação mais amada pelos desenvolvedores. A linguagem se destaca por sua segurança de memória, performance excepcional e sistema de tipos robusto. Grandes empresas como Microsoft, Amazon e Google estão adotando Rust em projetos críticos.",
      category: "Programação",
      image: "https://picsum.photos/800/400?random=7",
      featured: false,
      date: "2025-01-14",
      views: 0,
      tags: ["Rust", "Programação", "Stack Overflow", "Linguagens"],
    },
    {
      id: 12,
      title: "TypeScript 6.0 traz inferência de tipos ainda mais poderosa",
      description: "Nova versão reduz necessidade de anotações manuais.",
      content:
        "A Microsoft lançou o TypeScript 6.0 com melhorias significativas no sistema de inferência de tipos. A nova versão consegue deduzir tipos complexos automaticamente, reduzindo a necessidade de anotações manuais em até 60%. Também foram adicionados novos recursos de segurança e performance.",
      category: "Programação",
      image: "https://picsum.photos/800/400?random=12",
      featured: false,
      date: "2025-01-06",
      views: 0,
      tags: ["TypeScript", "JavaScript", "Microsoft", "Programação"],
    },
    {
      id: 18,
      title: "Go 2.0 lançado com suporte a genéricos melhorado",
      description: "Nova versão traz recursos esperados pela comunidade.",
      content:
        "O Google lançou o Go 2.0, a maior atualização da linguagem desde sua criação. A nova versão traz suporte aprimorado a genéricos, melhor tratamento de erros, e performance até 30% superior. A linguagem continua sendo a escolha preferida para desenvolvimento de microsserviços e aplicações cloud-native.",
      category: "Programação",
      image: "https://picsum.photos/800/400?random=18",
      featured: false,
      date: "2024-12-24",
      views: 0,
      tags: ["Go", "Golang", "Google", "Programação"],
    },
    {
      id: 23,
      title: "Svelte 5.0 supera React em popularidade",
      description: "Framework minimalista conquista desenvolvedores.",
      content:
        "O Svelte 5.0 ultrapassou o React em número de downloads semanais no npm, marcando uma mudança significativa no ecossistema JavaScript. O framework se destaca por sua simplicidade, performance superior e tamanho reduzido de bundle. Grandes empresas como Spotify e The New York Times já migraram projetos para Svelte.",
      category: "Programação",
      image: "https://picsum.photos/800/400?random=23",
      featured: true,
      date: "2024-12-14",
      views: 0,
      tags: ["Svelte", "JavaScript", "Frameworks", "Web"],
    },

    // --- Cybersegurança ---
    {
      id: 8,
      title: "Ransomware ataca hospitais em 15 países",
      description: "Grupo hacker exige US$ 50 milhões em criptomoedas.",
      content:
        "Um ataque coordenado de ransomware atingiu sistemas hospitalares em 15 países, criptografando dados críticos de pacientes e paralisando operações. O grupo responsável exige resgate de US$ 50 milhões. Autoridades internacionais de cibersegurança estão trabalhando em conjunto para identificar e neutralizar os atacantes.",
      category: "Cybersegurança",
      image: "https://picsum.photos/800/400?random=8",
      featured: true,
      date: "2025-01-13",
      views: 0,
      tags: ["Ransomware", "Segurança", "Hospitais", "Ciberataque"],
    },
    {
      id: 13,
      title: "Falha crítica no protocolo SSH afeta milhões de servidores",
      description: "CVE-2025-0001 permite execução remota de código.",
      content:
        "Uma vulnerabilidade crítica foi descoberta no protocolo SSH, afetando milhões de servidores ao redor do mundo. A falha, catalogada como CVE-2025-0001, permite que atacantes executem código remotamente sem autenticação. Patches de segurança já estão disponíveis e administradores devem atualizar seus sistemas imediatamente.",
      category: "Cybersegurança",
      image: "https://picsum.photos/800/400?random=13",
      featured: true,
      date: "2025-01-04",
      views: 0,
      tags: ["SSH", "Vulnerabilidade", "Segurança", "CVE"],
    },
    {
      id: 19,
      title: "Hackers roubam US$ 2 bilhões em criptomoedas",
      description: "Maior roubo da história atinge exchange descentralizada.",
      content:
        "Em um dos maiores ataques da história das criptomoedas, hackers conseguiram roubar US$ 2 bilhões de uma exchange descentralizada. O ataque explorou uma vulnerabilidade em contratos inteligentes. Especialistas alertam para a necessidade de auditorias mais rigorosas em protocolos DeFi.",
      category: "Cybersegurança",
      image: "https://picsum.photos/800/400?random=19",
      featured: true,
      date: "2024-12-22",
      views: 0,
      tags: ["Criptomoedas", "Hack", "DeFi", "Segurança"],
    },
    {
      id: 24,
      title: "Ataque DDoS massivo derruba serviços da AWS",
      description: "Ataque de 3.5 Tbps é o maior já registrado.",
      content:
        "A Amazon Web Services sofreu o maior ataque DDoS da história, com pico de 3.5 terabits por segundo. O ataque utilizou uma botnet de dispositivos IoT comprometidos e causou instabilidade em diversos serviços por mais de 6 horas. A AWS implementou novas medidas de mitigação para prevenir futuros ataques.",
      category: "Cybersegurança",
      image: "https://picsum.photos/800/400?random=24",
      featured: false,
      date: "2024-12-12",
      views: 0,
      tags: ["DDoS", "AWS", "Segurança", "Cloud"],
    },

    // --- Gadgets ---
    {
      id: 10,
      title: "Drone autônomo entrega medicamentos em áreas remotas",
      description: "Tecnologia salva vidas em regiões de difícil acesso.",
      content:
        "Uma startup desenvolveu drones autônomos capazes de entregar medicamentos em áreas remotas e de difícil acesso. Os dispositivos utilizam IA para navegação, evitar obstáculos e otimizar rotas. Já foram realizadas mais de 10 mil entregas bem-sucedidas em regiões rurais da África e Ásia.",
      category: "Gadgets",
      image: "https://picsum.photos/800/400?random=10",
      featured: false,
      date: "2025-01-09",
      views: 0,
      tags: ["Drones", "Saúde", "Tecnologia", "Inovação"],
    },
    {
      id: 15,
      title: "Smartwatch detecta doenças cardíacas com 98% de precisão",
      description: "Tecnologia pode salvar milhões de vidas.",
      content:
        "Um novo smartwatch desenvolvido por pesquisadores consegue detectar doenças cardíacas com 98% de precisão. O dispositivo utiliza sensores avançados e algoritmos de IA para monitorar batimentos cardíacos, pressão arterial e outros indicadores vitais. A tecnologia já salvou centenas de vidas ao alertar usuários sobre problemas antes que se tornassem críticos.",
      category: "Gadgets",
      image: "https://picsum.photos/800/400?random=15",
      featured: true,
      date: "2024-12-30",
      views: 0,
      tags: ["Smartwatch", "Saúde", "IA", "Wearables"],
    },
    {
      id: 16,
      title: "Meta lança óculos de realidade mista Orion",
      description: "Dispositivo une AR e VR em design compacto.",
      content:
        "A Meta revelou o Orion, seus óculos de realidade mista que combinam realidade aumentada e virtual em um único dispositivo. Com peso de apenas 85 gramas, os óculos oferecem campo de visão de 110 graus, rastreamento ocular avançado e integração total com o ecossistema Meta. O preço inicial é de US$ 1.499.",
      category: "Gadgets",
      image: "https://picsum.photos/800/400?random=16",
      featured: false,
      date: "2024-12-28",
      views: 0,
      tags: ["Meta", "AR", "VR", "Realidade Mista"],
    },
    {
      id: 21,
      title: "Robô humanóide trabalha em fábrica da Tesla",
      description: "Optimus Gen 3 realiza tarefas complexas com precisão.",
      content:
        "A Tesla começou a utilizar robôs humanóides Optimus Gen 3 em suas fábricas. Os robôs são capazes de realizar tarefas complexas de montagem, inspeção de qualidade e logística. Com altura de 1,73m e peso de 73kg, os robôs trabalham lado a lado com humanos, aumentando a produtividade em 40%.",
      category: "Gadgets",
      image: "https://picsum.photos/800/400?random=21",
      featured: true,
      date: "2024-12-18",
      views: 0,
      tags: ["Robótica", "Tesla", "Automação", "IA"],
    },

    // --- Reviews ---
    {
      id: 9,
      title: "Samsung Galaxy S25 Ultra: o melhor smartphone de 2025?",
      description: "Novo flagship traz câmera de 200MP e bateria de 6000mAh.",
      content:
        "A Samsung revelou o Galaxy S25 Ultra, seu smartphone mais avançado até hoje. Com câmera principal de 200MP, processador Snapdragon 8 Gen 4, bateria de 6000mAh e tela AMOLED de 6.9 polegadas com taxa de atualização de 144Hz, o dispositivo promete redefinir os padrões da indústria.",
      category: "Reviews",
      image: "https://picsum.photos/800/400?random=9",
      featured: false,
      date: "2025-01-11",
      views: 0,
      tags: ["Samsung", "Smartphone", "Galaxy", "Review"],
    },
    {
      id: 14,
      title: "Review: MacBook Pro M4 - O notebook mais rápido do mundo",
      description: "Novo chip da Apple supera todos os concorrentes.",
      content:
        "O MacBook Pro com chip M4 estabelece novos recordes de performance. Nos testes, o notebook superou todos os concorrentes em renderização de vídeo, compilação de código e processamento de IA. A bateria dura até  22 horas de uso contínuo, e o design permanece fino e leve. É o notebook definitivo para profissionais criativos e desenvolvedores.",
      category: "Reviews",
      image: "https://picsum.photos/800/400?random=14",
      featured: false,
      date: "2025-01-02",
      views: 0,
      tags: ["Apple", "MacBook", "M4", "Review"],
    },
    {
      id: 20,
      title: "Review: PlayStation 6 - A nova geração dos games",
      description: "Console da Sony traz gráficos fotorrealistas e 8K nativo.",
      content:
        "O PlayStation 6 chega ao mercado estabelecendo novos padrões para consoles. Com suporte a 8K nativo, ray tracing em tempo real, SSD de 4TB e processador customizado de 5nm, o console oferece experiência de jogo incomparável. Os primeiros títulos exclusivos mostram gráficos fotorrealistas que borram a linha entre jogos e realidade.",
      category: "Reviews",
      image: "https://picsum.photos/800/400?random=20",
      featured: false,
      date: "2024-12-20",
      views: 0,
      tags: ["PlayStation", "Sony", "Games", "Console"],
    },
    {
      id: 25,
      title: "Review: AirPods Pro 3 com cancelamento de ruído adaptativo",
      description: "Novos fones da Apple trazem IA para otimizar áudio.",
      content:
        "Os AirPods Pro 3 chegam com cancelamento de ruído adaptativo alimentado por IA, que se ajusta automaticamente ao ambiente. Os fones também trazem áudio espacial personalizado, bateria de 8 horas e novo design mais confortável. A qualidade sonora é excepcional, com graves profundos e agudos cristalinos.",
      category: "Reviews",
      image: "https://picsum.photos/800/400?random=25",
      featured: false,
      date: "2024-12-10",
      views: 0,
      tags: ["Apple", "AirPods", "Áudio", "Review"],
    },
    
    // ============================================================
    // NOVAS NOTÍCIAS ADICIONADAS (ID 26 a 45)
    // ============================================================

    // --- IA (Inteligência Artificial) ---
    {
      id: 26,
      title: "IA da Google cria música clássica indistinguível de compositores humanos",
      description: "Modelo 'Maestro' gera sinfonias completas com emoção e estrutura complexa.",
      content:
        "O novo modelo de IA da Google, apelidado de 'Maestro', demonstrou a capacidade de compor peças de música clássica que críticos e especialistas não conseguem distinguir de obras de compositores humanos. A tecnologia utiliza redes neurais profundas para aprender padrões de harmonia, melodia e orquestração, abrindo um novo campo na criação musical.",
      category: "IA",
      image: "https://picsum.photos/800/400?random=26",
      featured: true,
      date: "2024-12-08",
      views: 0,
      tags: ["IA", "Música", "Google", "Arte"],
    },
    {
      id: 27,
      title: "Algoritmo de IA prevê falhas em pontes com 99% de precisão",
      description: "Sistema monitora vibrações e estresse estrutural em tempo real.",
      content:
        "Um novo algoritmo de inteligência artificial está sendo testado para monitorar a integridade estrutural de pontes e viadutos. O sistema analisa dados de sensores de vibração e estresse, prevendo falhas com até 99% de precisão semanas antes que ocorram. A tecnologia promete revolucionar a segurança da infraestrutura urbana.",
      category: "IA",
      image: "https://picsum.photos/800/400?random=27",
      featured: false,
      date: "2024-12-06",
      views: 0,
      tags: ["IA", "Engenharia", "Segurança", "Infraestrutura"],
    },
    {
      id: 28,
      title: "IA da Microsoft traduz línguas mortas e decifra manuscritos antigos",
      description: "Projeto 'Rosetta' usa aprendizado de máquina para linguística histórica.",
      content:
        "A Microsoft lançou o Projeto Rosetta, uma iniciativa de IA focada em linguística histórica. O modelo de aprendizado de máquina conseguiu traduzir com sucesso textos em línguas consideradas mortas e decifrar manuscritos antigos que desafiavam arqueólogos por décadas. A ferramenta promete reescrever partes da história antiga.",
      category: "IA",
      image: "https://picsum.photos/800/400?random=28",
      featured: true,
      date: "2024-12-04",
      views: 0,
      tags: ["IA", "Linguística", "História", "Microsoft"],
    },
    {
      id: 29,
      title: "IA detecta 50 novos exoplanetas em dados da NASA",
      description: "Modelo acelera a descoberta de mundos habitáveis.",
      content:
        "Utilizando um novo modelo de IA treinado em dados do telescópio Kepler, astrônomos conseguiram identificar 50 novos exoplanetas em apenas um mês. A IA é capaz de filtrar ruídos e anomalias nos dados com uma velocidade e precisão muito superiores às análises humanas, acelerando a busca por planetas potencialmente habitáveis.",
      category: "IA",
      image: "https://picsum.photos/800/400?random=29",
      featured: false,
      date: "2024-12-02",
      views: 0,
      tags: ["IA", "Espaço", "NASA", "Exoplanetas"],
    },

    // --- Programação ---
    {
      id: 30,
      title: "WebAssembly (Wasm) agora roda em GPUs para computação de alto desempenho",
      description: "Nova especificação permite que Wasm utilize poder de processamento gráfico.",
      content:
        "O WebAssembly, originalmente projetado para navegadores, expandiu seu alcance para rodar diretamente em GPUs. Esta nova especificação permite que aplicações Wasm realizem computação de alto desempenho, como machine learning e simulações científicas, com velocidades próximas às de código nativo. É um marco para a computação distribuída.",
      category: "Programação",
      image: "https://picsum.photos/800/400?random=30",
      featured: true,
      date: "2024-11-30",
      views: 0,
      tags: ["WebAssembly", "Wasm", "GPU", "Performance"],
    },
    {
      id: 31,
      title: "Framework 'SolidJS' se torna o mais rápido em benchmarks de UI",
      description: "Arquitetura reativa e minimalista garante performance imbatível.",
      content:
        "SolidJS, um framework JavaScript declarativo para a criação de interfaces de usuário, superou todos os concorrentes em benchmarks de performance. Sua arquitetura reativa, que compila o código para DOM nativo, elimina a necessidade de um Virtual DOM, resultando em atualizações de UI incrivelmente rápidas e eficientes.",
      category: "Programação",
      image: "https://picsum.photos/800/400?random=31",
      featured: false,
      date: "2024-11-28",
      views: 0,
      tags: ["SolidJS", "JavaScript", "Frameworks", "Web"],
    },
    {
      id: 32,
      title: "Nova versão do Docker simplifica orquestração de contêineres",
      description: "Docker Compose V3 traz recursos avançados de rede e segurança.",
      content:
        "O Docker lançou a versão 3 do seu popular Docker Compose, simplificando a orquestração de múltiplos contêineres. A atualização inclui melhorias na definição de redes, gerenciamento de volumes e novas políticas de segurança. A ferramenta se consolida como essencial para o desenvolvimento e implantação de aplicações em microserviços.",
      category: "Programação",
      image: "https://picsum.photos/800/400?random=32",
      featured: true,
      date: "2024-11-26",
      views: 0,
      tags: ["Docker", "DevOps", "Contêineres", "Cloud"],
    },
    {
      id: 33,
      title: "Aprender a programar: 5 linguagens essenciais para 2025",
      description: "Guia completo para iniciantes e profissionais em transição de carreira.",
      content:
        "Um novo guia de carreira lista as 5 linguagens de programação mais essenciais para quem deseja ter sucesso em 2025. A lista inclui Python (para IA e dados), JavaScript/TypeScript (para Web), Rust (para sistemas de alta performance), Go (para backend e cloud) e Swift (para desenvolvimento Apple).",
      category: "Programação",
      image: "https://picsum.photos/800/400?random=33",
      featured: false,
      date: "2024-11-24",
      views: 0,
      tags: ["Carreira", "Linguagens", "Python", "JavaScript"],
    },

    // --- Cybersegurança ---
    {
      id: 34,
      title: "Nova técnica de Phishing usa IA para imitar voz de CEOs",
      description: "Golpe de 'deepfake' de voz engana funcionários para transferências bancárias.",
      content:
        "Cibercriminosos estão utilizando inteligência artificial para criar 'deepfakes' da voz de CEOs, enganando funcionários de alto escalão para que autorizem transferências bancárias fraudulentas. A técnica de phishing por voz é extremamente convincente e representa uma nova ameaça à segurança corporativa. Empresas são aconselhadas a implementar autenticação multifator para transações financeiras.",
      category: "Cybersegurança",
      image: "https://picsum.photos/800/400?random=34",
      featured: true,
      date: "2024-11-22",
      views: 0,
      tags: ["Phishing", "Deepfake", "Segurança", "Fraude"],
    },
    {
      id: 35,
      title: "Estudo revela que 70% das senhas corporativas são fracas",
      description: "Apesar dos alertas, usuários continuam usando senhas fáceis de adivinhar.",
      content:
        "Um estudo global sobre segurança de senhas revelou que 70% dos funcionários em grandes corporações ainda utilizam senhas consideradas fracas ou reutilizam a mesma senha em múltiplos serviços. A falta de conscientização e a dificuldade em memorizar senhas complexas continuam sendo o elo mais fraco na cadeia de segurança.",
      category: "Cybersegurança",
      image: "https://picsum.photos/800/400?random=35",
      featured: false,
      date: "2024-11-20",
      views: 0,
      tags: ["Senhas", "Segurança", "Corporativo", "Vazamento"],
    },
    {
      id: 36,
      title: "VPNs quânticas: a próxima fronteira da privacidade online",
      description: "Tecnologia usa princípios da física para garantir criptografia inquebrável.",
      content:
        "Pesquisadores estão desenvolvendo as primeiras Redes Privadas Virtuais (VPNs) baseadas em princípios da física quântica. Utilizando a distribuição de chaves quânticas (QKD), essas VPNs prometem uma criptografia matematicamente inquebrável, tornando a comunicação online totalmente segura contra qualquer tipo de ataque, inclusive de futuros computadores quânticos.",
      category: "Cybersegurança",
      image: "https://picsum.photos/800/400?random=36",
      featured: true,
      date: "2024-11-18",
      views: 0,
      tags: ["VPN", "Quântica", "Criptografia", "Privacidade"],
    },
    {
      id: 37,
      title: "Novo malware 'Ghost' se esconde em arquivos de imagem PNG",
      description: "Técnica de esteganografia dificulta detecção por antivírus tradicionais.",
      content:
        "Um novo e perigoso malware, apelidado de 'Ghost', utiliza a técnica de esteganografia para se esconder dentro de arquivos de imagem PNG. O código malicioso é ativado apenas quando a imagem é processada por um software específico, tornando a detecção por antivírus tradicionais extremamente difícil. Especialistas recomendam cautela ao baixar imagens de fontes desconhecidas.",
      category: "Cybersegurança",
      image: "https://picsum.photos/800/400?random=37",
      featured: false,
      date: "2024-11-16",
      views: 0,
      tags: ["Malware", "Esteganografia", "Antivírus", "Segurança"],
    },

    // --- Gadgets ---
    {
      id: 38,
      title: "Carro elétrico da Xiaomi chega ao mercado com preço agressivo",
      description: "SU7 promete autonomia de 800km e aceleração de 0 a 100km/h em 2.7s.",
      content:
        "A Xiaomi lançou seu primeiro carro elétrico, o SU7, com especificações de ponta e um preço surpreendentemente baixo. O veículo promete uma autonomia de 800km por carga, aceleração de 0 a 100km/h em 2.7 segundos e um sistema de infoentretenimento totalmente integrado com o ecossistema Xiaomi. A concorrência no mercado de EVs esquenta.",
      category: "Gadgets",
      image: "https://picsum.photos/800/400?random=38",
      featured: true,
      date: "2024-11-14",
      views: 0,
      tags: ["Xiaomi", "Carro Elétrico", "EV", "Tecnologia"],
    },
    {
      id: 39,
      title: "Impressora 3D de metal líquido revoluciona a fabricação de peças",
      description: "Nova tecnologia permite criar objetos metálicos complexos em minutos.",
      content:
        "Cientistas desenvolveram uma impressora 3D que utiliza metal líquido para criar objetos metálicos complexos em questão de minutos. A tecnologia, que opera em temperatura ambiente, é muito mais rápida e econômica do que os métodos tradicionais de impressão 3D de metal. Isso pode transformar indústrias como aeroespacial e automotiva.",
      category: "Gadgets",
      image: "https://picsum.photos/800/400?random=39",
      featured: false,
      date: "2024-11-12",
      views: 0,
      tags: ["Impressora 3D", "Metal Líquido", "Inovação", "Engenharia"],
    },
    {
      id: 40,
      title: "Novo Kindle Paperwhite com tela colorida e bateria de 3 meses",
      description: "Amazon finalmente lança e-reader com display e-ink colorido.",
      content:
        "A Amazon surpreendeu o mercado com o lançamento do novo Kindle Paperwhite, que agora conta com uma tela e-ink colorida de alta resolução. O dispositivo mantém a tradicional duração de bateria de meses e a leitura sem reflexos, mas adiciona a capacidade de exibir cores vibrantes, tornando a leitura de quadrinhos e revistas muito mais agradável.",
      category: "Gadgets",
      image: "https://picsum.photos/800/400?random=40",
      featured: true,
      date: "2024-11-10",
      views: 0,
      tags: ["Kindle", "Amazon", "E-reader", "Gadgets"],
    },
    {
      id: 41,
      title: "Robô-aspirador com IA mapeia a casa e evita acidentes com animais",
      description: "Modelo 'Sentinel' usa visão computacional para navegação inteligente.",
      content:
        "O novo robô-aspirador 'Sentinel' utiliza visão computacional e IA para mapear a casa com precisão e, mais importante, identificar e desviar de pequenos objetos e 'acidentes' deixados por animais de estimação. O sistema de navegação inteligente garante uma limpeza eficiente e evita situações desagradáveis, um alívio para donos de pets.",
      category: "Gadgets",
      image: "https://picsum.photos/800/400?random=41",
      featured: false,
      date: "2024-11-08",
      views: 0,
      tags: ["Robótica", "Casa Inteligente", "IA", "Pets"],
    },

    // --- Reviews ---
    {
      id: 42,
      title: "Review: Monitor Ultrawide Curvo Samsung Odyssey G10",
      description: "O monitor de 57 polegadas com resolução Dual UHD é um sonho para gamers.",
      content:
        "O Samsung Odyssey G10 é um monstro de 57 polegadas com curvatura 1000R e resolução Dual UHD (7680x2160). Nos testes, o monitor entregou uma experiência de jogo imersiva e sem precedentes, com taxa de atualização de 240Hz e tempo de resposta de 1ms. É o monitor definitivo para entusiastas e profissionais que precisam de muito espaço de tela.",
      category: "Reviews",
      image: "https://picsum.photos/800/400?random=42",
      featured: true,
      date: "2024-11-06",
      views: 0,
      tags: ["Monitor", "Samsung", "Odyssey", "Review"],
    },
    {
      id: 43,
      title: "Review: Fone de Ouvido Sony WH-1000XM6",
      description: "Cancelamento de ruído aprimorado e bateria de 50 horas.",
      content:
        "A Sony elevou o padrão com o WH-1000XM6. O cancelamento de ruído é o melhor do mercado, superando a concorrência em ambientes barulhentos. A qualidade de áudio é cristalina e a bateria dura incríveis 50 horas. O design é mais leve e confortável, tornando-o o fone ideal para viagens longas e uso diário.",
      category: "Reviews",
      image: "https://picsum.photos/800/400?random=43",
      featured: false,
      date: "2024-11-04",
      views: 0,
      tags: ["Sony", "Fone", "Áudio", "Review"],
    },
    {
      id: 44,
      title: "Review: Câmera Mirrorless Canon EOS R1000",
      description: "Sensor Full-Frame de 100MP e vídeo 12K RAW.",
      content:
        "A Canon EOS R1000 é a nova rainha das câmeras mirrorless. Com um sensor Full-Frame de 100MP e capacidade de gravar vídeo em 12K RAW, ela é voltada para o mercado profissional de cinema e fotografia de altíssima resolução. O sistema de autofoco por IA é o mais rápido já testado, rastreando objetos em movimento com perfeição.",
      category: "Reviews",
      image: "https://picsum.photos/800/400?random=44",
      featured: true,
      date: "2024-11-02",
      views: 0,
      tags: ["Canon", "Câmera", "Fotografia", "Review"],
    },
    {
      id: 45,
      title: "Review: Mouse Gamer Logitech G Pro X Superlight 2",
      description: "Apenas 50 gramas e sensor óptico de 40.000 DPI.",
      content:
        "O Logitech G Pro X Superlight 2 é o mouse gamer mais leve e preciso já lançado. Com apenas 50 gramas, ele é quase imperceptível na mão, e seu novo sensor óptico HERO 3 atinge incríveis 40.000 DPI. O mouse é a escolha definitiva para jogadores profissionais de eSports que buscam a máxima vantagem competitiva.",
      category: "Reviews",
      image: "https://picsum.photos/800/400?random=45",
      featured: false,
      date: "2024-10-31",
      views: 0,
      tags: ["Logitech", "Mouse", "Gamer", "Review"],
    },
  ];
}

let newsData = loadData();
let currentNewsId = null;

/* ============================================================
   SALVAR DADOS
============================================================ */
function saveData() {
  localStorage.setItem('newsData', JSON.stringify(newsData));
}

/* ============================================================
   SISTEMA DE FAVORITOS
============================================================ */
function loadFavorites() {
  const favorites = localStorage.getItem('favorites');
  return favorites ? JSON.parse(favorites) : [];
}

function saveFavorites(favorites) {
  localStorage.setItem('favorites', JSON.stringify(favorites));
}

function toggleFavorite(newsId) {
  let favorites = loadFavorites();
  const index = favorites.indexOf(newsId);
  
  if (index > -1) {
    favorites.splice(index, 1);
  } else {
    favorites.push(newsId);
  }
  
  saveFavorites(favorites);
  updateFavoriteButtons();
}

function isFavorite(newsId) {
  const favorites = loadFavorites();
  return favorites.includes(newsId);
}

function updateFavoriteButtons() {
  document.querySelectorAll('.favorite-btn').forEach(btn => {
    const newsId = parseInt(btn.dataset.newsId);
    if (isFavorite(newsId)) {
      btn.classList.add('active');
      btn.innerHTML = '<i class="fas fa-heart"></i>';
    } else {
      btn.classList.remove('active');
      btn.innerHTML = '<i class="far fa-heart"></i>';
    }
  });
}

/* ============================================================
   SISTEMA DE COMENTÁRIOS
============================================================ */
function loadComments(newsId) {
  const comments = localStorage.getItem(`comments_${newsId}`);
  return comments ? JSON.parse(comments) : [];
}

function saveComment(newsId, comment) {
  const comments = loadComments(newsId);
  comments.push(comment);
  localStorage.setItem(`comments_${newsId}`, JSON.stringify(comments));
}

function displayComments(newsId) {
  const comments = loadComments(newsId);
  const commentsList = document.getElementById('commentsList');
  
  if (comments.length === 0) {
    commentsList.innerHTML = '<p class="muted">Nenhum comentário ainda. Seja o primeiro!</p>';
    return;
  }
  
  commentsList.innerHTML = comments.map(comment => `
    <div class="comment-item">
      <div class="comment-header">
        <span class="comment-author">${comment.name}</span>
        <span class="comment-date">${comment.date}</span>
      </div>
      <p class="comment-text">${comment.text}</p>
    </div>
  `).join('');
}

/* ============================================================
   ORDENAÇÃO E FILTROS
============================================================ */
function sortNews(arr, sortBy) {
  const sorted = [...arr];
  
  switch(sortBy) {
    case 'date':
      return sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
    case 'views':
      return sorted.sort((a, b) => (b.views || 0) - (a.views || 0));
    case 'title':
      return sorted.sort((a, b) => a.title.localeCompare(b.title));
    default:
      return sorted;
  }
}

function filterByTag(arr, tag) {
  if (!tag) return arr;
  return arr.filter(n => n.tags && n.tags.some(t => 
    t.toLowerCase().includes(tag.toLowerCase())
  ));
}

/* ============================================================
   ANIMAÇÕES E REVELAÇÃO
============================================================ */
const reveal = () => {
  document.querySelectorAll(".reveal").forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight - 80) {
      el.classList.add("active");
    }
  });
};
window.addEventListener("scroll", reveal);

/* ============================================================
   SISTEMA DE SEÇÕES
============================================================ */
function showOnly(...ids) {
  document
    .querySelectorAll("section, main")
    .forEach((el) => el.classList.add("hidden"));
  ids.forEach((id) => document.getElementById(id).classList.remove("hidden"));
}

/* ============================================================
   LISTA DE NOTÍCIAS
============================================================ */
function createCard(n, index) {
  const card = document.createElement("div");
  card.className = "news-card reveal";
  
  const tags = n.tags ? n.tags.map(tag => `<span class="tag">${tag}</span>`).join('') : '';
  
  card.innerHTML = `
    <button class="favorite-btn" data-news-id="${n.id}">
      <i class="${isFavorite(n.id) ? 'fas' : 'far'} fa-heart"></i>
    </button>
    <img src="${n.image}" alt="${n.title}">
    <h3>${n.title}</h3>
    <p>${n.description}</p>
    <div class="news-tags">${tags}</div>
    <div class="news-card-footer">
      <small>${n.category}</small>
      <div class="news-stats">
        <span><i class="fas fa-eye"></i> ${n.views || 0}</span>
      </div>
    </div>
  `;
  
  // Evento de clique no card (exceto no botão de favorito)
  card.addEventListener('click', (e) => {
    if (!e.target.closest('.favorite-btn')) {
      viewNews(n.id);
    }
  });
  
  // Evento de clique no botão de favorito
  const favoriteBtn = card.querySelector('.favorite-btn');
  favoriteBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleFavorite(n.id);
  });
  
  return card;
}

function loadNews(listOverride = null) {
  const list = document.getElementById("news-list");
  list.innerHTML = "";

  let arr = listOverride || newsData;
  
  // Aplicar ordenação
  const sortBy = document.getElementById('sortBy')?.value || 'date';
  arr = sortNews(arr, sortBy);
  
  // Aplicar filtro de tag
  const tagFilter = document.getElementById('tagFilter')?.value || '';
  arr = filterByTag(arr, tagFilter);

  if (arr.length === 0) {
    list.innerHTML = '<p class="center muted">Nenhuma notícia encontrada.</p>';
    return;
  }

  arr.forEach((n, index) => list.appendChild(createCard(n, index)));

  reveal();
  updateFavoriteButtons();
}

/* ============================================================
   VISUALIZAR NOTÍCIA (MODAL)
============================================================ */
function viewNews(id) {
  const n = newsData.find((n) => n.id === id);
  if (!n) return;
  
  // Incrementar visualizações
  n.views = (n.views || 0) + 1;
  saveData();
  
  currentNewsId = id;

  const tags = n.tags ? n.tags.map(tag => `<span class="tag">${tag}</span>`).join('') : '';
  
  document.getElementById("modalNewsContent").innerHTML = `
    <img src="${n.image}" class="modal-news-image">
    <h1 class="modal-news-title">${n.title}</h1>
    <div class="modal-news-meta">
      <span><strong>${n.category}</strong></span>
      <span>${n.date}</span>
      <span><i class="fas fa-eye"></i> ${n.views} visualizações</span>
    </div>
    <div class="news-tags">${tags}</div>
    <p class="modal-news-content">${n.content}</p>
    
    <div class="share-buttons">
      <button class="share-btn twitter" onclick="shareTwitter('${n.title}')">
        <i class="fab fa-twitter"></i> Twitter
      </button>
      <button class="share-btn facebook" onclick="shareFacebook()">
        <i class="fab fa-facebook"></i> Facebook
      </button>
      <button class="share-btn whatsapp" onclick="shareWhatsApp('${n.title}')">
        <i class="fab fa-whatsapp"></i> WhatsApp
      </button>
      <button class="share-btn copy" onclick="copyLink()">
        <i class="fas fa-link"></i> Copiar Link
      </button>
    </div>
  `;
  
  displayComments(id);
  
  // Abrir modal
  openModal();
}

/* ============================================================
   CONTROLE DO MODAL
============================================================ */
function openModal() {
  const modal = document.getElementById('newsModal');
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  
  // Scroll para o topo do modal
  const modalBody = modal.querySelector('.modal-body');
  if (modalBody) {
    modalBody.scrollTop = 0;
  }
}

function closeModal() {
  const modal = document.getElementById('newsModal');
  modal.classList.add('hidden');
  document.body.style.overflow = '';
  
  // Limpar campos de comentário
  document.getElementById('commentName').value = '';
  document.getElementById('commentText').value = '';
  
  // Atualizar lista de notícias (para refletir novas visualizações)
  loadNews();
}

// Fechar modal com tecla ESC
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const modal = document.getElementById('newsModal');
    if (!modal.classList.contains('hidden')) {
      closeModal();
    }
  }
});

/* ============================================================
   COMPARTILHAMENTO
============================================================ */
function shareTwitter(title) {
  const url = encodeURIComponent(window.location.href);
  const text = encodeURIComponent(title);
  window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
}

function shareFacebook() {
  const url = encodeURIComponent(window.location.href);
  window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
}

function shareWhatsApp(title) {
  const url = encodeURIComponent(window.location.href);
  const text = encodeURIComponent(title);
  window.open(`https://wa.me/?text=${text}%20${url}`, '_blank');
}

function copyLink() {
  navigator.clipboard.writeText(window.location.href).then(() => {
    alert('Link copiado para a área de transferência!');
  });
}

/* ============================================================
   VOLTAR PARA HOME
============================================================ */
function goHome() {
  showOnly("homeSection");
  document.querySelector(".hero").classList.remove("hidden");
  document.getElementById("carousel").classList.remove("hidden");
  document.querySelector(".searchBox").classList.remove("hidden");
  loadNews();
}

/* ============================================================
   FILTRAR POR CATEGORIA
============================================================ */
function filterCategory(cat) {
  const filtered = newsData.filter((n) => n.category === cat);
  loadNews(filtered);
  goHome();
}

/* ============================================================
   BUSCA GLOBAL
============================================================ */
document.getElementById("search").addEventListener("input", (e) => {
  const term = e.target.value.toLowerCase();
  const results = newsData.filter((n) => 
    n.title.toLowerCase().includes(term) || 
    n.description.toLowerCase().includes(term) ||
    (n.tags && n.tags.some(tag => tag.toLowerCase().includes(term)))
  );
  loadNews(results);
});

/* ============================================================
   EVENTOS DE ORDENAÇÃO E FILTRO
============================================================ */
document.getElementById('sortBy')?.addEventListener('change', () => {
  loadNews();
});

document.getElementById('tagFilter')?.addEventListener('input', () => {
  loadNews();
});

/* ============================================================
   ADICIONAR COMENTÁRIO
============================================================ */
document.getElementById('addComment').addEventListener('click', () => {
  const name = document.getElementById('commentName').value.trim();
  const text = document.getElementById('commentText').value.trim();
  
  if (!name || !text) {
    alert('Por favor, preencha seu nome e comentário!');
    return;
  }
  
  const comment = {
    name,
    text,
    date: new Date().toLocaleDateString('pt-BR')
  };
  
  saveComment(currentNewsId, comment);
  displayComments(currentNewsId);
  
  // Limpar campos
  document.getElementById('commentName').value = '';
  document.getElementById('commentText').value = '';
  
  alert('Comentário adicionado com sucesso!');
});

/* ============================================================
   SEÇÃO DE FAVORITOS
============================================================ */
document.getElementById('btnFavorites').addEventListener('click', () => {
  const favorites = loadFavorites();
  const favoriteNews = newsData.filter(n => favorites.includes(n.id));
  
  showOnly('favoritesSection');
  document.querySelector(".hero").classList.add("hidden");
  document.getElementById("carousel").classList.add("hidden");
  document.querySelector(".searchBox").classList.add("hidden");
  
  const list = document.getElementById("favorites-list");
  list.innerHTML = "";
  
  if (favoriteNews.length === 0) {
    list.innerHTML = '<p class="center muted">Você ainda não tem notícias favoritas.</p>';
    return;
  }
  
  favoriteNews.forEach((n, index) => list.appendChild(createCard(n, index)));
  reveal();
});

/* ============================================================
   PAINEL ADMIN — ESTATÍSTICAS
============================================================ */
function updateAdminStats() {
  const totalNews = newsData.length;
  const totalViews = newsData.reduce((sum, n) => sum + (n.views || 0), 0);
  const totalFavorites = loadFavorites().length;
  
  let totalComments = 0;
  newsData.forEach(n => {
    totalComments += loadComments(n.id).length;
  });
  
  document.getElementById('totalNews').textContent = totalNews;
  document.getElementById('totalViews').textContent = totalViews;
  document.getElementById('totalFavorites').textContent = totalFavorites;
  document.getElementById('totalComments').textContent = totalComments;
  
  // Notícias mais populares
  const popular = [...newsData]
    .sort((a, b) => (b.views || 0) - (a.views || 0))
    .slice(0, 5);
  
  const popularList = document.getElementById('popularNews');
  popularList.innerHTML = popular.map(n => `
    <div class="popular-item">
      <span><strong>${n.title}</strong></span>
      <span><i class="fas fa-eye"></i> ${n.views || 0} visualizações</span>
    </div>
  `).join('');
}

/* ============================================================
   PAINEL ADMIN — ADICIONAR/EDITAR
============================================================ */
let editingNewsId = null;

document.getElementById("admin-save").onclick = () => {
  const title = document.getElementById("admin-title").value.trim();
  const desc = document.getElementById("admin-description").value.trim();
  const content = document.getElementById("admin-content").value.trim();
  const cat = document.getElementById("admin-category").value;
  const img = document.getElementById("admin-image").value.trim();
  const tagsInput = document.getElementById("admin-tags").value.trim();
  const featured = document.getElementById("admin-featured").checked;
  
  const tags = tagsInput ? tagsInput.split(',').map(t => t.trim()) : [];

  if (!title || !desc || !content || !img) {
    alert("Preencha todos os campos obrigatórios!");
    return;
  }

  if (editingNewsId) {
    // Editar notícia existente
    const news = newsData.find(n => n.id === editingNewsId);
    if (news) {
      news.title = title;
      news.description = desc;
      news.content = content;
      news.category = cat;
      news.image = img;
      news.tags = tags;
      news.featured = featured;
    }
    alert("Notícia atualizada!");
    cancelEdit();
  } else {
    // Adicionar nova notícia
    newsData.push({
      id: Date.now(),
      title,
      description: desc,
      content,
      category: cat,
      image: img,
      tags,
      featured,
      date: new Date().toISOString().split("T")[0],
      views: 0,
    });
    alert("Notícia adicionada!");
  }

  saveData();
  loadNews();
  loadAdminList();
  updateAdminStats();
  clearAdminForm();
};

function clearAdminForm() {
  document.getElementById("admin-title").value = '';
  document.getElementById("admin-description").value = '';
  document.getElementById("admin-content").value = '';
  document.getElementById("admin-image").value = '';
  document.getElementById("admin-tags").value = '';
  document.getElementById("admin-featured").checked = false;
}

function editNews(id) {
  const news = newsData.find(n => n.id === id);
  if (!news) return;
  
  editingNewsId = id;
  
  document.getElementById("admin-title").value = news.title;
  document.getElementById("admin-description").value = news.description;
  document.getElementById("admin-content").value = news.content;
  document.getElementById("admin-category").value = news.category;
  document.getElementById("admin-image").value = news.image;
  document.getElementById("admin-tags").value = news.tags ? news.tags.join(', ') : '';
  document.getElementById("admin-featured").checked = news.featured || false;
  
  document.getElementById("formTitle").textContent = "Editar Notícia";
  document.getElementById("admin-cancel").classList.remove("hidden");
  
  // Scroll para o formulário
  document.getElementById("formTitle").scrollIntoView({ behavior: 'smooth' });
}

function cancelEdit() {
  editingNewsId = null;
  document.getElementById("formTitle").textContent = "Adicionar Nova Notícia";
  document.getElementById("admin-cancel").classList.add("hidden");
  clearAdminForm();
}

document.getElementById("admin-cancel").addEventListener('click', cancelEdit);

/* ============================================================
   LISTAGEM NO ADMIN
============================================================ */
function loadAdminList() {
  const adminList = document.getElementById("admin-list");
  adminList.innerHTML = "";

  newsData.forEach((n) => {
    const item = document.createElement("div");
    item.className = "admin-item";

    item.innerHTML = `
      <p><strong>${n.title}</strong> — <small>${n.category}</small> — <i class="fas fa-eye"></i> ${n.views || 0}</p>
      <div class="admin-item-actions">
        <button class="edit-btn" onclick="editNews(${n.id})">
          <i class="fas fa-edit"></i> Editar
        </button>
        <button onclick="deleteNews(${n.id})">
          <i class="fas fa-trash"></i> Excluir
        </button>
      </div>
    `;

    adminList.appendChild(item);
  });
}

function deleteNews(id) {
  if (!confirm("Quer realmente excluir esta notícia?")) return;
  newsData = newsData.filter(n => n.id !== id);
  saveData();
  loadNews();
  loadAdminList();
  updateAdminStats();
}

/* ============================================================
   CARROSSEL
============================================================ */
let slideIndex = 0;

function loadCarousel() {
  const featured = newsData.filter((n) => n.featured);
  if (!featured.length) {
    document.getElementById("carousel-text").textContent = "Nenhuma notícia em destaque";
    return;
  }

  const el = document.getElementById("carousel-text");
  el.textContent = featured[slideIndex].title;

  el.classList.remove("fade");
  void el.offsetWidth;
  el.classList.add("fade");

  slideIndex = (slideIndex + 1) % featured.length;
}

setInterval(loadCarousel, 3500);
loadCarousel();

/* ============================================================
   BOTÕES DO MENU
============================================================ */
document.getElementById("btnHome").onclick = goHome;
document.getElementById("btnAdmin").onclick = () => {
  showOnly("adminSection");
  document.querySelector(".hero").classList.add("hidden");
  document.getElementById("carousel").classList.add("hidden");
  document.querySelector(".searchBox").classList.add("hidden");
  updateAdminStats();
};

/* ============================================================
   SISTEMA DE TEMAS
============================================================ */
const themeToggle = document.getElementById("themeToggle");
const themeSelector = document.getElementById("themeSelector");

function applyTheme(theme) {
  // Remover todas as classes de tema
  document.body.classList.remove('theme-light', 'theme-dark', 'theme-blue', 'theme-green', 'theme-purple');
  
  // Aplicar novo tema
  if (theme !== 'light') {
    document.body.classList.add(`theme-${theme}`);
  }
  
  localStorage.setItem("theme", theme);
}

function toggleThemeSelector() {
  themeSelector.classList.toggle('hidden');
}

themeToggle.addEventListener("click", toggleThemeSelector);

// Fechar seletor ao clicar fora
document.addEventListener('click', (e) => {
  if (!e.target.closest('#themeToggle') && !e.target.closest('#themeSelector')) {
    themeSelector.classList.add('hidden');
  }
});

// Botões de tema
document.querySelectorAll('.theme-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const theme = btn.dataset.theme;
    applyTheme(theme);
    themeSelector.classList.add('hidden');
  });
});

// Aplicar tema salvo
const savedTheme = localStorage.getItem("theme") || "light";
applyTheme(savedTheme);

/* ============================================================
   FILTROS DE CATEGORIA
============================================================ */
document.querySelectorAll("[data-cat]").forEach((btn) => {
  btn.onclick = () => {
    // Remover active de todos os botões
    document.querySelectorAll('.menu button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    filterCategory(btn.dataset.cat);
  };
});

/* ============================================================
   MENU HAMBÚRGUER
============================================================ */
const hamburger = document.getElementById("hamburgerBtn");
const menu = document.querySelector(".menu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  menu.classList.toggle("show");
});

// Fechar menu ao clicar em um item
document.querySelectorAll('.menu button').forEach(btn => {
  btn.addEventListener('click', () => {
    if (window.innerWidth <= 860) {
      hamburger.classList.remove("open");
      menu.classList.remove("show");
    }
  });
});

/* ============================================================
   INICIALIZAÇÃO
============================================================ */
loadNews();
loadAdminList();