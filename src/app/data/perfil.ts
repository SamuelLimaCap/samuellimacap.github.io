// Dados pessoais, experiências, habilidades e formação.
// Para atualizar o site, edite este arquivo e o projetos.ts.

export interface Experiencia {
  cargo: string;
  empresa: string;
  local?: string;
  periodo: string;
  logo?: string;
  destaques: string[];
  subdestaques?: { titulo: string; itens: string[] };
  stack: string[];
}

export interface GrupoHabilidade {
  titulo: string;
  itens: string[];
}

export interface Curso {
  nome: string;
  instituicao: string;
  periodo?: string;
  logo?: string;
  link?: string;
}

export const perfil = {
  nome: 'Samuel de Lima Capusesera',
  titulo: 'Desenvolvedor Back-End Java',
  subtitulo: 'Spring Boot · APIs REST · Integrações e Pagamentos',
  local: 'Guarulhos, São Paulo, Brasil',
  foto: 'imgs/eu.jpeg',
  email: 'samueldelimapessoal@gmail.com',
  linkedin: 'https://www.linkedin.com/in/samuellimacap/',
  github: 'https://github.com/SamuelLimaCap',
  whatsapp: 'https://wa.link/9g0282',
  resumo: [
    'Desenvolvedor back-end Java atuando em um ERP em produção para o setor de venda e blindagem de veículos, com foco em fluxos de pagamento e caixa (incluindo TEF), integrações com parceiros como o SAP e módulos fiscais.',
    'Experiência prática com Java, Spring Boot, APIs REST, SQL (Oracle e PostgreSQL), Git e GitLab CI/CD, testes unitários e análise de causa raiz de incidentes em produção, em time ágil (Scrum/Kanban).',
    'Em projetos pessoais, aplico Kotlin, OAuth2, processamento assíncrono com Kafka, Docker e arquitetura de microsserviços.',
  ],
  idiomas: 'Português nativo · Inglês intermediário',
  numeros: [
    { valor: '739', rotulo: 'testes no módulo NF-e (eram 214)' },
    { valor: '40+', rotulo: 'programas COBOL migrados para Java' },
    { valor: '5', rotulo: 'projetos pessoais com Java, Kafka e IA' },
  ],
};

export const experiencias: Experiencia[] = [
  {
    cargo: 'Desenvolvedor de Software (Trainee)',
    empresa: 'Support – Sistemas de Gestão',
    local: 'Remoto · São Paulo, SP',
    periodo: 'Jan/2026 – Atual',
    subdestaques: {
      titulo:
        'Sinc Small Business: desenvolvimento e refatoração (Java + Vue.js) da versão simplificada do ERP para pequenas empresas',
      itens: [
        'Fluxo de pagamento e caixa: verificação e estorno prévio de pagamentos do caixa e TEF (Sitef) antes do cancelamento, com endpoints no back-end Java',
        'Emissão de NF-e/NFC-e em contingência (EPEC e offline), com gestão e transmissão de pendências à SEFAZ e tratamento de retornos',
        'Geração do DANFE NFC-e com QR Code (JasperReports) e envio por e-mail',
      ],
    },
    destaques: [
      'Manutenção das APIs de integração SAP x SINC para operações de cartão e caixa',
      'Desenvolvimento back-end com Spring Boot em um ERP em produção, em time ágil (Scrum/Kanban), com implantação em WildFly e JBoss em ambiente Linux e CI/CD no GitLab',
      'Ampliação da suíte de testes unitários do módulo NF-e de 214 para 739 testes, com análise de cobertura no Sonar',
      'Identificação e correção de bugs críticos que passavam despercebidos havia anos, com análise de causa raiz',
      'Migração de mais de 40 programas COBOL para Java em diversos módulos, reimplementando regras de negócio não documentadas',
      'Adequação de módulos fiscais e de estoque às regras da Reforma Tributária',
      'Modelagem de dados e scripts SQL compatíveis com Oracle e PostgreSQL, com versionamento via dbupdater (Liquibase)',
      'Desenvolvimento de um módulo global para o WildFly que analisa o bytecode (.class) e impede o carregamento de dependências não utilizadas',
      'Uso de IA no fluxo de desenvolvimento: pipeline próprio de agentes com spec-driven development (SDD) para migrações',
    ],
    stack: [
      'Java', 'Spring Boot', 'Maven', 'Gradle', 'COBOL', 'JBoss', 'WildFly', 'Vue.js', 'TypeScript',
      'SQL', 'dbupdater', 'JasperReports', 'Git', 'GitLab CI/CD', 'Linux',
    ],
  },
  {
    cargo: 'Estagiário em Desenvolvimento de Software',
    empresa: 'Primesites',
    periodo: 'Jul/2021 – Nov/2021',
    logo: 'imgs/primesites.jpeg',
    destaques: [
      'Criação e manutenção de um CRM para gestão de leads de antecipação do FGTS intermediados pela empresa',
      'Criação de landing pages para empresas',
    ],
    stack: ['PHP', 'JavaScript', 'HTML', 'CSS', 'SQL', 'Bootstrap', 'jQuery', 'GitHub'],
  },
];

export const habilidades: GrupoHabilidade[] = [
  { titulo: 'Linguagens', itens: ['Java', 'Kotlin', 'SQL', 'TypeScript', 'JavaScript', 'COBOL', 'PHP'] },
  {
    titulo: 'Frameworks e plataformas',
    itens: ['Spring Boot', 'Quarkus', 'Angular', 'Vue.js', 'JasperReports', 'WildFly', 'JBoss', 'Bootstrap', 'jQuery'],
  },
  {
    titulo: 'Build, DevOps e ambiente',
    itens: [
      'Maven', 'Gradle', 'Git', 'GitLab CI/CD', 'Docker', 'Docker Compose', 'Kubernetes', 'Nginx',
      'Prometheus', 'Grafana', 'Linux',
    ],
  },
  {
    titulo: 'Arquitetura e práticas',
    itens: [
      'APIs REST', 'OAuth2', 'Integrações entre sistemas', 'Microsserviços', 'Kafka',
      'Arquitetura hexagonal', 'DDD', 'CQRS', 'Orientação a objetos', 'COBOL → Java web', 'Scrum', 'Kanban',
    ],
  },
  {
    titulo: 'Banco de dados',
    itens: ['Oracle SQL', 'PostgreSQL', 'Redis', 'Modelagem relacional', 'Flyway', 'Liquibase (dbupdater)'],
  },
  {
    titulo: 'IA no desenvolvimento',
    itens: [
      'Agentes e pipelines multiagente', 'RAG (embeddings e busca vetorial)', 'Spec-driven development (SDD)',
      'Claude Code', 'OpenCode',
    ],
  },
  {
    titulo: 'Qualidade',
    itens: ['Testes automatizados', 'Sonar', 'JaCoCo', 'Análise de causa raiz', 'Análise de performance'],
  },
  {
    titulo: 'Domínio de negócio',
    itens: [
      'ERP', 'NF-e/NFC-e', 'Contingência SEFAZ', 'ICMS/CIAP', 'Caixa e TEF', 'Gestão de vendas e produção',
    ],
  },
];

export const graduacao: Curso = {
  nome: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
  instituicao: 'Instituto Federal de Educação, Ciência e Tecnologia de São Paulo (IFSP)',
  periodo: '2020 – 2023',
  logo: 'imgs/IFSP-logo.jpeg',
  link: 'https://drive.google.com/file/d/1SnIHt8_7lc3fzKS5wPpLsLqh2DSzzBk9/view?usp=sharing',
};

export const cursos: Curso[] = [
  {
    nome: 'Full Stack Jr Developer (Java, Spring Boot e mais 2 competências)',
    instituicao: '+praTI',
    periodo: 'Abr 2025 – Dez 2025',
    logo: 'imgs/maisprati_logo.jpeg',
  },
  {
    nome: 'Java Completo: Programação Orientada a Objetos',
    instituicao: 'Udemy',
    logo: 'imgs/java-2.png',
    link: 'https://drive.google.com/file/d/1An2abArqEKJF4mA7rEHnDuByczxcuZtf/view?usp=sharing',
  },
  { nome: 'Apache Kafka for Beginners', instituicao: 'MindLuster', periodo: 'Ago 2026' },
  { nome: 'Introduction to Kubernetes', instituicao: 'Simplilearn', periodo: 'Ago 2025' },
  {
    nome: 'Versionamento de código',
    instituicao: 'PUCRS',
    logo: 'imgs/pucrs.webp',
    link: 'https://drive.google.com/file/d/1zHO74SXorQmfirEreXRRQQn6gW6dyonn/view?usp=sharing',
  },
];
