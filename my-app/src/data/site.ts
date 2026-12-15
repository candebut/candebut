/**
 * Dirección pública: se usa en buscadores, redes y sitemap.
 * En Netlify toma sola el dominio principal que esté configurado ahí.
 */
export const SITE_URL =
  (process.env.NETLIFY && process.env.URL) || 'https://candebut.com';
export const EMAIL = 'candelabuttigliero@gmail.com';
export const CV = '/Candela Buttigliero - CV.pdf';

export type Media =
  | { kind: 'clip'; src: string; ratio: string }
  | { kind: 'img'; src: string; ratio: string };

export type Project = {
  id: string;
  title: string;
  year?: string;
  /** Tipo de proyecto, rol y estado. */
  credit: string;
  /** Premios y selecciones. */
  path?: string[];
  links?: { label: string; href: string }[];
  /** Video completo, con sonido. Local (/video/...) */
  video?: string;
  media?: Media;
  alt?: string;
};

/** En orden de relevancia: así aparecen en la portada y en la página. */
export const featured: Project[] = [
  {
    id: 'visceral',
    title: 'Visceral',
    credit: 'Serie de ficción. Creadora y guionista. En postproducción.',
    path: [
      'Ganadora del concurso de Series Cortas del INCAA 2024 e Ibermedia 2025',
    ],
    media: { kind: 'img', src: '/img/visceral.webp', ratio: '16 / 9' },
    alt: 'Afiche de Visceral: seis jóvenes acostados miran a cámara',
  },
  {
    id: 'el-chofer',
    title: 'El chófer',
    year: '2023',
    credit: 'Cortometraje. Guionista y codirectora. Estrenado.',
    path: [
      'Estrenado en el Festival Internacional de Cine de San Sebastián 2023',
      'Participación en BCN Film Festival 2024',
    ],
    links: [{ label: 'Ver en Filmin', href: 'https://www.filmin.es/corto/el-chofer' }],
    video: '/video/chofer.mp4',
    media: { kind: 'clip', src: 'chofer', ratio: '1920 / 812' },
    alt: 'Un hombre de traje al volante, de noche',
  },
  {
    id: 'los-rotos',
    title: 'Los Rotos',
    credit: 'Serie. Creadora, guionista y directora. En desarrollo.',
    path: [
      'Ganador del concurso de Series del INCAA 2026',
      'Selección Conecta Fiction 2026',
      'Ganador de Impulso BA 2026',
    ],
    media: { kind: 'img', src: '/img/los-rotos.webp', ratio: '16 / 9' },
    alt: 'Afiche de Los Rotos: una cara armada con recortes de fotos distintas',
  },
  {
    id: 'el-mundo-nuevo',
    title: 'El mundo nuevo',
    credit: 'Largometraje. Creadora y guionista. En desarrollo.',
    media: { kind: 'img', src: '/img/el-mundo-nuevo.webp', ratio: '16 / 9' },
    alt: 'Afiche de El mundo nuevo: una generación rota, un discurso que promete arreglarla',
  },
];

export const development: Project[] = [
  {
    id: 'pobres-corazones',
    title: 'Pobres corazones',
    credit: 'Serie de ficción. Guionista. En desarrollo.',
  },
  {
    id: 'lapsus',
    title: 'Lapsus',
    credit: 'Largometraje. Guionista. En coproducción entre Brasil y Argentina.',
  },
];

export const shorts: Project[] = [
  {
    id: 'infinito',
    title: 'Infinito',
    year: '2023',
    credit: 'Cortometraje. Guionista. Estrenado.',
    video: '/video/infinito.mp4',
    media: { kind: 'clip', src: 'infinito', ratio: '3840 / 2060' },
    alt: 'Una mujer sola en el pasillo inundado de un hospital abandonado',
  },
  {
    id: 'al-desnudo',
    title: 'Al desnudo',
    year: '2023',
    credit: 'Cortometraje. Guionista. Estrenado.',
    video: '/video/desnudo.mp4',
    media: { kind: 'clip', src: 'desnudo', ratio: '3840 / 1620' },
    alt: 'Una mujer fuma frente a una cortina roja',
  },
  {
    id: 'la-obra-de-las-mascaras',
    title: 'La obra de las máscaras',
    credit: 'Cortometraje. Guionista. Estrenado.',
    video: '/video/mascaras.mp4',
    media: { kind: 'clip', src: 'mascaras', ratio: '3840 / 1620' },
    alt: 'Un actor maquillado de mimo mira a cámara',
  },
];

export const others: Project[] = [
  {
    id: 'el-cuerpo-sabe',
    title: 'El cuerpo sabe',
    credit: 'Corto documental. Creadora y directora. Estrenado.',
    links: [
      { label: 'Ver en YouTube', href: 'https://www.youtube.com/watch?v=VZLZy2ajQGA' },
    ],
    media: { kind: 'clip', src: 'cuerpo', ratio: '3300 / 1560' },
    alt: 'Primer plano de una cara a medio maquillar',
  },
  {
    id: 'tu-mirada',
    title: 'Tu mirada',
    credit: 'Videoclip para Eterna Inocencia. Creadora y guionista. Estrenado.',
    links: [
      { label: 'Ver en YouTube', href: 'https://www.youtube.com/watch?v=b7urKz7m0Uk' },
    ],
    media: { kind: 'clip', src: 'mirada', ratio: '4 / 3' },
    alt: 'Un grupo de chicos se pasa latas de aerosol frente a una pared',
  },
];

export const books = [
  {
    title: 'Caerse es partir con el cuerpo',
    note: 'Relatos. Alción Editora.',
    href: 'https://alcioneditora.com.ar/productos/caerse-es-partir-con-el-cuerpo/',
    src: '/img/libro-caerse.webp',
    w: 640,
    h: 1025,
  },
  {
    title: 'La casa y el cementerio',
    note: 'Álbum ilustrado. Apuleyo Ediciones.',
    href: 'https://apuleyoediciones.com/producto/la-casa-y-el-cementerio/',
    src: '/img/libro-casa.webp',
    w: 700,
    h: 975,
  },
];

export const press = [
  {
    outlet: 'Marie Claire',
    title: 'Los hombres escapan del dolor convirtiéndolo en enojo',
    href: '/img/planeta-mujer.webp',
  },
  {
    outlet: 'El Español',
    title: 'La violencia machista está muy aceptada en ciertos entornos sociales',
    href: 'https://www.elespanol.com/el-cultural/cine/20231002/candela-buttigliero-guionista-violencia-machista-aceptada-ciertos-entornos-sociales/798170535_0.html',
  },
  {
    outlet: 'La Capital',
    title: 'Una guionista rosarina ganó un premio en España por un corto contra el abuso sexual',
    href: 'https://www.lacapital.com.ar/zoom/una-guionista-rosarina-gano-un-premio-espana-un-corto-contra-el-abuso-sexual-n10068882.html',
  },
  {
    outlet: 'Makma',
    title: 'Roberto Álamo homenajea a su padre en El chófer',
    href: 'https://www.makma.net/roberto-alamo-candela-buttigliero-el-chofer/',
  },
  {
    outlet: 'Cinemanía',
    title: 'El chófer acelera en el Festival de San Sebastián',
    href: 'https://www.20minutos.es/cinemania/noticias/chofer-audi-future-stories-buenas-sensaciones-san-sebastian-5178078/',
  },
  {
    outlet: '35 milímetros',
    title: 'El chófer gana el III Certamen Audi Future Stories',
    href: 'https://35milimetros.es/el-chofer-candela-buttigliero-audi-future-stories/',
  },
  {
    outlet: 'Onda Cero',
    title: 'Entrevista a la ganadora de Audi Future Stories',
    href: 'https://www.youtube.com/watch?v=3FqIe2KhPWM',
  },
  {
    outlet: 'AI Echoes, Spotify',
    title: 'Writing, filmmaking and coding with Candela Buttigliero',
    href: 'https://open.spotify.com/episode/1hGRgjRUsMk5jzfyQPOvIa',
  },
];

export const social = [
  { label: 'Instagram', href: 'https://instagram.com/candebut' },
  { label: 'Vimeo', href: 'https://vimeo.com/candebut' },
  { label: 'IMDb', href: 'https://www.imdb.com/name/nm15293418/' },
];
