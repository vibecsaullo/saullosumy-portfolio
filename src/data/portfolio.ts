export interface ServiceCategory {
  id: string;
  number: string;
  title: string;
  description: string;
  items: { index: string; label: string }[];
}

export interface ProjectItem {
  slug: string;
  year: string;
  title: string;
  description: string;
  tags: string[];
  coverImage: string;
  gallery: string[];
  featured?: boolean;
}

export interface OldProjectItem {
  index: string;
  title: string;
  year: string;
  category: string;
  url: string;
}

export interface TestimonialItem {
  index: string;
  quoteLead: string;
  quoteHighlight: string;
  author: string;
  role: string;
  avatar: string;
}

export interface AwardItem {
  index: string;
  project: string;
  recognition: string;
  platform: string;
  url: string;
}

export interface FactItem {
  number: string;
  title: string;
  description: string;
}

export const SITE = {
  brand: "© Saullo Design & Estratégia",
  marqueeName: "Saullo Sumiyoshi - Web Design -",
  footerMarquee: "Fale Comigo —",
  roles: ["Web Designer", "Diretor de Arte"],
  office: "Av. Paulista, São Paulo — SP, Brasil",
  email: "contato@saullo.com",
  phone: "+55 11 99999-9999",
  phoneHref: "tel:+5511999999999",
  heroImage: "/images/site/hero-saullo.webp",
  aboutImage: "/images/site/hero-saullo.webp",
  footerImage: "/images/site/footer-saullo.webp",
  socials: [
    { label: "LinkedIn", url: "https://linkedin.com", icon: "linkedin" as const },
    { label: "Twitter", url: "https://twitter.com", icon: "twitter" as const },
    { label: "Instagram", url: "https://instagram.com", icon: "instagram" as const },
  ],
};

export const INTRO = {
  label: "Introdução",
  lead: "Sou um designer versátil que atua lado a lado com fundadores para transformar ideias em produtos reais. Meu foco está em interfaces claras, decisões assertivas e execução ágil.",
  body: "Tiro a sua visão do papel com rapidez e eficiência — seja em branding, aplicativos ou websites — entregando soluções fluidas, consistentes e eficazes do início ao fim.",
  cta: "Ver meus Projetos",
};

export const SERVICES: ServiceCategory[] = [
  {
    id: "branding",
    number: "01",
    title: "Branding & Marketing",
    description:
      "Branding que constrói confiança e gera fidelidade por meio de visuais claros e mensagens marcantes, transformando sua marca em uma experiência online inesquecível.",
    items: [
      { index: "01", label: "Estratégia e Mensagem de Marca" },
      { index: "02", label: "Design de Logotipo" },
      { index: "03", label: "Identidade Visual" },
      { index: "04", label: "Manual e Frameworks de Marca" },
      { index: "05", label: "Materiais de Marketing" },
      { index: "06", label: "Motion Design" },
    ],
  },
  {
    id: "website-design",
    number: "02",
    title: "Design de Websites",
    description:
      "Não se trata apenas de estética, mas de desenvolver sistemas de design lógicos e escaláveis, moldados com precisão para web e aplicativos.",
    items: [
      { index: "01", label: "Landing Pages" },
      { index: "02", label: "Sites Institucionais" },
      { index: "03", label: "Blogs" },
      { index: "04", label: "E-commerce" },
      { index: "05", label: "Websites Complexos" },
    ],
  },
  {
    id: "web-development",
    number: "03",
    title: "Desenvolvimento Web",
    description:
      "Desenvolvimento focado em performance, escalabilidade e experiência fluida do conceito ao lançamento.",
    items: [
      { index: "01", label: "Projetos em Framer, Webflow ou WordPress" },
      { index: "02", label: "Integração de CMS" },
      { index: "03", label: "Otimização de SEO" },
      { index: "04", label: "Migrações de Sites" },
    ],
  },
  {
    id: "application-design",
    number: "04",
    title: "Design de Aplicativos",
    description:
      "Design de aplicativos centrado no usuário que maximiza a usabilidade e impulsiona a retenção.",
    items: [
      { index: "01", label: "Aplicativos Mobile" },
      { index: "02", label: "Aplicativos Desktop" },
      { index: "03", label: "Sistemas Complexos" },
      { index: "04", label: "Otimização de Design Systems" },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "formula-vintage",
    year: "(2024)",
    title: "Formula Vintage",
    description:
      "Para a Formula Vintage, criamos um design que homenageia a rica herança dos carros clássicos com um toque moderno. Combinando elegância atemporal e elementos contemporâneos, entregamos uma experiência envolvente para entusiastas e novos admiradores.",
    tags: ["Landing Page", "App Mobile", "Redesign"],
    coverImage: "/images/projects/formula-vintage/cover.webp",
    gallery: [
      "/images/projects/formula-vintage/gallery-1.webp",
      "/images/projects/formula-vintage/gallery-2.webp",
      "/images/projects/formula-vintage/gallery-3.webp",
      "/images/projects/formula-vintage/gallery-4.webp",
      "/images/projects/formula-vintage/gallery-5.webp",
    ],
    featured: true,
  },
  {
    slug: "sprey-zest",
    year: "(2024)",
    title: "Sprey Zest",
    description:
      "Para a Sprey Zest, adotamos uma abordagem ousada e divertida em embalagem e branding. Fugindo da estética genérica de limpeza e frescor, inserimos energia e personalidade em cada detalhe para destacar o produto nas prateleiras e encantar o consumidor.",
    tags: ["Design de Website", "Branding"],
    coverImage: "/images/projects/sprey-zest/cover.webp",
    gallery: [
      "/images/projects/sprey-zest/gallery-1.webp",
      "/images/projects/sprey-zest/gallery-2.webp",
      "/images/projects/sprey-zest/gallery-3.webp",
    ],
    featured: true,
  },
  {
    slug: "super-pro",
    year: "(2020)",
    title: "Super Pro",
    description:
      "Para a Super-Pro, redefinimos o significado de ser profissional ao focar na mentalidade e na determinação por trás do sucesso, não apenas nas conquistas. O design destacou a garra e a paixão dos atletas, criando uma experiência marcante e inspiradora.",
    tags: ["App Desktop", "App Mobile"],
    coverImage: "/images/projects/super-pro/cover.webp",
    gallery: [
      "/images/projects/super-pro/gallery-1.webp",
      "/images/projects/super-pro/gallery-2.webp",
      "/images/projects/super-pro/gallery-3.webp",
      "/images/projects/super-pro/gallery-4.webp",
    ],
    featured: true,
  },
  {
    slug: "architech-buildings",
    year: "(2024)",
    title: "Architech Buildings",
    description:
      "Redefinimos o conceito de moradia moderna ao criar um design que desafia limites convencionais. Com foco em conforto, funcionalidade e elementos inesperados, transformamos o cotidiano em algo extraordinário e memorável.",
    tags: ["App Mobile", "Branding", "Design de Website"],
    coverImage: "/images/projects/architech-buildings/cover.webp",
    gallery: [
      "/images/projects/architech-buildings/cover.webp",
      "/images/projects/architech-buildings/gallery-2.webp",
      "/images/projects/architech-buildings/gallery-3.webp",
      "/images/projects/architech-buildings/gallery-4.webp",
      "/images/projects/architech-buildings/gallery-5.webp",
    ],
    featured: true,
  },
  {
    slug: "posnen-gallery",
    year: "(2022)",
    title: "Posnen Gallery",
    description:
      "Para a campanha da Posnen Gallery, subvertemos o formato tradicional de anúncios esportivos ao focar na personalidade irreverente e marcante, misturando humor com momentos icônicos para criar uma abordagem autêntica e impossível de ignorar.",
    tags: ["App Desktop", "Branding"],
    coverImage: "/images/projects/posnen-gallery/cover.webp",
    gallery: [
      "/images/projects/posnen-gallery/gallery-1.webp",
      "/images/projects/posnen-gallery/gallery-2.webp",
      "/images/projects/posnen-gallery/gallery-3.webp",
      "/images/projects/posnen-gallery/gallery-4.webp",
    ],
  },
  {
    slug: "fringe-sports",
    year: "(2023)",
    title: "Fringe Sports",
    description:
      "Para a Fringe Sports, rompemos com o padrão competitivo da publicidade esportiva tradicional. Destacamos o lado singular e imprevisível de modalidades menos conhecidas, colocando essas histórias no centro das atenções com personalidade.",
    tags: ["App Desktop", "Entretenimento", "Branding"],
    coverImage: "/images/projects/fringe-sports/cover.webp",
    gallery: [
      "/images/projects/fringe-sports/gallery-1.webp",
      "/images/projects/fringe-sports/gallery-2.webp",
      "/images/projects/fringe-sports/gallery-3.webp",
      "/images/projects/fringe-sports/gallery-4.webp",
      "/images/projects/fringe-sports/gallery-5.webp",
    ],
  },
  {
    slug: "lot-and-coin",
    year: "(2022)",
    title: "Lot and Coin",
    description:
      "Para a Lot and Coin, desenvolvemos uma identidade de marca que une confiança e entusiasmo. Focando na adrenalina dos leilões e no valor de cada peça, criamos uma experiência que equilibra tradição e modernidade para colecionadores e compradores.",
    tags: ["App Mobile", "Branding"],
    coverImage: "/images/projects/lot-and-coin/cover.webp",
    gallery: [
      "/images/projects/lot-and-coin/cover.webp",
      "/images/projects/lot-and-coin/gallery-2.webp",
      "/images/projects/lot-and-coin/gallery-3.webp",
      "/images/projects/lot-and-coin/gallery-4.webp",
    ],
  },
  {
    slug: "motor-skin",
    year: "(2021)",
    title: "Motor Skin",
    description:
      "Para a Motor Skin, abraçamos a energia bruta do automobilismo enquanto evidenciamos a precisão e o acabamento artesanal dos equipamentos. O design combinou estética robusta e funcionalidade refinada, traduzindo a adrenalina das pistas.",
    tags: ["Landing Page", "Branding", "App Mobile"],
    coverImage: "/images/projects/motor-skin/cover.webp",
    gallery: [
      "/images/projects/motor-skin/cover.webp",
      "/images/projects/motor-skin/gallery-2.webp",
      "/images/projects/motor-skin/gallery-3.webp",
      "/images/projects/motor-skin/gallery-4.webp",
      "/images/projects/motor-skin/gallery-5.webp",
    ],
  },
];

export const OLD_PROJECTS: OldProjectItem[] = [
  { index: "01", title: "Vodoo Child", year: "(2021)", category: "Branding", url: "https://behance.net" },
  { index: "02", title: "Smooth", year: "(2020)", category: "Branding", url: "https://behance.net" },
  { index: "03", title: "Cole Tech", year: "(2019)", category: "Branding", url: "https://behance.net" },
  { index: "04", title: "Vans", year: "(2019)", category: "Landing Page", url: "https://behance.net" },
  { index: "05", title: "Sony", year: "(2019)", category: "Landing Page", url: "https://behance.net" },
  { index: "06", title: "Son and Father", year: "(2018)", category: "App Mobile", url: "https://behance.net" },
  { index: "07", title: "Von", year: "(2017)", category: "Web App", url: "https://behance.net" },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    index: "01",
    quoteLead: "“Seu olhar apurado para os detalhes e sua abordagem inovadora ",
    quoteHighlight:
      "impressionaram nossa equipe, transformando desafios em soluções criativas que o diferenciam.”",
    author: "Maya Lopez",
    role: "CEO, Fundwizz",
    avatar: "/images/testimonials/maya-lopez.webp",
  },
  {
    index: "02",
    quoteLead: "“Saullo elevou a clareza do nosso produto e entregou um sistema visual ",
    quoteHighlight:
      "consistente em tempo recorde, conectando marca e interface sem atritos.”",
    author: "Lucas Mendes",
    role: "Diretor de Produto, Nexa",
    avatar: "/images/testimonials/lucas-mendes.webp",
  },
  {
    index: "03",
    quoteLead: "“Trabalhar com o Saullo foi decisivo para o nosso reposicionamento. ",
    quoteHighlight:
      "Cada interação e detalhe tipográfico trouxe impacto real para nossos clientes.”",
    author: "Carla Ferreira",
    role: "Fundadora, Studio Kora",
    avatar: "/images/testimonials/carla-ferreira.webp",
  },
];

export const ABOUT_CONTENT = {
  headline:
    "Sou designer e diretor de arte com experiência em transformar ideias em marcas e produtos marcantes. Trabalho próximo a fundadores, equipes de marketing e desenvolvedores para criar sistemas visuais que escalam — da estratégia de marca até interfaces prontas para o lançamento.",
  paragraphs: [
    "Comecei minha trajetória atuando como freelancer para startups em estágio inicial enquanto concluía minha formação em design. Desde os primeiros projetos, mergulhei em lançamentos digitais, ajudando a construir a identidade e a experiência de produtos inovadores e colaborando com times multidisciplinares.",
    "Grande parte do meu trabalho está na interseção entre branding e produto. Seja desenhando apresentações que captam investimentos ou interfaces que vão para produção, atuo em parceria direta com fundadores e engenheiros para tirar ideias ousadas do papel — com velocidade e intenção.",
  ],
  cta: "Vamos Conversar",
  pullQuote:
    "Design distinto para marcas com personalidade — feito para se destacar em um mundo de mesmice.",
};

export const AWARDS: AwardItem[] = [
  { index: "01", project: "Vibrent", recognition: "SOTD", platform: "Awwwards", url: "https://awwwards.com" },
  { index: "02", project: "CoSpace", recognition: "Menção Honrosa", platform: "Awwwards", url: "https://awwwards.com" },
  { index: "03", project: "Farouk & Brown", recognition: "Seleção Semanal", platform: "Dribbble", url: "https://dribbble.com" },
  { index: "04", project: "Bio Sun", recognition: "Seleção Semanal", platform: "Dribbble", url: "https://dribbble.com" },
  { index: "05", project: "Info Gear", recognition: "SOTD", platform: "Awwwards", url: "https://awwwards.com" },
  { index: "06", project: "No Code Mate", recognition: "Prêmio Inovação", platform: "CSSDA", url: "https://cssdesignawards.com" },
  { index: "07", project: "Gandy", recognition: "Black Pencil", platform: "Awwwards", url: "https://dandad.org" },
  { index: "08", project: "Tower", recognition: "Webby Award", platform: "Webby Awards", url: "https://webbyawards.com" },
];

export const FACTS: FactItem[] = [
  {
    number: "90",
    title: "Projetos Concluídos",
    description:
      "Atuação em diversos setores e indústrias. Um portfólio de entregas consistentes e de alto impacto, de startups em estágio inicial a marcas consolidadas — cada desafio trouxe mais profundidade e versatilidade ao meu repertório.",
  },
  {
    number: "25",
    title: "Anos de Experiência",
    description:
      "Anos de dedicação contínua na criação de soluções digitais que combinam direção de arte refinada, pensamento estratégico e resultados mensuráveis para negócios exigentes.",
  },
  {
    number: "18",
    title: "Prêmios & Honrarias",
    description:
      "Reconhecimento por excelência criativa em premiações internacionais e publicações de referência em design, tecnologia e cultura visual.",
  },
];
