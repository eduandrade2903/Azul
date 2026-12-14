export interface SkillCategory {
  id: string;
  title: string;
  items: string[];
}

export interface Pillar {
  id: string;
  tag: string;
  title: string;
  description: string;
}

export interface InfraItem {
  id: string;
  title: string;
  description: string;
  stack: string[];
}

export interface FlowNode {
  label: string;
  sublabel: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  context: string;
  visibility: 'corporate' | 'opensource';
  visibilityLabel: string;
  summary: string;
  problem?: string;
  solution?: string;
  impact: string;
  tags: string[];
  flowDiagram?: FlowNode[];
  demoType?: 'workflow' | 'batch-hr' | 'ocr';
  githubUrl?: string;
  subcases?: { title: string; description: string }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  current?: boolean;
  bullets: string[];
}

export interface EducationItem {
  title: string;
  institution: string;
  detail: string;
}

export const PROFILE = {
  name: 'Eduardo de Andrade',
  headline: 'Desenvolvedor Full-Stack & Arquitetura Web',
  location: 'Curitiba, PR - Brasil (Disponível para remoto, híbrido ou presencial)',
  availabilityBadge: 'Aberto a novas oportunidades e conexões',
  heroSubtitle:
    'Construo sistemas robustos e APIs escaláveis com Java (Spring Boot), PHP, Node.js e Front-end moderno, unindo desenvolvimento ágil à visão crítica de infraestrutura e ambientes em produção.',
  bio: [
    'Sou Desenvolvedor de Sistemas formado em Análise e Desenvolvimento de Sistemas (UniDom Bosco). Minha trajetória na tecnologia une dois mundos essenciais: a vivência prática no suporte e diagnóstico de infraestrutura de TI e o desenvolvimento full-stack de aplicações web e APIs.',
    'Atualmente atuando com foco em back-end e integração de sistemas, tenho paixão por criar código limpo, otimizar consultas em bancos de dados relacionais e garantir que a aplicação rode de forma padronizada e previsível do ambiente local até a nuvem.',
  ],
  contact: {
    cta: 'Precisa de um desenvolvedor que entende tanto do código quanto da infraestrutura onde ele roda? Vamos conversar.',
    email: 'eduardo.devcntt@gmail.com',
    linkedin: 'https://www.linkedin.com/in/eduardo-de-andrade-055575232/',
    github: 'https://github.com/eduandrade2903',
    whatsappDisplay: '+55 (41) 98430-3124',
    whatsappUrl: 'https://wa.me/5541984303124',
  },
  footerSeal: 'Build & Deploy: Aplicação containerizada com Docker (Multi-stage) e servida via Nginx.',
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'backend',
    title: 'Back-end & APIs',
    items: ['Java', 'Spring Boot', 'PHP', 'Node.js', 'Arquitetura RESTful'],
  },
  {
    id: 'frontend',
    title: 'Front-end & Mobile',
    items: ['Angular', 'Vue.js', 'HTML5', 'CSS3', 'JavaScript/TypeScript'],
  },
  {
    id: 'database',
    title: 'Banco de Dados',
    items: ['MySQL', 'PostgreSQL', 'Modelagem & Otimização SQL'],
  },
  {
    id: 'devops',
    title: 'DevOps, Cloud & Infraestrutura',
    items: ['Docker (Containerização)', 'AWS (EC2/S3)', 'Nginx', 'Linux/WSL2', 'Redes & Diagnóstico HW/SW'],
  },
  {
    id: 'methods',
    title: 'Metodologias & Gestão',
    items: ['Git', 'Scrum', 'Jira', 'Trello', 'Code Review', 'Docs as Code'],
  },
];

export const WORK_PILLARS: Pillar[] = [
  {
    id: 'traceability',
    tag: 'Bagagem Logística',
    title: 'Rastreabilidade & Atenção aos Detalhes',
    description:
      'Experiência em controle de fluxo e conferência fiscal em ambiente hospitalar de alto volume traduzida para regras de negócio consistentes, integridade de dados e zero pontas soltas nas entregas.',
  },
  {
    id: 'diagnostics',
    tag: 'Bagagem Suporte N1/N2',
    title: 'Diagnóstico Sistêmico sob Pressão',
    description:
      'Vivência na resolução de incidentes críticos de hardware, software e redes, garantindo visão clara de como a aplicação se comporta na ponta e facilidade para debugar gargalos em produção.',
  },
  {
    id: 'agile-docs',
    tag: 'Engenharia de Software',
    title: 'Agilidade & Docs as Code',
    description:
      'Atuação orientada a rituais ágeis (Scrum, Jira/Trello), code reviews construtivos e documentação técnica versionada junto ao código (contratos de API e fluxos de negócio) para facilitar a manutenção em equipe.',
  },
];

export const INFRA_PRACTICES: InfraItem[] = [
  {
    id: 'containers',
    title: 'Containerização & Padronização',
    description:
      'Criação de imagens otimizadas (Docker multi-stage) e orquestração de ambientes locais e de produção, eliminando divergências entre máquinas de desenvolvimento e servidores.',
    stack: ['Docker', 'Multi-stage Build', 'Docker Compose'],
  },
  {
    id: 'linux-nginx',
    title: 'Servidores Web & Ambientes Linux',
    description:
      'Configuração de servidores Nginx como proxy reverso, gestão de ambientes Linux/WSL2 e monitoramento de disponibilidade.',
    stack: ['Nginx', 'Linux / WSL2', 'Proxy Reverso'],
  },
  {
    id: 'aws-cloud',
    title: 'Cloud & Armazenamento (AWS)',
    description:
      'Gerenciamento de instâncias EC2 para hospedagem de aplicações e buckets S3 para armazenamento seguro de documentos e arquivos corporativos.',
    stack: ['AWS EC2', 'AWS S3', 'Cloud Storage'],
  },
  {
    id: 'db-perf',
    title: 'Performance em Banco de Dados',
    description:
      'Modelagem relacional, indexação e otimização de queries SQL em MySQL e PostgreSQL para sistemas com alto volume de registros.',
    stack: ['MySQL', 'PostgreSQL', 'Indexação SQL'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'process-control',
    number: 'Projeto 01',
    title: 'Sistema de Controle de Processos Internos',
    context: 'Projeto Corporativo (PH Apoio Administrativo)',
    visibility: 'corporate',
    visibilityLabel: 'Projeto Corporativo • Código Privado',
    summary:
      'Sistema web desenvolvido para centralizar, rastrear e automatizar o fluxo de processos administrativos internos da empresa.',
    problem:
      'Gargalos operacionais e falta de rastreabilidade nas etapas de execução das tarefas internas entre diferentes setores.',
    solution:
      'Desenvolvimento de aplicação full-stack e APIs RESTful com regras de negócio estruturadas, controle de status por etapa, histórico de auditoria e ambiente padronizado via containers Docker.',
    impact:
      'Maior visibilidade do andamento operacional, redução de falhas de comunicação interna e agilidade na entrega de demandas.',
    tags: ['PHP', 'Docker', 'SQL', 'REST API', 'Docs as Code'],
    demoType: 'workflow',
    flowDiagram: [
      { label: 'Front-end Web', sublabel: 'Painel & Transições' },
      { label: 'API REST', sublabel: 'Spring Boot / PHP' },
      { label: 'Motor de Regras', sublabel: 'Status & Auditoria' },
      { label: 'Banco Relacional', sublabel: 'SQL (Containerizado)' },
    ],
  },
  {
    id: 'hr-portal',
    number: 'Projeto 02',
    title: 'Portal de Documentos e Gestão de RH (Holerites e Recibos)',
    context: 'Manutenção e Evolução de Sistema em Produção',
    visibility: 'corporate',
    visibilityLabel: 'Sistema em Produção • Código Privado',
    summary:
      'Plataforma voltada ao departamento pessoal para upload, organização e disponibilização segura de documentos trabalhistas (holerites, recibos de férias, informes) aos colaboradores.',
    problem:
      'Necessidade de manter alta disponibilidade, segurança no tráfego de arquivos sensíveis e estabilidade no processamento de uploads em lote.',
    solution:
      'Manutenção evolutiva do back-end e front-end, correção de bugs críticos, validação de integridade no upload de arquivos, armazenamento seguro em nuvem e otimização das consultas ao banco de dados relacional.',
    impact:
      'Garantia de entrega pontual de documentos mensais aos colaboradores e melhoria na performance de busca e download de arquivos.',
    tags: ['PHP', 'Node.js', 'MySQL / PostgreSQL', 'AWS S3', 'Upload & Storage'],
    demoType: 'batch-hr',
    flowDiagram: [
      { label: 'Upload em Lote', sublabel: 'Departamento Pessoal' },
      { label: 'Validação & Parser', sublabel: 'API PHP / Node.js' },
      { label: 'Storage + Metadados', sublabel: 'AWS S3 + SQL' },
      { label: 'Portal Colaborador', sublabel: 'Download Seguro' },
    ],
  },
  {
    id: 'ocr-capture',
    number: 'Projeto 03',
    title: 'Sistema de Captura e Indexação de Documentos por Processo (OCR)',
    context: 'Projeto de Desenvolvimento Web',
    visibility: 'opensource',
    visibilityLabel: 'Demo Interativa • Web App',
    summary:
      'Aplicação focada na abertura de processos digitais vinculada à captura, leitura automatizada e indexação estruturada de documentos comprobatórios.',
    problem:
      'Desorganização no vínculo entre o registro de um processo, digitação manual lenta e perda de anexos físicos/digitais.',
    solution:
      'Criação de um fluxo intuitivo onde o usuário instancia um novo processo e realiza a captura/upload guiado dos documentos exigidos, com extração de dados via OCR e persistência de metadados em banco relacional.',
    impact:
      'Rastreabilidade completa do ciclo de vida do processo, agilidade no cadastro e eliminação de perda de documentos vinculados.',
    tags: ['Back-end API', 'Front-end Web', 'OCR', 'Banco de Dados Relacional', 'Gestão Documental'],
    demoType: 'ocr',
    githubUrl: 'https://github.com/eduandrade2903/frontDocs',
    flowDiagram: [
      { label: 'Captura / Upload', sublabel: 'Documento Digital' },
      { label: 'Processamento OCR', sublabel: 'Leitura Automatizada' },
      { label: 'Extração de Campos', sublabel: 'Indexação Estruturada' },
      { label: 'Vínculo ao Processo', sublabel: 'API + Banco Relacional' },
    ],
  },
  {
    id: 'custom-integrations',
    number: 'Projeto 04',
    title: 'Cases de Integração & Sistemas Sob Medida',
    context: 'Soluções de Automação e Gestão Operacional',
    visibility: 'opensource',
    visibilityLabel: 'Estudo de Caso • Repositório',
    summary:
      'Desenvolvimento de integrações entre sistemas e ferramentas sob medida para eliminar trabalho manual em operações de suporte e pequenos negócios.',
    subcases: [
      {
        title: 'Portal de Suporte com Roteamento via WhatsApp',
        description:
          'Abertura de chamados internos com anexos que disparam notificações estruturadas automaticamente via API de mensageria para a equipe técnica responsável por cada setor.',
      },
      {
        title: 'Gestão para Produção Sob Demanda (Impressão 3D)',
        description:
          'Sistema completo para controle de estoque de matéria-prima (filamentos), remessas em consignação, cálculo automatizado de custo por peso/tempo de máquina e fluxo financeiro.',
      },
    ],
    impact:
      'Redução drástica no tempo de triagem de chamados técnicos e previsibilidade financeira/operacional ponta a ponta.',
    tags: ['Integração de APIs', 'Webhooks', 'Regras de Negócio', 'Full-Stack'],
    githubUrl: 'https://github.com/eduandrade2903/lumen3d',
  },
  {
    id: 'keycontrol',
    number: 'Projeto 05',
    title: 'Sistema de Controle de Chaves (KeyControl)',
    context: 'Projeto Acadêmico (UniDom Bosco)',
    visibility: 'opensource',
    visibilityLabel: 'Open Source • Acadêmico',
    summary:
      'Sistema web desenvolvido para gerenciamento de empréstimo, devolução e histórico de movimentação de chaves físicas de salas e ambientes.',
    problem:
      'Controle manual vulnerável a perdas e dificuldade em identificar rapidamente quem estava com determinada chave em tempo real.',
    solution:
      'Aplicação CRUD completa com cadastro de chaves, usuários/responsáveis e registro automatizado de data/hora de retirada e devolução.',
    impact:
      'Aplicação prática de modelagem de banco de dados, lógica de programação e construção de interface funcional apresentada na graduação.',
    tags: ['CRUD', 'Banco de Dados', 'Desenvolvimento Web', 'Lógica de Negócios'],
    githubUrl: 'https://github.com/eduandrade2903/Key',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'ph-apoio',
    role: 'Desenvolvedor de Sistemas Júnior',
    company: 'PH Apoio Administrativo',
    period: 'Out/2025 – Presente',
    current: true,
    bullets: [
      'Desenvolvimento e manutenção de APIs RESTful escaláveis utilizando PHP, Java com Spring Boot e Node.js.',
      'Criação e gerenciamento de ambientes de desenvolvimento e produção com Docker, garantindo padronização e portabilidade.',
      'Resolução de bugs, implementação de novas features com bancos relacionais, code reviews e rituais ágeis.',
    ],
  },
  {
    id: 'agility',
    role: 'Desenvolvedor de Sistemas Júnior',
    company: 'Agility Facilities Serviços LTDA',
    period: 'Ago/2025 – Out/2025',
    bullets: [
      'Desenvolvimento e manutenção de sistemas web, aplicativos móveis e infraestrutura em cloud utilizando PHP, Java, Vue.js e AWS.',
      'Integração de APIs e otimização de consultas SQL em MySQL e PostgreSQL.',
    ],
  },
  {
    id: 'liga-infra',
    role: 'Técnico de Suporte de Infraestrutura',
    company: 'Liga Paranaense de Combate ao Câncer',
    period: 'Dez/2024 – Ago/2025',
    bullets: [
      'Suporte técnico N1 e N2, diagnóstico e resolução de incidentes críticos de hardware, software e redes, desenvolvendo forte visão sistêmica de produção.',
    ],
  },
  {
    id: 'liga-logistica',
    role: 'Assistente de Logística',
    company: 'Liga Paranaense de Combate ao Câncer',
    period: 'Mai/2023 – Dez/2024',
    bullets: [
      'Gestão de fluxo de materiais e conferência fiscal em ambiente hospitalar de alto volume, consolidando organização e atenção aos detalhes.',
    ],
  },
  {
    id: 'compass',
    role: 'Estágio em Desenvolvimento (Bolsista)',
    company: 'Compass.uol',
    period: 'Abr/2022 – Ago/2022',
    bullets: [
      'Desenvolvimento de aplicações Front-end com Angular em ambiente ágil (Scrum, dailies, sprints, Jira/Trello).',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    title: 'Tecnologia em Análise e Desenvolvimento de Sistemas',
    institution: 'UniDom Bosco, Curitiba/PR',
    detail: 'Completo',
  },
  {
    title: 'Curso Técnico em Desenvolvimento de Sistemas',
    institution: 'SENAI, Curitiba/PR',
    detail: 'Ago/2021 – Dezembro/2022',
  },
  {
    title: 'Idiomas',
    institution: 'Inglês Intermediário',
    detail: 'Leitura e escrita técnica',
  },
];
