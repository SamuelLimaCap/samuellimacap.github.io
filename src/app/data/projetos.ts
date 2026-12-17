// Projetos do portfólio. Cada projeto vira um card na home e uma página em /projetos/<slug>.
// Para adicionar prints: coloque <nome>.webp (até 1600px) e <nome>-thumb.webp (640x400) em public/prints/<slug>/
// e liste o <nome> em `prints`.

export interface Print {
  arquivo: string; // nome sem extensão, dentro de public/prints/<slug>/
  legenda: string;
}

export interface LinkProjeto {
  rotulo: string;
  url: string;
}

export interface Projeto {
  slug: string;
  nome: string;
  resumo: string;
  tipo: string;
  ano: string;
  descricao: string[];
  destaques: string[];
  stack: string[];
  links: LinkProjeto[];
  prints: Print[];
  capa?: string; // arquivo de print usado no card; padrão: o primeiro print
  semPrintsMotivo?: string;
}

export const projetos: Projeto[] = [
  {
    slug: 'nihongo-lab',
    nome: 'Nihongo Lab',
    resumo:
      'Plataforma para estudar japonês todo dia: repetição espaçada, kana, gramática JLPT e frases tiradas das legendas dos doramas.',
    tipo: 'Full stack · Java + Angular',
    ano: '2026',
    descricao: [
      'Aplicação web para aprender japonês com repetição espaçada (estilo Anki, algoritmo SM-2), treino de kana, lições de gramática N5/N4 e mineração de frases a partir das legendas (.srt) das séries que eu assisto.',
      'O vídeo do episódio abre localmente no navegador e nunca sai do dispositivo. As falas ficam sincronizadas, e um clique numa palavra transforma a frase em cartão. Funciona offline no celular como PWA, com fila de revisões que sincroniza quando a conexão volta.',
      'Monólito modular (Spring Modulith) com camadas hexagonais e DDD tático em cada módulo. Os módulos conversam por APIs públicas ou por eventos de domínio gravados num outbox JDBC, e o módulo de progresso mantém read models CQRS atualizados por listeners idempotentes. Desenvolvida com agentes de IA (Claude Code) usando spec-driven development.',
    ],
    destaques: [
      'Login OAuth2 (Google/GitHub) no padrão BFF: o browser recebe só um cookie HttpOnly e o token de CSRF',
      'Tokenização assíncrona das legendas com Kuromoji, disparada por evento de domínio',
      'Treinos de conjugação, partículas, montagem de frase, leitura e escuta, além de simulado JLPT cronometrado',
      'Fronteiras entre módulos verificadas no build por ApplicationModules.verify() e ArchUnit',
      'Docker Compose (linux/arm64) com Nginx, TLS, Prometheus, Grafana e Loki, hospedado na Oracle Cloud',
    ],
    stack: [
      'Java 21', 'Spring Boot 3.5', 'Spring Modulith', 'Spring Security OAuth2', 'PostgreSQL 16', 'Redis 7',
      'Flyway', 'Kuromoji', 'Angular 22', 'PWA', 'Docker', 'Nginx', 'Prometheus', 'Grafana', 'Loki',
      'Testcontainers', 'ArchUnit', 'Playwright',
    ],
    links: [{ rotulo: 'Código no GitHub', url: 'https://github.com/SamuelLimaCap/nihongolab' }],
    prints: [
      { arquivo: '18-inicio-com-dados', legenda: 'Início: revisões do dia, sequência e atalhos' },
      { arquivo: '04-revisao-frente', legenda: 'Revisão SRS: frente do cartão' },
      { arquivo: '05-revisao-verso', legenda: 'Revisão SRS: verso do cartão, com nota de 1 a 4' },
      { arquivo: '06-kana-tabela', legenda: 'Tabela de hiragana e katakana' },
      { arquivo: '07-kana-quiz', legenda: 'Quiz de kana' },
      { arquivo: '10-deck-cartoes', legenda: 'Cartões de um deck' },
      { arquivo: '12-legendas-lista', legenda: 'Legendas enviadas e status da tokenização' },
      { arquivo: '14-player-palavra', legenda: 'Player: falas sincronizadas e clique na palavra para criar cartão' },
      { arquivo: '16-gramatica-licao', legenda: 'Lição de gramática com exemplos das minhas legendas' },
      { arquivo: 'treino-01-treino-hub', legenda: 'Central de treinos' },
      { arquivo: 'treino-04-conjugacao-feedback', legenda: 'Treino de conjugação com a regra explicada' },
      { arquivo: 'treino-06-montar-frase', legenda: 'Treino de montar frase' },
      { arquivo: 'treino-10-simulado-questao', legenda: 'Simulado JLPT: questão' },
      { arquivo: 'treino-11-simulado-resultado', legenda: 'Simulado JLPT: resultado por seção' },
      { arquivo: '17-progresso', legenda: 'Progresso, revisões por dia e backup' },
      { arquivo: '19-offline', legenda: 'Modo offline (PWA)' },
      { arquivo: '20-mobile-inicio', legenda: 'Celular: início' },
      { arquivo: '22-mobile-player', legenda: 'Celular: player de legendas' },
    ],
  },
  {
    slug: 'pedagio',
    nome: 'Pedágio com tag',
    resumo:
      'Sistema de cobrança de pedágio por tag em microsserviços Quarkus, com Kafka, gRPC, Keycloak e um assistente RAG.',
    tipo: 'Back-end · microsserviços',
    ano: '2026',
    descricao: [
      'Estudo de um sistema de pedágio com tag, dividido em microsserviços: cadastro de cliente, veículo e tag com conta pré-paga; registro das passagens na praça; cobrança; e um assistente que tira dúvidas sobre as cobranças.',
      'A passagem chega por REST (simulando a antena), é gravada com idempotência e publicada no Kafka por outbox, com acks=all. O serviço de cobrança consome o evento, calcula a tarifa, debita no serviço de tags e publica o resultado, também por outbox. A consulta síncrona da cobrança de uma passagem usa gRPC.',
      'O assistente é um RAG com pgvector que responde em português, cita as fontes e pode consultar uma cobrança (somente leitura). O LLM é selecionável: Ollama local, Anthropic ou mock.',
    ],
    destaques: [
      'Débito e estorno idempotentes, com outbox para não perder evento',
      'Build nativo do Quarkus: subida de 3,06 s (JVM) para 0,1 s e memória de ~220 MiB para ~17 MiB',
      'Autenticação com Keycloak (JWT, client credentials entre serviços e PKCE no painel)',
      'Métricas em Prometheus e painéis no Grafana; Swagger em cada serviço',
      'Painel do operador em Angular 22 (standalone, signals, zoneless) servido por Nginx',
    ],
    stack: [
      'Java 21', 'Quarkus 3', 'Kafka', 'gRPC', 'PostgreSQL', 'pgvector', 'Keycloak', 'Ollama', 'RAG',
      'Quarkus native', 'Angular 22', 'Nginx', 'Docker Compose', 'Prometheus', 'Grafana',
    ],
    links: [],
    prints: [
      { arquivo: 'front-simulador', legenda: 'Simulador de praça: envia a passagem e acompanha a cobrança' },
      { arquivo: 'front-cobrancas', legenda: 'Cobranças com filtro, detalhe e estorno' },
      { arquivo: 'front-assistente', legenda: 'Assistente RAG com fontes citadas' },
      { arquivo: 'front-clientes', legenda: 'Clientes e tags' },
      { arquivo: 'front-veiculos', legenda: 'Veículos e tags de um cliente' },
      { arquivo: 'front-conta', legenda: 'Conta pré-paga: saldo, recarga e extrato' },
      { arquivo: 'front-links', legenda: 'Links para Grafana e Swagger' },
      { arquivo: 'grafana', legenda: 'Painel no Grafana' },
      { arquivo: 'prometheus', legenda: 'Alvos no Prometheus' },
      { arquivo: 'swagger-tag', legenda: 'Swagger do tag-service' },
    ],
  },
  {
    slug: 'crm-leads',
    nome: 'CRM de leads FGTS',
    resumo:
      'CRM em microsserviços Spring Boot para propostas de antecipação do FGTS, com Kafka, Kubernetes e observabilidade.',
    tipo: 'Back-end · microsserviços',
    ano: '2026',
    descricao: [
      'CRM para propostas de antecipação do FGTS, separado em microsserviços: gestão de propostas, histórico de status, cálculo de comissão e envio de notificações.',
      'Cada serviço tem suas próprias migrações Flyway. A mudança de status de uma proposta é gravada num outbox e publicada no Kafka (proposta.status.alterado), e o serviço de histórico consome o evento de forma assíncrona.',
    ],
    destaques: [
      'Serviços separados: propostas, histórico de status, comissão e notificação',
      'Outbox relay no serviço de propostas e consumo assíncrono pelo Kafka',
      'Manifestos Kubernetes com Ingress, ServiceMonitors e dashboard Grafana',
      'Logs no Loki e métricas no Prometheus via Actuator',
    ],
    stack: [
      'Java 21', 'Spring Boot 4', 'Spring Kafka', 'Spring Data JPA', 'PostgreSQL', 'Flyway', 'Docker',
      'Kubernetes', 'Prometheus', 'Grafana', 'Loki',
    ],
    links: [],
    prints: [],
    semPrintsMotivo: 'Projeto só de back-end, por isso não tem telas para mostrar.',
  },
  {
    slug: 'agente-rag',
    nome: 'Agente RAG de chamados',
    resumo: 'Busca casos e soluções anteriores parecidos com um chamado novo, com embeddings e busca vetorial.',
    tipo: 'IA · RAG',
    ano: '2026',
    descricao: [
      'Agente que usa embeddings e busca vetorial para recuperar casos e soluções anteriores semelhantes a um chamado novo. Em uso no meu fluxo diário de trabalho.',
    ],
    destaques: [
      'Embeddings dos chamados resolvidos e busca por similaridade',
      'Sugere casos parecidos e a solução aplicada em cada um',
    ],
    stack: ['RAG', 'Embeddings', 'Busca vetorial', 'LLM'],
    links: [],
    prints: [],
    semPrintsMotivo: 'Roda sobre dados internos da empresa, por isso não há prints públicas.',
  },
  {
    slug: 'vue-helper',
    nome: 'Vue Helper',
    resumo: 'Plugin para WebStorm com autocomplete e navegação (Ctrl+click) para Vue 2, incluindo mixins.',
    tipo: 'Ferramenta · plugin IntelliJ',
    ano: '2026',
    descricao: [
      'Plugin interno para WebStorm que dá autocomplete e navegação (Ctrl+click) para projetos Vue 2, incluindo componentes declarados em mixins, que a IDE não resolve sozinha.',
    ],
    destaques: [
      'Autocomplete de componentes e props declarados em mixins',
      'Navegação Ctrl+click até a declaração',
    ],
    stack: ['Java', 'IntelliJ Platform SDK', 'Gradle', 'JDK 21', 'Vue 2'],
    links: [{ rotulo: 'Código no GitHub', url: 'https://github.com/SamuelLimaCap/Supporte-ao-vue' }],
    prints: [],
    semPrintsMotivo: 'Ainda sem prints. O código está no GitHub.',
  },
  {
    slug: 'quizzes-musicais',
    nome: 'Quizzes de teoria musical',
    resumo: 'Três quizzes para treinar leitura de notas, figuras musicais e tonalidades.',
    tipo: 'Front-end',
    ano: '',
    descricao: [
      'Três aplicações pequenas para estudar teoria musical: identificar notas na pauta (clave de sol e de fá), saber o valor de cada figura musical e reconhecer tonalidades.',
      'Cada quiz conta acertos, erros e tentativas, e mostra a resposta certa quando o usuário erra.',
    ],
    destaques: [
      'Quiz de notas por dificuldade: linhas, espaços, notas suplementares ou todas',
      'Material de apoio com as figuras musicais e seus valores',
      'Feedback imediato de acerto e erro',
    ],
    stack: ['Front-end', 'Netlify'],
    links: [
      { rotulo: 'Quiz de notas', url: 'https://quiz-notas-musicais.netlify.app/#/' },
      { rotulo: 'Quiz de figuras', url: 'https://figuras-musicais.netlify.app/#/' },
      { rotulo: 'Quiz de tonalidades', url: 'https://questionario-msa.netlify.app/' },
    ],
    prints: [
      { arquivo: 'notas-quiz', legenda: 'Quiz de notas: que nota é essa?' },
      { arquivo: 'notas-dificuldade', legenda: 'Quiz de notas: escolha da dificuldade' },
      { arquivo: 'figuras-quiz', legenda: 'Quiz de figuras: qual o número da figura?' },
      { arquivo: 'figuras-feedback', legenda: 'Quiz de figuras: feedback de erro e acerto' },
      { arquivo: 'figuras-material', legenda: 'Material de apoio das figuras musicais' },
      { arquivo: 'tonalidades-inicio', legenda: 'Quiz de tonalidades: início' },
      { arquivo: 'tonalidades-quiz', legenda: 'Quiz de tonalidades: pergunta' },
    ],
  },
  {
    slug: 'biblioteca-de-bolso',
    nome: 'Biblioteca de bolso (TCC)',
    resumo: 'Aplicativo de gestão de livros para dispositivos móveis. Trabalho de conclusão de curso no IFSP.',
    tipo: 'Mobile · TCC',
    ano: '2022',
    descricao: [
      'Trabalho de conclusão do curso de Análise e Desenvolvimento de Sistemas no IFSP (câmpus Guarulhos), feito em trio: um aplicativo de gestão de livros para dispositivos móveis.',
    ],
    destaques: ['Trabalho publicado no acervo da biblioteca do IFSP'],
    stack: ['Mobile'],
    links: [{ rotulo: 'Ver no acervo do IFSP', url: 'https://ifsp.pergamum.com.br/acervo/88670' }],
    prints: [],
    semPrintsMotivo: 'Ainda sem prints. O trabalho está no acervo do IFSP.',
  },
];
