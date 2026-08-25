export interface Skill {
  name: string;
  level?: string;
  description?: string;
  iconName?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  iconName: string;
  skills: Skill[];
}

export interface Metric {
  value: string;
  label: string;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  problemSolution: string;
  tags: string[];
  demoUrl: string;
  codeUrl: string;
  featured: boolean;
  imageGradient: string;
  imageUrl?: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  subtitle: string;
  statusBadge: string;
  bio: string;
  experienceYears: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  avatarUrl?: string;
}

export const personalInfo: PersonalInfo = {
  name: "Alexandre Silva",
  title: "Engenheiro de Software & Especialista em IA",
  subtitle: "Desenvolvo aplicações web modernas de alta performance e sistemas de inteligência artificial autônomos que transformam ideias em soluções escaláveis.",
  statusBadge: "Disponível para novos projetos & consultoria",
  bio: "Com vasta experiência em desenvolvimento full-stack e integração de inteligência artificial generativa, ajudo empresas e startups a construírem produtos digitais rápidos, intuitivos e impulsionados por IA. Meu foco é unir arquiteturas robustas de software com experiências de usuário excepcionais.",
  experienceYears: "5+ anos",
  location: "São Paulo, SP - Brasil",
  email: "contato@alexandresilva.dev",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  avatarUrl: "/images/profile.jpg",
};

export const metrics: Metric[] = [
  {
    value: "5+",
    label: "Anos de Experiência",
    description: "Criando software de alto impacto no mercado"
  },
  {
    value: "35+",
    label: "Projetos Entregues",
    description: "Aplicações web, APIs e agentes inteligentes"
  },
  {
    value: "18+",
    label: "Soluções com IA",
    description: "Integrações com Gemini, LLMs e RAG"
  },
  {
    value: "99.9%",
    label: "Uptime & Qualidade",
    description: "Código limpo, testado e altamente escalável"
  }
];

export const skillCategories: SkillCategory[] = [
  {
    id: "ai",
    title: "Inteligência Artificial & Agentes",
    description: "Modelos generativos, orquestração de agentes e busca vetorial",
    iconName: "Bot",
    skills: [
      { name: "Google Gemini API & Vertex AI", level: "Avançado" },
      { name: "Engenharia de Prompt & Fine-Tuning", level: "Avançado" },
      { name: "Automação com Agentes (LangChain / LlamaIndex)", level: "Avançado" },
      { name: "Sistemas RAG & Bancos Vetoriais (Pinecone / Pgvector)", level: "Avançado" },
      { name: "Visão Computacional & Audio Processing", level: "Intermediário" }
    ]
  },
  {
    id: "frontend",
    title: "Frontend Development",
    description: "Interfaces reativas, acessíveis e focadas em UX",
    iconName: "Layout",
    skills: [
      { name: "React 18 / 19", level: "Especialista" },
      { name: "Next.js (App Router & Server Actions)", level: "Especialista" },
      { name: "TypeScript", level: "Especialista" },
      { name: "Tailwind CSS & Glassmorphism", level: "Especialista" },
      { name: "Gestão de Estado (Zustand, React Query)", level: "Avançado" }
    ]
  },
  {
    id: "backend",
    title: "Backend & Banco de Dados",
    description: "APIs rápidas, microsserviços e persistência de dados",
    iconName: "Database",
    skills: [
      { name: "Node.js & Express / NestJS", level: "Avançado" },
      { name: "Python (FastAPI & Django)", level: "Avançado" },
      { name: "PostgreSQL & Supabase", level: "Avançado" },
      { name: "APIs RESTful & GraphQL", level: "Avançado" },
      { name: "Redis & WebSockets em Tempo Real", level: "Intermediário" }
    ]
  },
  {
    id: "devops",
    title: "DevOps & Ferramentas",
    description: "Infraestrutura ágil, deploy contínuo e automações",
    iconName: "Server",
    skills: [
      { name: "Git & GitHub Actions (CI/CD)", level: "Avançado" },
      { name: "Docker & Containerização", level: "Avançado" },
      { name: "Vercel, Cloudflare & Netlify", level: "Especialista" },
      { name: "Google Cloud Platform (GCP)", level: "Intermediário" },
      { name: "Monitoramento & SEO Técnico", level: "Avançado" }
    ]
  }
];

export const projects: Project[] = [
  {
    id: "dr-marcos-aurelio-odontologia",
    title: "Dr. Marcos Aurélio - Odontologia Premium",
    category: "Frontend & UX",
    description: "Landing page premium de alta conversão para o Dr. Marcos Aurélio — Odontologia & Estética, focada em captação de pacientes, agendamento de avaliações digitais 3D e apresentação de tratamentos exclusivos.",
    problemSolution: "Elevação da presença digital da clínica médica aumentando o agendamento de consultas com avaliações digitais 3D, prova social (5.0 no Google) e experiência mobile responsiva de alta performance.",
    tags: ["HTML5 / CSS3", "JavaScript", "Design Responsivo", "SEO Local", "UI/UX Premium"],
    demoUrl: "https://github.com/Mateusgm030/03-Lading-page-dentista.git",
    codeUrl: "https://github.com/Mateusgm030/03-Lading-page-dentista.git",
    featured: true,
    imageGradient: "from-amber-600/30 via-yellow-600/20 to-amber-700/40",
    imageUrl: "/images/dentist-landing-page.svg"
  },
  {
    id: "datapulse",
    title: "DataPulse - Analytics em Tempo Real",
    category: "Frontend & Analytics",
    description: "Dashboard executivo interativo com atualização em tempo real de KPIs e visualização avançada de dados.",
    problemSolution: "Permite que gestores monitorem mais de 100k requisições por minuto com latência inferior a 50ms e relatórios exportáveis.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Recharts", "Node.js"],
    demoUrl: "https://example.com/demo2",
    codeUrl: "https://github.com/example/datapulse",
    featured: true,
    imageGradient: "from-cyan-600/30 via-teal-600/20 to-blue-600/40",
    imageUrl: "/images/datapulse.jpg"
  },
  {
    id: "minddoc-rag",
    title: "MindDoc RAG - Busca Semântica",
    category: "IA & Arquivos",
    description: "Sistema inteligente para extração de insights, resumos e perguntas em documentos em PDFs complexos.",
    problemSolution: "Processa documentos de mais de 500 páginas em segundos usando embeddings vetoriais e geração de respostas fundamentadas.",
    tags: ["Python", "FastAPI", "Vertex AI", "Pgvector", "Next.js"],
    demoUrl: "https://example.com/demo3",
    codeUrl: "https://github.com/example/minddoc-rag",
    featured: true,
    imageGradient: "from-purple-600/30 via-pink-600/20 to-rose-600/40",
    imageUrl: "/images/minddoc-rag.jpg"
  },
  {
    id: "cloudops-engine",
    title: "CloudOps Engine - Automação CI/CD",
    category: "DevOps & Cloud",
    description: "Orquestrador de rotinas de deploy, checagem de saúde de servidores e alertas automáticos via Slack/Discord.",
    problemSolution: "Eliminou falhas manuais em deploys de produção com validações sintáticas e rollbacks automáticos em caso de queda de servidor.",
    tags: ["Docker", "GitHub Actions", "Node.js", "Python", "Tailwind CSS"],
    demoUrl: "https://example.com/demo4",
    codeUrl: "https://github.com/example/cloudops-engine",
    featured: true,
    imageGradient: "from-emerald-600/30 via-green-600/20 to-cyan-600/40",
    imageUrl: "/images/cicd-diagram.jpg"
  }
];

export interface TimelineItem {
  id: string;
  year: string;
  role: string;
  company: string;
  description: string;
  achievements: string[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatarUrl?: string;
  rating: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const timelineData: TimelineItem[] = [
  {
    id: "lead-ai",
    year: "2024 - Presente",
    role: "Líder de Engenharia de IA & Software",
    company: "TechInnovation Labs",
    description: "Liderança do time de desenvolvimento de IA Generativa e arquitetura de sistemas autônomos escaláveis.",
    achievements: [
      "Implementação da infraestrutura RAG com Gemini e Supabase Vector.",
      "Redução de 40% nos custos de cloud com otimização de chamadas de LLMs."
    ]
  },
  {
    id: "senior-fullstack",
    year: "2022 - 2024",
    role: "Engenheiro Full-Stack Sênior",
    company: "Nexus Digital Corp",
    description: "Desenvolvimento de produtos SaaS de alta performance com Next.js, TypeScript e arquitetura Serverless.",
    achievements: [
      "Construção do dashboard de analytics com suporte a 100k req/min.",
      "Mentoria técnica de desenvolvedores plenos e juniores."
    ]
  },
  {
    id: "fullstack-dev",
    year: "2020 - 2022",
    role: "Desenvolvedor Web Full-Stack",
    company: "DataDrive Solutions",
    description: "Criação de APIs RESTful com Node.js, Python FastAPI e interfaces reativas em React.",
    achievements: [
      "Migração de monolito para microsserviços containerizados com Docker."
    ]
  }
];

export const testimonialsData: TestimonialItem[] = [
  {
    id: "t1",
    name: "Mariana Alencar",
    role: "Chief Technology Officer (CTO)",
    company: "Vanguard Tech",
    content: "O Alexandre entregou uma solução de IA generativa impressionante em um prazo recorde. Sua capacidade de transformar requisitos complexos de arquitetura em interfaces simples é extraordinária.",
    rating: 5
  },
  {
    id: "t2",
    name: "Roberto Fontes",
    role: "Head de Produto",
    company: "SaaSify Global",
    content: "Profissional referência em Next.js e TypeScript. A aplicação desenvolvida por ele superou todas as expectativas de performance e conversão da nossa plataforma.",
    rating: 5
  },
  {
    id: "t3",
    name: "Juliana Mendes",
    role: "Founder & CEO",
    company: "DataMind AI",
    content: "Com a consultoria do Alexandre, conseguimos reduzir a latência das nossas buscas semânticas em mais de 70%. Domínio absoluto em engenharia de prompt e RAG.",
    rating: 5
  }
];

export const faqData: FaqItem[] = [
  {
    id: "faq-1",
    question: "Como funciona o processo de desenvolvimento e entrega?",
    answer: "Trabalho de forma ágil com entregas iterativas semanais. Iniciamos com o alinhamento de requisitos e arquitetura, seguido da prototipagem visual, implementação, testes rigorosos e deploy contínuo em ambiente de produção."
  },
  {
    id: "faq-2",
    question: "Você aceita projetos de consultoria ou contratos de desenvolvimento?",
    answer: "Sim! Atuo tanto em formato de consultoria técnica pontual (arquitetura de IA, otimização de performance, segurança) quanto no desenvolvimento completo de aplicações web end-to-end."
  },
  {
    id: "faq-3",
    question: "Quais são os diferenciais das soluções com Inteligência Artificial?",
    answer: "Construo ecossistemas de IA focados em privacidade de dados, respostas precisas e baixíssima latência, utilizando técnicas avançadas de RAG (Retrieval-Augmented Generation), busca vetorial e modelos como o Google Gemini."
  },
  {
    id: "faq-4",
    question: "Qual o prazo médio de início para um novo projeto?",
    answer: "Normalmente consigo iniciar novos projetos ou consultorias em até 3 a 5 dias úteis após o alinhamento inicial da proposta técnica e escopo."
  }
];
