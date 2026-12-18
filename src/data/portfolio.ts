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
  quote: string;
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
  marqueeName: "Saullo —",
  footerMarquee: "Fale Comigo —",
  roles: ["Web Designer", "Diretor de Arte"],
  office: "Av. Paulista, São Paulo — SP, Brasil",
  email: "contato@saullo.com",
  phone: "+55 11 99999-9999",
  phoneHref: "tel:+5511999999999",
  heroImage:
    "https://framerusercontent.com/images/6OgKiFgKAZ4mheqIKNMLEb69nM.png?width=3670&height=1979",
  aboutImage:
    "https://framerusercontent.com/images/eqdgLN4Xmuz8xCo2QQ4tl2zSs.png?width=687&height=618",
  footerImage:
    "https://framerusercontent.com/images/wMoYduUKAz8Xh6RTKnOvPGEbro.png",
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
    coverImage: "https://framerusercontent.com/images/EHSkKBS5f12yNXJu5VZ8VAMv4.png",
    gallery: [
      "https://framerusercontent.com/images/La32y794CcZboMk8PScVdQ2O5Rk.png",
      "https://framerusercontent.com/images/dpH59tOrpjh2BbTx4bRKGTL4K3k.jpeg",
      "https://framerusercontent.com/images/FnQEH6GWRIWArah0ZLeqmHEFg.jpeg",
      "https://framerusercontent.com/images/iBbyMINjy5PJdzFxli5XyQJsh8.jpeg",
      "https://framerusercontent.com/images/ZpMJgVUV6z3STjkTpTEcO6gb7o.jpeg",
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
    coverImage: "https://framerusercontent.com/images/BUMWJfM7FAxHoEYXhMjW881wM.png",
    gallery: [
      "https://framerusercontent.com/images/OS1vfDT4H5nB1zNJVbXEOlUPi7Q.png",
      "https://framerusercontent.com/images/PbYUosRgJqZLyjgxHzFEkfpoWG4.png",
      "https://framerusercontent.com/images/og6oJurln4A0kIuKHsNduPbJ52w.png",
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
    coverImage: "https://framerusercontent.com/images/VQY4WQ8E6fx261RhsoqM17bkt9E.png",
    gallery: [
      "https://framerusercontent.com/images/QkbMtMzh5ogYUcujuw1cyGf9358.jpeg",
      "https://framerusercontent.com/images/TgCOD1g4P6yw0xSQEZhIozwxFM.png",
      "https://framerusercontent.com/images/slcspMR1NaIfoLkOL2v9QNOYx1A.jpeg",
      "https://framerusercontent.com/images/x5zSUyqafLvFikejlgiNcBkzPY.jpeg",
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
    coverImage: "https://framerusercontent.com/images/Z1w2O7B5xsN3Y7XkKgBi9kFOgps.jpg",
    gallery: [
      "https://framerusercontent.com/images/Z1w2O7B5xsN3Y7XkKgBi9kFOgps.jpg",
      "https://framerusercontent.com/images/ljM8eWcOhVhTvZlGc4tCDt64.jpg",
      "https://framerusercontent.com/images/qABwqIx0xbg95cqrqAiOHmoqwE.jpg",
      "https://framerusercontent.com/images/BFvN8RfAXGmenGL1h9PCWyfFH8.jpg",
      "https://framerusercontent.com/images/7WfroAh6YAklX3g1ndBbqQiPU.jpg",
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
    coverImage: "https://framerusercontent.com/images/LkWwLYjfyz11kSnPpnkilkePu4.jpeg",
    gallery: [
      "https://framerusercontent.com/images/MGFJwNkOZt6fFme13ZqrLSiOC4.jpeg",
      "https://framerusercontent.com/images/AyJZJN96bp8cjRQn94AIn7TKz8c.jpeg",
      "https://framerusercontent.com/images/zgIEf2377LJEXQtTxAi8NrNAD3I.jpeg",
      "https://framerusercontent.com/images/ABYyAHHzLX7jyzpGgnp6mzoutYU.jpeg",
    ],
  },
  {
    slug: "fringe-sports",
    year: "(2023)",
    title: "Fringe Sports",
    description:
      "Para a Fringe Sports, rompemos com o padrão competitivo da publicidade esportiva tradicional. Destacamos o lado singular e imprevisível de modalidades menos conhecidas, colocando essas histórias no centro das atenções com personalidade.",
    tags: ["App Desktop", "Entretenimento", "Branding"],
    coverImage: "https://framerusercontent.com/images/6Vn4QOj5mZBiplXelesm1fEO4U.jpeg",
    gallery: [
      "https://framerusercontent.com/images/lXuUBBR4ashwqHsqbivrB7IFA.jpeg",
      "https://framerusercontent.com/images/uKhWUkULWXHPUnHDqG3AiL8bm48.jpeg",
      "https://framerusercontent.com/images/1DeUMJp8FoRYfnMc8dGh6Y4sU.jpeg",
      "https://framerusercontent.com/images/Khz5o0Pc0fzvjxuAs97hWflfE5c.jpeg",
      "https://framerusercontent.com/images/f4slYubBF8Ds6C2XL8OcwApEM.jpeg",
    ],
  },
  {
    slug: "lot-and-coin",
    year: "(2022)",
    title: "Lot and Coin",
    description:
      "Para a Lot and Coin, desenvolvemos uma identidade de marca que une confiança e entusiasmo. Focando na adrenalina dos leilões e no valor de cada peça, criamos uma experiência que equilibra tradição e modernidade para colecionadores e compradores.",
    tags: ["App Mobile", "Branding"],
    coverImage: "https://framerusercontent.com/images/PaXzM5U2pqB5P6SmZCulCfb832k.png",
    gallery: [
      "https://framerusercontent.com/images/PaXzM5U2pqB5P6SmZCulCfb832k.png",
      "https://framerusercontent.com/images/k3UyXD0Em6P3nMKyhl8SR4bWg.png",
      "https://framerusercontent.com/images/KX0VXvtQAAUjeouuE2ZJZWQvVo.png",
      "https://framerusercontent.com/images/sSUTYDWeBRkQsCJFh5Cekpbk7w.png",
    ],
  },
  {
    slug: "motor-skin",
    year: "(2021)",
    title: "Motor Skin",
    description:
      "Para a Motor Skin, abraçamos a energia bruta do automobilismo enquanto evidenciamos a precisão e o acabamento artesanal dos equipamentos. O design combinou estética robusta e funcionalidade refinada, traduzindo a adrenalina das pistas.",
    tags: ["Landing Page", "Branding", "App Mobile"],
    coverImage: "https://framerusercontent.com/images/ytCsUJy7gHzpfZekSM0HGbWB9M.jpeg",
    gallery: [
      "https://framerusercontent.com/images/ytCsUJy7gHzpfZekSM0HGbWB9M.jpeg",
      "https://framerusercontent.com/images/ThUqZEbQpjFlkLhOtab6cmURaLc.jpeg",
      "https://framerusercontent.com/images/QonTuaUdP3O3Wi9PIHajbzZoY.jpeg",
      "https://framerusercontent.com/images/s9EUqIyEtfeA8tr4zqKaME7iNII.jpeg",
      "https://framerusercontent.com/images/aFpEYbmpxOQNG5nty23wug6I.jpeg",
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
    quote:
      "“Seu olhar apurado para os detalhes e sua abordagem inovadora impressionaram nossa equipe, transformando desafios em soluções criativas que o diferenciam.”",
    author: "Maya Lopez",
    role: "CEO, Fundwizz",
    avatar: "https://framerusercontent.com/images/vaGwxP5Q1rrfPrJWzUgQEKNI3d4.jpeg",
  },
  {
    index: "02",
    quote:
      "“Saullo elevou a clareza do nosso produto e entregou um sistema visual consistente em tempo recorde, conectando marca e interface sem atritos.”",
    author: "Lucas Mendes",
    role: "Diretor de Produto, Nexa",
    avatar: "https://framerusercontent.com/images/HXxqdOgeSyp0Pa6ApRv3XDvEZ4I.jpeg",
  },
  {
    index: "03",
    quote:
      "“Trabalhar com o Saullo foi decisivo para o nosso reposicionamento. Cada interação e detalhe tipográfico trouxe impacto real para nossos clientes.”",
    author: "Carla Ferreira",
    role: "Fundadora, Studio Kora",
    avatar: "https://framerusercontent.com/images/g2ytds0rbKSOU0uWIsl2tuVkyAc.jpeg",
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
