export const initiatives = [
  {
    id: 'workshops',
    icon: 'school',
    title: 'Workshops Práticos e Gratuitos',
    description:
      'Formações presenciais na cidade da Beira, como o Workshop Introdutório ao Python na Oficina do Futuro, para aprender a programar do zero com confiança.',
    iconClass: 'bg-secondary-container/10 text-secondary',
    href: '/events',
  },
  {
    id: 'parcerias',
    icon: 'diversity_3',
    title: 'Parcerias e Eventos de Impacto',
    description:
      'Coorganizamos iniciativas para mulheres na tecnologia, como o Django Girls Beira, em ligação com a Python Mozambique e o PyLadies Maputo.',
    iconClass: 'bg-primary-container/10 text-primary',
    href: '/about',
  },
  {
    id: 'mentoria',
    icon: 'forum',
    title: 'Mentoria e Networking',
    description:
      'Conectamos mulheres locais a mentoras, desenvolvedoras e oportunidades em eventos internacionais como a PyCon Africa e a PyLadiesCon.',
    iconClass: 'bg-tertiary-container/10 text-tertiary',
    href: '/community',
  },
];

export interface LeaderSocialLink {
  label: string;
  href: string;
  icon?: string;
}

export interface Leader {
  name: string;
  role: string;
  image: string;
  website?: string;
  socials?: LeaderSocialLink[];
}

export const leaders: Leader[] = [
  {
    name: 'Augusto Domingos',
    role: 'Tech Lead',
    image: '/images/home/augusto-domingos.webp',
    website: 'https://augustodomingos.dev',
    socials: [
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/augusto-domingos-31801519a/',
      },
      { label: 'GitHub', href: 'https://github.com/AghastyGD' },
      {
        label: 'Instagram',
        href: 'https://www.instagram.com/aghasty_gd/',
      },
      {
        label: 'YouTube',
        href: 'https://www.youtube.com/@aghastygdproductions',
      },
      {
        label: 'Facebook',
        href: 'https://web.facebook.com/augusto.domingos.549',
      },
    ],
  },
  {
    name: 'Blessing Daiane Chundiza',
    role: 'Chapter Lead',
    image: '/images/home/blessing-daiane-chundiza.webp',
  },
  {
    name: 'Deolinda Joaquim',
    role: 'Social Media Manager & Communication Strategist',
    image: '/images/home/deolinda-joaquim.webp',
  },
  {
    name: 'Rute Chemane',
    role: 'Community Strategist',
    image: '/images/home/rute-chemane.webp',
  },
];
