/**
 * Public website copy, taken from the client's live site (takshstudies.com).
 * Contact details and hero text live in the CMS store (see INITIAL_SITE_CONTENT).
 */

export const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/taksh.school",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61594828777680",
  },
];

export const AUDIENCES = [
  {
    name: "Students & Graduates",
    body: "Students and graduates from Art, Law, MBA, Management, Design, Humanities, Commerce and related disciplines seeking specialised knowledge and industry exposure.",
    programme: "art-law-authentication-provenance",
  },
  {
    name: "Aspiring Professionals",
    body: "Individuals looking to enter specialised industries such as art, luxury and creative businesses.",
    programme: "art-business-entrepreneurship",
  },
  {
    name: "Working Professionals",
    body: "Those seeking to upgrade their knowledge, diversify their expertise or explore new career opportunities.",
    programme: "art-business-entrepreneurship",
  },
  {
    name: "Artists & Creative Practitioners",
    body: "Individuals interested in understanding the legal, business and management aspects of their creative practice.",
    programme: "art-business-entrepreneurship",
  },
  {
    name: "Lawyers & Legal Professionals",
    body: "Those interested in niche areas such as art law, intellectual property, copyright and provenance.",
    programme: "art-law-authentication-provenance",
  },
  {
    name: "Career Changers",
    body: "Individuals exploring new professional directions or transitioning into emerging industries.",
    programme: "art-business-entrepreneurship",
  },
  {
    name: "Independent Learners",
    body: "Curious individuals seeking industry-specific knowledge and continuous professional development.",
    programme: "art-law-authentication-provenance",
  },
];

export const APPROACH = [
  {
    title: "One School, Three Disciplines",
    body: "Most institutions teach art, law or business. TAKSH teaches them together. Learners understand not only how art is created, but how it is owned, protected, valued and traded.",
  },
  {
    title: "Learning Through Practice",
    body: "Every principle is tested against real material: contracts, certificates of authenticity, provenance records and market data. Learners develop the judgment to assess, question and act with confidence when ownership, authenticity or value is at stake.",
  },
  {
    title: "Industry-Informed",
    body: "Built in conversation with galleries, auction houses, collectors, and legal practitioners shaping India’s art ecosystem today.",
  },
  {
    title: "Rooted in India’s Art World",
    body: "TAKSH is built for the Indian art market. Our programmes show how it works, with lessons from around the world.",
  },
];

export const OUTCOMES = [
  {
    title: "Intellectual depth",
    body: "Understand the legal, cultural, managerial, and commercial forces shaping the art world.",
  },
  {
    title: "Practical fluency",
    body: "Apply knowledge to real cases, projects, markets, institutions, and professional contexts.",
  },
  {
    title: "Professional insight",
    body: "Develop the ability to assess authenticity, value, opportunity, risk, and context with greater clarity.",
  },
  {
    title: "Industry perspective",
    body: "Learn through practitioners, specialists, case studies, and contemporary industry realities.",
  },
  {
    title: "A TAKSH credential",
    body: "Earn a TAKSH Certificate upon successful completion of your programme.",
  },
  {
    title: "Confidence to navigate the field",
    body: "Build the judgment and perspective to enter, develop, or advance within art, culture, and heritage.",
  },
];

export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  summary: string;
  image: string;
  bio: string[];
}

export const TEAM: TeamMember[] = [
  {
    slug: "supriya-gaikwad",
    name: "Adv. Supriya Gaikwad",
    role: "Founder",
    summary: "Art advisory, authentication and provenance",
    image: "/images/team/supriya-gaikwad.jpg",
    bio: [
      "Supriya Gaikwad has been part of the Indian art world since 2013, working across fine art sales, art advisory, and authentication and provenance, with collectors and artist estates. Years of close engagement with artworks have given her a practical understanding of what the market often leaves unspoken: authenticity, provenance, ownership, valuation, and the legal and commercial considerations behind art transactions.",
      "She holds an MBA in Marketing, an LLB, and an LLM in Business Law from the University of Mumbai, and has qualified UGC-NET in Management. She has taught Marketing at business schools for five years as an Assistant Professor.",
      "TAKSH grew from a gap she saw repeatedly: people entering the art world with passion but without enough professional knowledge or guidance. This led her to create TAKSH and shape its academic direction through practice-led programmes that prepare learners for careers across art, law, and business. She believes the art world deserves the same professional standards as any other industry, and that it starts with how people are trained.",
    ],
  },
  {
    slug: "rageshree-ranade",
    name: "Rageshree Ranade",
    role: "Advisor",
    summary: "Visual artist, writer, editor and curator",
    image: "/images/team/rageshree-ranade.jpg",
    bio: [
      "Rageshree Ranade is a visual artist, writer, editor, and curator based between New Delhi and Jabalpur, with over a decade of experience in India’s contemporary art landscape.",
      "As Founder & Director of Art Beyond Contemporary, she works towards empowering artists and fostering critical dialogue around contemporary art and culture. She has collaborated with leading art platforms, institutions, and educational initiatives, mentoring students through lectures, counselling, and talks.",
      "As an Advisor to TAKSH, she brings expertise in art writing, curation, and cultural discourse, contributing to a curriculum grounded in contemporary art practice. She holds an M.F.A. from Shiv Nadar University and a B.V.A. from Maharaja Sayajirao University.",
    ],
  },
  {
    slug: "prakash-bal-joshi",
    name: "Prakash Bal Joshi",
    role: "Advisor",
    summary: "Artist, author and journalist",
    image: "/images/team/prakash-bal-joshi.jpg",
    bio: [
      "Prakash Bal Joshi is a distinguished artist, author and journalist with over four decades of experience across journalism, creative writing and the visual arts. His artistic practice, marked by spontaneity and expressive energy, has received international recognition through solo and group exhibitions across India, Europe, the United States and other global art centres.",
      "He has served as Chairman of the historic Artists Centre, Mumbai, and his abstract paintings have been the subject of academic research. His literary works include Mirror in the Hall, प्रकाश बाळ जोशी यांच्या कथा and Gateway, which received the Best Literature Award from the Government of Maharashtra. He has also served on an international art jury.",
    ],
  },
  {
    slug: "padmanabh-bendre",
    name: "Padmanabh Bendre",
    role: "Advisor",
    summary: "Senior artist and Bendre Foundation trustee",
    image: "/images/team/padmanabh-bendre.jpg",
    bio: [
      "Padmanabh Bendre is a senior Indian artist based in Mumbai and the son of eminent modernist N. S. Bendre. Trained in architecture and town planning, his practice brings together a strong understanding of space, structure and composition.",
      "His artistic journey spans abstraction, pointillism, figurative art, collage and graphic forms, with his work exhibited extensively across India and internationally. He also serves as a Trustee of the Bendre Foundation, continuing his engagement with art, culture and the legacy of one of India’s notable modernist artists.",
    ],
  },
];
