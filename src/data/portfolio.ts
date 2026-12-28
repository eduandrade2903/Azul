export type Lang = 'pt' | 'en';

export interface SkillCategory {
  id: string;
  shortLabel: string;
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

export interface ProjectArtifact {
  label: string;
  code: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  context: string;
  badgeType: 'corporate' | 'demo' | 'opensource';
  visibilityLabel: string;
  summary: string;
  problem?: string;
  solution?: string;
  impact: string;
  tags: string[];
  flowDiagram?: FlowNode[];
  demoType?: 'workflow' | 'batch-hr' | 'ocr';
  artifact?: ProjectArtifact;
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

export interface SnapshotRow {
  label: string;
  value: string;
}

export const CONTACT_INFO = {
  email: 'eduardo.devcntt@gmail.com',
  linkedin: 'https://www.linkedin.com/in/eduardo-de-andrade-055575232/',
  linkedinDisplay: '/in/eduardo-de-andrade',
  github: 'https://github.com/eduandrade2903',
  githubDisplay: '@eduandrade2903',
  whatsappDisplay: '+55 (41) 98430-3124',
  whatsappUrl: 'https://wa.me/5541984303124',
};

const WORKFLOW_ARTIFACT = `-- Auditoria de transições de status (PostgreSQL / MySQL)
CREATE TABLE process_audit_log (
  id           BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  process_id   BIGINT NOT NULL REFERENCES processes(id),
  from_status  VARCHAR(32) NOT NULL,
  to_status    VARCHAR(32) NOT NULL,
  actor_id     VARCHAR(64) NOT NULL,
  changed_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_audit_process_time
  ON process_audit_log (process_id, changed_at DESC);`;

const BATCH_HR_ARTIFACT = `// Contrato de validação de lote + upload S3 (Node.js / PHP)
POST /api/v1/hr/batches/payroll
Content-Type: multipart/form-data

// Pipeline por arquivo extraído do .zip:
1. Valida MIME (application/pdf) + tamanho <= 5 MB
2. Calcula SHA-256 para evitar reprocessamento duplicado
3. Extrai CPF/competência -> vincula em hr_documents (FK employee_id)
4. Envia objeto criptografado (SSE-S3) com key:
   hr/{company_id}/{year}-{month}/{sha256}.pdf
5. Disponibiliza download via Pre-signed URL (TTL 120s)`;

const OCR_ARTIFACT = `// Resposta estruturada da extração OCR -> vínculo ao processo
POST /api/v1/processes/2048/attachments/ocr
{
  "document_id": "doc_94a8f1",
  "source_file": "documento_anexo_01.pdf",
  "extracted_fields": {
    "invoice_number": "NF-e 004.892",
    "issuer_cnpj": "12.345.678/0001-90",
    "issued_at": "2025-11-12",
    "total_brl": 2450.00
  },
  "validation": {
    "cnpj_checksum": true,
    "linked_to_process": 2048
  }
}`;

export const PORTFOLIO_DATA: Record<
  Lang,
  {
    htmlLang: string;
    pageTitle: string;
    nav: { href: string; label: string }[];
    ui: {
      skipToContent: string;
      toggleThemeLight: string;
      toggleThemeDark: string;
      openMenu: string;
      closeMenu: string;
      exploreProjects: string;
      contactBtn: string;
      printProfile: string;
      snapshotHeader: string;
      snapshotRuntime: string;
      aboutTitle: string;
      aboutSubtitle: string;
      filterAriaLabel: string;
      filterAll: string;
      pillarsTitle: string;
      infraTitle: string;
      infraSubtitle: string;
      projectsTitle: string;
      projectsSubtitle: string;
      viewArchitecture: string;
      viewArchitectureDemo: string;
      githubRepo: string;
      problemLabel: string;
      solutionLabel: string;
      impactLabel: string;
      experienceTitle: string;
      experienceSubtitle: string;
      emailLabel: string;
      emailCopied: string;
      whatsappLabel: string;
      rightsReserved: string;
      modalSuffix: string;
      closeModal: string;
      diagramLabel: string;
      tabSimulation: string;
      tabArtifact: string;
      workflowTitle: string;
      workflowDesc: string;
      advanceStage: string;
      finished: string;
      resetSim: string;
      batchTitle: string;
      batchDesc: string;
      batchRun: string;
      batchReset: string;
      ocrTitle: string;
      ocrDesc: string;
      ocrRun: string;
      ocrResetAria: string;
      ocrWaiting: string;
      ocrDocLabel: string;
      ocrCnpjLabel: string;
      ocrAmountLabel: string;
      ocrDone: string;
    };
    profile: {
      name: string;
      headline: string;
      location: string;
      availabilityBadge: string;
      heroSubtitle: string;
      snapshotRows: SnapshotRow[];
      bio: string[];
      contactCta: string;
      footerSeal: string;
    };
    skills: SkillCategory[];
    pillars: Pillar[];
    infra: InfraItem[];
    projects: ProjectItem[];
    experiences: ExperienceItem[];
    education: EducationItem[];
  }
> = {
  pt: {
    htmlLang: 'pt-BR',
    pageTitle: 'Eduardo de Andrade — Desenvolvedor Full-Stack & Infraestrutura',
    nav: [
      { href: '#sobre', label: 'Sobre' },
      { href: '#infra', label: 'Infraestrutura' },
      { href: '#projetos', label: 'Projetos' },
      { href: '#experiencia', label: 'Experiência' },
      { href: '#contato', label: 'Contato' },
    ],
    ui: {
      skipToContent: 'Pular para o conteúdo',
      toggleThemeLight: 'Alternar para modo claro',
      toggleThemeDark: 'Alternar para modo escuro',
      openMenu: 'Abrir menu',
      closeMenu: 'Fechar menu',
      exploreProjects: 'Ver Projetos',
      contactBtn: 'Entrar em Contato',
      printProfile: 'Imprimir / Salvar PDF',
      snapshotHeader: 'Snapshot Técnico',
      snapshotRuntime: 'Docker + Nginx :8090',
      aboutTitle: 'Sobre & Stack Técnica',
      aboutSubtitle:
        'Formação em Análise e Desenvolvimento de Sistemas aliada à prática em infraestrutura, redes e cloud.',
      filterAriaLabel: 'Filtrar categoria de habilidades',
      filterAll: 'Todas',
      pillarsTitle: 'Como a bagagem operacional reforça o código',
      infraTitle: 'Infraestrutura, Cloud & DevOps na Prática',
      infraSubtitle:
        'Experiência direta com containerização, proxy reverso Nginx, AWS e otimização de banco de dados.',
      projectsTitle: 'Estudos de Caso & Projetos',
      projectsSubtitle:
        'Sistemas corporativos em produção (código privado com fluxo de dados e artefatos técnicos) e repositórios públicos.',
      viewArchitecture: 'Ver Arquitetura',
      viewArchitectureDemo: 'Ver Arquitetura & Demo',
      githubRepo: 'Repositório GitHub',
      problemLabel: 'Problema:',
      solutionLabel: 'Solução:',
      impactLabel: 'Resultado:',
      experienceTitle: 'Experiência Profissional & Formação',
      experienceSubtitle:
        'Transição da logística hospitalar e suporte N1/N2 para desenvolvimento back-end, full-stack e containers.',
      emailLabel: 'E-mail (clique para copiar)',
      emailCopied: 'Copiado para a área de transferência!',
      whatsappLabel: 'WhatsApp / Telefone',
      rightsReserved: 'Todos os direitos reservados.',
      modalSuffix: 'Arquitetura & Especificação',
      closeModal: 'Fechar modal',
      diagramLabel: 'FLUXO DE DADOS',
      tabSimulation: 'Simulação',
      tabArtifact: 'Artefato Técnico',
      workflowTitle: 'Simulação: Fluxo de Processo #2048',
      workflowDesc: 'Avance a etapa do processo para registrar a transição e o log de auditoria.',
      advanceStage: 'Avançar Etapa',
      finished: 'Finalizado',
      resetSim: 'Reiniciar simulação',
      batchTitle: 'Simulação: Validação & Upload em Lote (RH)',
      batchDesc: 'Simule a verificação SHA-256 de um lote de holerites e o envio para bucket privado S3.',
      batchRun: 'Simular Upload em Lote',
      batchReset: 'Resetar Lote',
      ocrTitle: 'Simulação: Captura & Extração via OCR',
      ocrDesc: 'Execute a leitura de exemplo para extrair campos estruturados e vincular ao processo.',
      ocrRun: 'Simular Leitura OCR',
      ocrResetAria: 'Reiniciar simulação OCR',
      ocrWaiting: 'Aguardando OCR...',
      ocrDocLabel: 'Protocolo / Documento',
      ocrCnpjLabel: 'CNPJ Identificado',
      ocrAmountLabel: 'Valor Extraído',
      ocrDone: 'Campos indexados e vinculados ao processo digital via API REST.',
    },
    profile: {
      name: 'Eduardo de Andrade',
      headline: 'Desenvolvedor Full-Stack & Infraestrutura',
      location: 'Curitiba, PR — Brasil (Remoto, híbrido ou presencial)',
      availabilityBadge: 'Disponível para oportunidades Full-Stack / Back-end',
      heroSubtitle:
        'Desenvolvo APIs e aplicações web com Java (Spring Boot), PHP, Node.js, Angular e Vue.js — apoiado por vivência real em suporte N1/N2, Docker, Nginx e AWS.',
      snapshotRows: [
        {
          label: 'Cargo Atual',
          value: 'Desenvolvedor de Sistemas Júnior @ PH Apoio Administrativo',
        },
        {
          label: 'Back-end & Dados',
          value: 'Java (Spring Boot) · PHP · Node.js · MySQL · PostgreSQL',
        },
        {
          label: 'Front-end',
          value: 'Angular · Vue.js · TypeScript · HTML5/CSS3',
        },
        {
          label: 'Produção & Infra',
          value: 'Docker Multi-stage · Nginx Proxy Reverso · AWS EC2/S3 · Linux',
        },
      ],
      bio: [
        'Sou formado em Análise e Desenvolvimento de Sistemas (UniDom Bosco) e Técnico pelo SENAI. Minha trajetória combina logística hospitalar de alto volume, suporte de infraestrutura N1/N2 e desenvolvimento full-stack.',
        'Hoje atuo com foco em back-end e integração de sistemas: construindo APIs RESTful, otimizando consultas SQL em bancos relacionais e padronizando ambientes com Docker para que o código rode de forma previsível do desenvolvimento à produção.',
      ],
      contactCta:
        'Precisa de um desenvolvedor que entende tanto do código quanto da infraestrutura onde ele roda?',
      footerSeal: 'Deploy: Build multi-stage em Docker servido via Nginx (:8090).',
    },
    skills: [
      {
        id: 'backend',
        shortLabel: 'Back-end',
        title: 'Back-end & APIs',
        items: ['Java', 'Spring Boot', 'PHP', 'Node.js', 'APIs RESTful'],
      },
      {
        id: 'frontend',
        shortLabel: 'Front-end',
        title: 'Front-end',
        items: ['Angular', 'Vue.js', 'TypeScript', 'JavaScript', 'HTML5 / CSS3'],
      },
      {
        id: 'database',
        shortLabel: 'Banco de Dados',
        title: 'Banco de Dados',
        items: ['MySQL', 'PostgreSQL', 'Modelagem Relacional', 'Indexação & Queries SQL'],
      },
      {
        id: 'devops',
        shortLabel: 'DevOps & Cloud',
        title: 'DevOps, Cloud & Infraestrutura',
        items: ['Docker (Multi-stage)', 'AWS (EC2 / S3)', 'Nginx', 'Linux / WSL2', 'Redes & Diagnóstico'],
      },
      {
        id: 'methods',
        shortLabel: 'Gestão',
        title: 'Metodologias & Fluxo',
        items: ['Git', 'Scrum', 'Jira', 'Trello', 'Code Review', 'Documentação Técnica'],
      },
    ],
    pillars: [
      {
        id: 'traceability',
        tag: 'Logística Hospitalar',
        title: 'Rastreabilidade & Integridade',
        description:
          'Conferência fiscal e controle de fluxo em ambiente hospitalar aplicados a regras de negócio consistentes e histórico auditável.',
      },
      {
        id: 'diagnostics',
        tag: 'Suporte N1/N2',
        title: 'Diagnóstico em Produção',
        description:
          'Experiência com incidentes de hardware, software e rede para investigar gargalos além da camada de aplicação.',
      },
      {
        id: 'agile-docs',
        tag: 'Engenharia',
        title: 'Documentação & Code Review',
        description:
          'Contratos de API e fluxos versionados junto ao repositório, com entregas orientadas a Scrum, Jira e revisão de código.',
      },
    ],
    infra: [
      {
        id: 'containers',
        title: 'Containerização & Build Multi-stage',
        description:
          'Imagens Docker enxutas com separação entre etapa de build e runtime Nginx/API, evitando divergências entre ambiente local e servidor.',
        stack: ['Docker', 'Multi-stage Build', 'Docker Compose'],
      },
      {
        id: 'linux-nginx',
        title: 'Nginx & Ambientes Linux',
        description:
          'Configuração de proxy reverso, compressão gzip, cache de assets com hash, headers de segurança e healthcheck em servidores Linux.',
        stack: ['Nginx', 'Linux / WSL2', 'Proxy Reverso'],
      },
      {
        id: 'aws-cloud',
        title: 'AWS EC2 & Armazenamento S3',
        description:
          'Hospedagem de aplicações em instâncias EC2 e armazenamento privado de documentos corporativos em buckets S3 com URLs assinadas.',
        stack: ['AWS EC2', 'AWS S3', 'Pre-signed URLs'],
      },
      {
        id: 'db-perf',
        title: 'Modelagem & Tuning SQL',
        description:
          'Normalização relacional, índices compostos e análise de consultas em MySQL e PostgreSQL para tabelas com alto volume de registros.',
        stack: ['MySQL', 'PostgreSQL', 'Índices SQL'],
      },
    ],
    projects: [
      {
        id: 'process-control',
        number: 'Projeto 01',
        title: 'Sistema de Controle de Processos Internos',
        context: 'PH Apoio Administrativo',
        badgeType: 'corporate',
        visibilityLabel: 'Corporativo • Código Privado',
        summary:
          'Sistema web para centralizar, rastrear e auditar etapas de processos administrativos entre setores internos.',
        problem:
          'Falta de rastreabilidade nas transições de status entre áreas e dificuldade para auditar quem alterou cada etapa.',
        solution:
          'APIs RESTful com máquina de estados, registro imutável de auditoria em SQL e ambiente containerizado em Docker.',
        impact:
          'Histórico completo de transições por processo e padronização do deploy entre desenvolvimento e produção.',
        tags: ['PHP', 'Docker', 'SQL', 'REST API', 'Auditoria'],
        demoType: 'workflow',
        artifact: {
          label: 'DDL SQL — Tabela de Auditoria & Índice',
          code: WORKFLOW_ARTIFACT,
        },
        flowDiagram: [
          { label: 'Front-end Web', sublabel: 'Painel & Transições' },
          { label: 'API REST', sublabel: 'Validação de Estado' },
          { label: 'Motor de Regras', sublabel: 'Status & Auditoria' },
          { label: 'Banco Relacional', sublabel: 'SQL (Containerizado)' },
        ],
      },
      {
        id: 'hr-portal',
        number: 'Projeto 02',
        title: 'Portal de Documentos e Gestão de RH',
        context: 'Sistema em Produção',
        badgeType: 'corporate',
        visibilityLabel: 'Produção • Código Privado',
        summary:
          'Plataforma para upload em lote, indexação e disponibilização segura de holerites, recibos e informes aos colaboradores.',
        problem:
          'Risco de falha em uploads em massa, arquivos duplicados e lentidão na busca de documentos por competência.',
        solution:
          'Validação de integridade por checksum SHA-256, vínculo de metadados em SQL, armazenamento em AWS S3 e otimização de queries.',
        impact:
          'Disponibilização mensal previsível dos documentos com download autenticado via URLs temporárias.',
        tags: ['PHP', 'Node.js', 'MySQL / PostgreSQL', 'AWS S3'],
        demoType: 'batch-hr',
        artifact: {
          label: 'Pipeline de Validação & Upload S3',
          code: BATCH_HR_ARTIFACT,
        },
        flowDiagram: [
          { label: 'Upload em Lote', sublabel: 'Departamento Pessoal' },
          { label: 'Validação & Parser', sublabel: 'SHA-256 + CPF' },
          { label: 'Storage + SQL', sublabel: 'AWS S3 + Metadados' },
          { label: 'Portal Colaborador', sublabel: 'Pre-signed URL' },
        ],
      },
      {
        id: 'ocr-capture',
        number: 'Projeto 03',
        title: 'Captura e Indexação de Documentos (OCR)',
        context: 'Aplicação Web',
        badgeType: 'demo',
        visibilityLabel: 'Open Source • Demo',
        summary:
          'Aplicação para abertura de processos digitais vinculada à leitura automatizada de comprovantes e extração estruturada via OCR.',
        problem:
          'Digitação manual lenta de notas fiscais e perda de vínculo entre anexos e o número do processo.',
        solution:
          'Upload guiado com extração de campos (NF-e, CNPJ, valor), validação de formato e persistência relacional via API REST.',
        impact:
          'Cadastro estruturado no ato do anexo e rastreabilidade direta do documento dentro do processo.',
        tags: ['Back-end API', 'Front-end Web', 'OCR', 'SQL'],
        demoType: 'ocr',
        githubUrl: 'https://github.com/eduandrade2903/frontDocs',
        artifact: {
          label: 'Contrato JSON — Extração OCR',
          code: OCR_ARTIFACT,
        },
        flowDiagram: [
          { label: 'Upload', sublabel: 'PDF / Imagem' },
          { label: 'Engine OCR', sublabel: 'Leitura de Texto' },
          { label: 'Parser & Validação', sublabel: 'NF-e / CNPJ / Valor' },
          { label: 'Vínculo SQL', sublabel: 'API REST' },
        ],
      },
      {
        id: 'custom-integrations',
        number: 'Projeto 04',
        title: 'Integrações & Sistemas Sob Medida',
        context: 'Automação Operacional',
        badgeType: 'opensource',
        visibilityLabel: 'Open Source • Case',
        summary:
          'Ferramentas e integrações via API para eliminar triagem manual e controles em planilhas.',
        subcases: [
          {
            title: 'Portal de Suporte com Roteamento via WhatsApp',
            description:
              'Abertura de chamados com anexos que disparam notificações estruturadas via webhook/API para o setor técnico responsável.',
          },
          {
            title: 'Gestão para Produção Sob Demanda (Impressão 3D)',
            description:
              'Controle de estoque de filamentos, consignação, cálculo de custo por peso/tempo de máquina e fluxo financeiro.',
          },
        ],
        impact:
          'Padronização da entrada de chamados e visibilidade de custo por peça produzida.',
        tags: ['Webhooks', 'Integração de APIs', 'Full-Stack'],
        githubUrl: 'https://github.com/eduandrade2903/lumen3d',
      },
      {
        id: 'keycontrol',
        number: 'Projeto 05',
        title: 'Controle de Chaves (KeyControl)',
        context: 'Projeto Acadêmico (UniDom Bosco)',
        badgeType: 'opensource',
        visibilityLabel: 'Open Source • Acadêmico',
        summary:
          'Sistema web CRUD para registro de retirada, devolução e histórico de chaves físicas de salas.',
        problem:
          'Controle em papel sujeito a extravios e sem visibilidade de quem estava com cada chave.',
        solution:
          'Cadastro de chaves e responsáveis com registro de data/hora de movimentação em banco relacional.',
        impact:
          'Projeto prático de modelagem relacional e interface web apresentado na graduação.',
        tags: ['CRUD', 'Banco de Dados', 'Web'],
        githubUrl: 'https://github.com/eduandrade2903/Key',
      },
    ],
    experiences: [
      {
        id: 'ph-apoio',
        role: 'Desenvolvedor de Sistemas Júnior',
        company: 'PH Apoio Administrativo',
        period: 'Out/2025 – Presente',
        current: true,
        bullets: [
          'Desenvolvimento e manutenção de APIs RESTful com PHP, Java (Spring Boot) e Node.js.',
          'Padronização de ambientes de desenvolvimento e produção com Docker e Docker Compose.',
          'Correção de bugs, modelagem/consultas em bancos relacionais, code reviews e entregas em Scrum.',
        ],
      },
      {
        id: 'agility',
        role: 'Desenvolvedor de Sistemas Júnior',
        company: 'Agility Facilities Serviços LTDA',
        period: 'Ago/2025 – Out/2025',
        bullets: [
          'Manutenção e evolução de sistemas web e infraestrutura em cloud com PHP, Java, Vue.js e AWS.',
          'Integração de APIs e otimização de consultas SQL em MySQL e PostgreSQL.',
        ],
      },
      {
        id: 'liga-infra',
        role: 'Técnico de Suporte de Infraestrutura',
        company: 'Liga Paranaense de Combate ao Câncer',
        period: 'Dez/2024 – Ago/2025',
        bullets: [
          'Atendimento N1 e N2, diagnóstico e resolução de incidentes de hardware, software e redes em ambiente hospitalar.',
        ],
      },
      {
        id: 'liga-logistica',
        role: 'Assistente de Logística',
        company: 'Liga Paranaense de Combate ao Câncer',
        period: 'Mai/2023 – Dez/2024',
        bullets: [
          'Controle de fluxo de materiais e conferência fiscal em operação hospitalar de alto volume.',
        ],
      },
      {
        id: 'compass',
        role: 'Estágio em Desenvolvimento (Bolsista)',
        company: 'Compass.uol',
        period: 'Abr/2022 – Ago/2022',
        bullets: [
          'Desenvolvimento Front-end com Angular em squads ágeis (Scrum, sprints, Jira/Trello).',
        ],
      },
    ],
    education: [
      {
        title: 'Análise e Desenvolvimento de Sistemas',
        institution: 'UniDom Bosco, Curitiba/PR',
        detail: 'Tecnólogo Completo',
      },
      {
        title: 'Técnico em Desenvolvimento de Sistemas',
        institution: 'SENAI, Curitiba/PR',
        detail: 'Ago/2021 – Dez/2022',
      },
      {
        title: 'Idiomas',
        institution: 'Inglês Intermediário',
        detail: 'Leitura e escrita técnica',
      },
    ],
  },
  en: {
    htmlLang: 'en',
    pageTitle: 'Eduardo de Andrade — Full-Stack Developer & Infrastructure',
    nav: [
      { href: '#sobre', label: 'About' },
      { href: '#infra', label: 'Infrastructure' },
      { href: '#projetos', label: 'Projects' },
      { href: '#experiencia', label: 'Experience' },
      { href: '#contato', label: 'Contact' },
    ],
    ui: {
      skipToContent: 'Skip to content',
      toggleThemeLight: 'Switch to light mode',
      toggleThemeDark: 'Switch to dark mode',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      exploreProjects: 'View Projects',
      contactBtn: 'Get in Touch',
      printProfile: 'Print / Save PDF',
      snapshotHeader: 'Technical Snapshot',
      snapshotRuntime: 'Docker + Nginx :8090',
      aboutTitle: 'About & Tech Stack',
      aboutSubtitle:
        'Systems Analysis degree paired with hands-on infrastructure, networking, and cloud operations.',
      filterAriaLabel: 'Filter skill category',
      filterAll: 'All',
      pillarsTitle: 'How operations experience strengthens software delivery',
      infraTitle: 'Infrastructure, Cloud & DevOps in Practice',
      infraSubtitle:
        'Hands-on work with containerization, Nginx reverse proxy, AWS, and relational database tuning.',
      projectsTitle: 'Case Studies & Projects',
      projectsSubtitle:
        'Production corporate systems (private code with data-flow diagrams and technical artifacts) and public repositories.',
      viewArchitecture: 'View Architecture',
      viewArchitectureDemo: 'View Architecture & Demo',
      githubRepo: 'GitHub Repository',
      problemLabel: 'Problem:',
      solutionLabel: 'Solution:',
      impactLabel: 'Outcome:',
      experienceTitle: 'Experience & Education',
      experienceSubtitle:
        'Progression from high-volume hospital logistics and N1/N2 support into back-end, full-stack, and containers.',
      emailLabel: 'Email (click to copy)',
      emailCopied: 'Copied to clipboard!',
      whatsappLabel: 'WhatsApp / Phone',
      rightsReserved: 'All rights reserved.',
      modalSuffix: 'Architecture & Specification',
      closeModal: 'Close modal',
      diagramLabel: 'DATA FLOW',
      tabSimulation: 'Simulation',
      tabArtifact: 'Technical Artifact',
      workflowTitle: 'Simulation: Process Workflow #2048',
      workflowDesc: 'Advance the process stage to record the state transition and SQL audit log.',
      advanceStage: 'Advance Stage',
      finished: 'Completed',
      resetSim: 'Reset simulation',
      batchTitle: 'Simulation: Batch Validation & Upload (HR)',
      batchDesc: 'Simulate SHA-256 verification of a payroll batch and private S3 upload.',
      batchRun: 'Run Batch Upload',
      batchReset: 'Reset Batch',
      ocrTitle: 'Simulation: OCR Capture & Extraction',
      ocrDesc: 'Run sample extraction to parse structured fields and link them to a process.',
      ocrRun: 'Run OCR Extraction',
      ocrResetAria: 'Reset OCR simulation',
      ocrWaiting: 'Waiting for OCR...',
      ocrDocLabel: 'Document / Invoice',
      ocrCnpjLabel: 'Tax ID (CNPJ)',
      ocrAmountLabel: 'Extracted Amount',
      ocrDone: 'Fields indexed and linked to the digital process via REST API.',
    },
    profile: {
      name: 'Eduardo de Andrade',
      headline: 'Full-Stack Developer & Infrastructure',
      location: 'Curitiba, PR — Brazil (Remote, hybrid, or on-site)',
      availabilityBadge: 'Open to Full-Stack / Back-end opportunities',
      heroSubtitle:
        'I build web applications and REST APIs with Java (Spring Boot), PHP, Node.js, Angular, and Vue.js — backed by real N1/N2 support, Docker, Nginx, and AWS experience.',
      snapshotRows: [
        {
          label: 'Current Role',
          value: 'Junior Systems Developer @ PH Apoio Administrativo',
        },
        {
          label: 'Back-end & Data',
          value: 'Java (Spring Boot) · PHP · Node.js · MySQL · PostgreSQL',
        },
        {
          label: 'Front-end',
          value: 'Angular · Vue.js · TypeScript · HTML5/CSS3',
        },
        {
          label: 'Production & Infra',
          value: 'Docker Multi-stage · Nginx Reverse Proxy · AWS EC2/S3 · Linux',
        },
      ],
      bio: [
        'I hold a degree in Systems Analysis and Development (UniDom Bosco) and a Technical diploma from SENAI. My background bridges high-volume hospital logistics, N1/N2 infrastructure support, and full-stack software engineering.',
        'Currently focused on back-end and system integration: building RESTful APIs, tuning relational SQL queries, and standardizing environments with Docker so applications behave predictably from local dev to production.',
      ],
      contactCta:
        'Looking for a developer who understands both application code and the infrastructure it runs on?',
      footerSeal: 'Deploy: Multi-stage Docker build served via Nginx (:8090).',
    },
    skills: [
      {
        id: 'backend',
        shortLabel: 'Back-end',
        title: 'Back-end & APIs',
        items: ['Java', 'Spring Boot', 'PHP', 'Node.js', 'RESTful APIs'],
      },
      {
        id: 'frontend',
        shortLabel: 'Front-end',
        title: 'Front-end',
        items: ['Angular', 'Vue.js', 'TypeScript', 'JavaScript', 'HTML5 / CSS3'],
      },
      {
        id: 'database',
        shortLabel: 'Databases',
        title: 'Databases',
        items: ['MySQL', 'PostgreSQL', 'Relational Modeling', 'SQL Indexing & Tuning'],
      },
      {
        id: 'devops',
        shortLabel: 'DevOps & Cloud',
        title: 'DevOps, Cloud & Infrastructure',
        items: ['Docker (Multi-stage)', 'AWS (EC2 / S3)', 'Nginx', 'Linux / WSL2', 'Networking & Diagnostics'],
      },
      {
        id: 'methods',
        shortLabel: 'Workflow',
        title: 'Methods & Collaboration',
        items: ['Git', 'Scrum', 'Jira', 'Trello', 'Code Review', 'Technical Docs'],
      },
    ],
    pillars: [
      {
        id: 'traceability',
        tag: 'Hospital Logistics',
        title: 'Traceability & Data Integrity',
        description:
          'Fiscal verification and high-volume hospital flow control translated into strict business rules and auditable history.',
      },
      {
        id: 'diagnostics',
        tag: 'N1/N2 Support',
        title: 'Production Diagnostics',
        description:
          'Hands-on incident troubleshooting across hardware, OS, and networks to debug bottlenecks beyond the app layer.',
      },
      {
        id: 'agile-docs',
        tag: 'Engineering',
        title: 'Docs & Code Review',
        description:
          'Versioned API contracts and process flows alongside code, delivered through Scrum rituals, Jira, and peer reviews.',
      },
    ],
    infra: [
      {
        id: 'containers',
        title: 'Containerization & Multi-stage Builds',
        description:
          'Lean Docker images separating build stages from Nginx/API runtime to eliminate dev-to-prod environment drift.',
        stack: ['Docker', 'Multi-stage Build', 'Docker Compose'],
      },
      {
        id: 'linux-nginx',
        title: 'Nginx & Linux Environments',
        description:
          'Reverse proxy setup, gzip compression, hashed asset caching, security headers, and container healthchecks on Linux.',
        stack: ['Nginx', 'Linux / WSL2', 'Reverse Proxy'],
      },
      {
        id: 'aws-cloud',
        title: 'AWS EC2 & S3 Storage',
        description:
          'Application hosting on EC2 instances and private corporate document storage in S3 buckets with pre-signed URLs.',
        stack: ['AWS EC2', 'AWS S3', 'Pre-signed URLs'],
      },
      {
        id: 'db-perf',
        title: 'SQL Modeling & Query Tuning',
        description:
          'Relational normalization, composite indexes, and query optimization in MySQL and PostgreSQL for large tables.',
        stack: ['MySQL', 'PostgreSQL', 'SQL Indexes'],
      },
    ],
    projects: [
      {
        id: 'process-control',
        number: 'Project 01',
        title: 'Internal Process Control System',
        context: 'PH Apoio Administrativo',
        badgeType: 'corporate',
        visibilityLabel: 'Corporate • Private Code',
        summary:
          'Web system built to centralize, track, and audit internal administrative workflows across departments.',
        problem:
          'Lack of visibility on status transitions between teams and no reliable audit trail per step.',
        solution:
          'RESTful APIs enforcing state-machine rules, immutable SQL audit logging, and Dockerized deployment.',
        impact:
          'Full transition history per process and consistent environment parity from local dev to production.',
        tags: ['PHP', 'Docker', 'SQL', 'REST API', 'Audit Log'],
        demoType: 'workflow',
        artifact: {
          label: 'SQL DDL — Audit Table & Index',
          code: WORKFLOW_ARTIFACT,
        },
        flowDiagram: [
          { label: 'Web Front-end', sublabel: 'Board & Transitions' },
          { label: 'REST API', sublabel: 'State Validation' },
          { label: 'Rule Engine', sublabel: 'Status & Audit' },
          { label: 'Relational DB', sublabel: 'SQL (Dockerized)' },
        ],
      },
      {
        id: 'hr-portal',
        number: 'Project 02',
        title: 'HR Document & Payslip Portal',
        context: 'Production System',
        badgeType: 'corporate',
        visibilityLabel: 'Production • Private Code',
        summary:
          'Platform for batch uploading, indexing, and securely delivering employee payslips, receipts, and tax statements.',
        problem:
          'Risk of partial failures during batch uploads, duplicate files, and slow queries by payroll period.',
        solution:
          'SHA-256 integrity checks, relational metadata indexing, private AWS S3 storage, and SQL query tuning.',
        impact:
          'Predictable monthly payroll delivery with authenticated downloads via short-lived pre-signed URLs.',
        tags: ['PHP', 'Node.js', 'MySQL / PostgreSQL', 'AWS S3'],
        demoType: 'batch-hr',
        artifact: {
          label: 'Validation & S3 Upload Pipeline',
          code: BATCH_HR_ARTIFACT,
        },
        flowDiagram: [
          { label: 'Batch Upload', sublabel: 'HR Department' },
          { label: 'Parser & Check', sublabel: 'SHA-256 + Tax ID' },
          { label: 'Storage + SQL', sublabel: 'AWS S3 + Metadata' },
          { label: 'Employee Portal', sublabel: 'Pre-signed URL' },
        ],
      },
      {
        id: 'ocr-capture',
        number: 'Project 03',
        title: 'Document Capture & OCR Indexing',
        context: 'Web Application',
        badgeType: 'demo',
        visibilityLabel: 'Open Source • Demo',
        summary:
          'Web app for opening digital processes paired with automated receipt/invoice reading and structured OCR extraction.',
        problem:
          'Slow manual invoice entry and broken links between physical/PDF attachments and process records.',
        solution:
          'Guided upload with OCR field extraction (invoice #, CNPJ, amount), format validation, and REST persistence.',
        impact:
          'Structured metadata captured on upload with direct traceability inside each process.',
        tags: ['Back-end API', 'Front-end Web', 'OCR', 'SQL'],
        demoType: 'ocr',
        githubUrl: 'https://github.com/eduandrade2903/frontDocs',
        artifact: {
          label: 'JSON Contract — OCR Extraction',
          code: OCR_ARTIFACT,
        },
        flowDiagram: [
          { label: 'Upload', sublabel: 'PDF / Image' },
          { label: 'OCR Engine', sublabel: 'Text Recognition' },
          { label: 'Parser & Check', sublabel: 'Invoice / Tax ID' },
          { label: 'SQL Link', sublabel: 'REST API' },
        ],
      },
      {
        id: 'custom-integrations',
        number: 'Project 04',
        title: 'Custom Integrations & Ops Tools',
        context: 'Operational Automation',
        badgeType: 'opensource',
        visibilityLabel: 'Open Source • Case',
        summary:
          'API integrations and tailored operational tools built to replace manual triage and spreadsheets.',
        subcases: [
          {
            title: 'Support Portal with WhatsApp Routing',
            description:
              'Ticket submission with attachments triggering structured webhook/API notifications to the assigned technical team.',
          },
          {
            title: 'On-Demand 3D Printing Production Manager',
            description:
              'Filament inventory, consignment tracking, automated cost calculation by weight/machine time, and financial flow.',
          },
        ],
        impact:
          'Standardized ticket intake and clear unit-cost visibility per manufactured part.',
        tags: ['Webhooks', 'API Integration', 'Full-Stack'],
        githubUrl: 'https://github.com/eduandrade2903/lumen3d',
      },
      {
        id: 'keycontrol',
        number: 'Project 05',
        title: 'Key Management System (KeyControl)',
        context: 'Academic Project (UniDom Bosco)',
        badgeType: 'opensource',
        visibilityLabel: 'Open Source • Academic',
        summary:
          'CRUD web application for tracking physical room key checkouts, returns, and custody history.',
        problem:
          'Paper-based logs prone to lost keys and no real-time visibility into current key holders.',
        solution:
          'Key and user registry with timestamped checkout/return logs backed by a relational database.',
        impact:
          'Applied relational database modeling and full-stack fundamentals presented during graduation.',
        tags: ['CRUD', 'Database', 'Web'],
        githubUrl: 'https://github.com/eduandrade2903/Key',
      },
    ],
    experiences: [
      {
        id: 'ph-apoio',
        role: 'Junior Systems Developer',
        company: 'PH Apoio Administrativo',
        period: 'Oct/2025 – Present',
        current: true,
        bullets: [
          'Building and maintaining RESTful APIs using PHP, Java (Spring Boot), and Node.js.',
          'Standardizing dev and production environments with Docker and Docker Compose.',
          'Bug fixing, relational SQL queries/modeling, code reviews, and Scrum delivery.',
        ],
      },
      {
        id: 'agility',
        role: 'Junior Systems Developer',
        company: 'Agility Facilities Serviços LTDA',
        period: 'Aug/2025 – Oct/2025',
        bullets: [
          'Maintaining and evolving web systems and cloud infrastructure with PHP, Java, Vue.js, and AWS.',
          'API integrations and SQL query optimization in MySQL and PostgreSQL.',
        ],
      },
      {
        id: 'liga-infra',
        role: 'Infrastructure Support Technician',
        company: 'Liga Paranaense de Combate ao Câncer',
        period: 'Dec/2024 – Aug/2025',
        bullets: [
          'N1 and N2 technical support, diagnosing and resolving hardware, software, and network incidents in a hospital environment.',
        ],
      },
      {
        id: 'liga-logistica',
        role: 'Logistics Assistant',
        company: 'Liga Paranaense de Combate ao Câncer',
        period: 'May/2023 – Dec/2024',
        bullets: [
          'Material flow control and fiscal verification in a high-volume hospital operation.',
        ],
      },
      {
        id: 'compass',
        role: 'Software Development Intern',
        company: 'Compass.uol',
        period: 'Apr/2022 – Aug/2022',
        bullets: [
          'Front-end development with Angular in agile squads (Scrum, sprints, Jira/Trello).',
        ],
      },
    ],
    education: [
      {
        title: 'Systems Analysis and Development',
        institution: 'UniDom Bosco, Curitiba/PR',
        detail: 'Associate Degree (Completed)',
      },
      {
        title: 'Systems Development Technician',
        institution: 'SENAI, Curitiba/PR',
        detail: 'Aug/2021 – Dec/2022',
      },
      {
        title: 'Languages',
        institution: 'Intermediate English',
        detail: 'Technical reading & writing',
      },
    ],
  },
};
