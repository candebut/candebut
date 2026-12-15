/**
 * Dirección pública: se usa en buscadores, redes y sitemap.
 * En Netlify toma sola el dominio principal que esté configurado ahí.
 */
export const SITE_URL =
  (process.env.NETLIFY && process.env.URL) || 'https://candebut.com';
export const EMAIL = 'candelabuttigliero@gmail.com';

export type Lang = 'es' | 'en';
/** Todo texto visible va en los dos idiomas. */
export type Text = Record<Lang, string>;

export type Media =
  | { kind: 'clip'; src: string; ratio: string }
  | { kind: 'img'; src: string; ratio: string };

export type Project = {
  id: string;
  title: string;
  year?: string;
  /** Sinopsis en una frase. */
  logline?: Text;
  /** Tipo de proyecto, estado y productora (y el rol, si no va aparte). */
  credit: Text;
  /** Rol, en su propia línea. */
  role?: Text;
  /** Premios y selecciones. */
  path?: Text[];
  links?: { label: Text; href: string }[];
  media?: Media;
  alt?: Text;
};

/** En orden de relevancia: así aparecen en la portada y en la página. */
export const featured: Project[] = [
  {
    id: 'visceral',
    title: 'Visceral',
    logline: {
      es: 'Un grupo de amigos atraviesa una crisis cuando uno de ellos es acusado en redes por abuso sexual.',
      en: 'A group of friends is thrown into crisis when one of them is accused of sexual abuse on social media.',
    },
    credit: {
      es: 'Serie de ficción argentina. 10x15\'. En etapa de postproducción. Magma Cine.',
      en: 'Argentine scripted series. 10x15\'. In post-production. Magma Cine.',
    },
    role: { es: 'Creadora, guionista y directora.', en: 'Creator, writer and director.' },
    path: [
      {
        es: 'Ganadora del concurso de Series Cortas del INCAA 2025 e Ibermedia Desarrollo 2025',
        en: 'Winner of the INCAA Short Series competition 2025 and Ibermedia Development 2025',
      },
    ],
    media: { kind: 'img', src: '/img/visceral.webp', ratio: '16 / 9' },
    alt: { es: 'Afiche de Visceral: seis jóvenes acostados miran a cámara', en: 'Visceral poster: six young people lying down look at the camera' },
  },
  {
    id: 'el-chofer',
    title: 'El chófer',
    year: '2023',
    credit: { es: 'Cortometraje. Guionista y directora.', en: 'Short film. Writer and director.' },
    path: [
      { es: 'Estrenado en el Festival Internacional de Cine de San Sebastián 2023', en: 'Premiered at the San Sebastián International Film Festival 2023' },
      { es: 'Participación en BCN Film Festival 2024', en: 'Screened at BCN Film Festival 2024' },
    ],
    links: [
      { label: { es: 'Ver', en: 'Watch' }, href: 'https://youtu.be/aEe4CSsll68' },
      { label: { es: 'Ver en Filmin', en: 'Watch on Filmin' }, href: 'https://www.filmin.es/corto/el-chofer' },
    ],
    media: { kind: 'clip', src: 'chofer', ratio: '1920 / 812' },
    alt: { es: 'Un hombre de traje al volante, de noche', en: 'A man in a suit at the wheel, at night' },
  },
  {
    id: 'los-rotos',
    title: 'Los Rotos',
    logline: {
      es: 'La inesperada muerte de un adolescente querido por todos obliga a su entorno a reconstruir los últimos meses de su vida, revelando el malestar de una generación que los adultos no consiguen comprender.',
      en: 'The unexpected death of a teenager loved by everyone forces those around him to piece together the last months of his life, revealing the unease of a generation that adults fail to understand.',
    },
    credit: {
      es: 'Película argentina. En etapa de preproducción. Magma Cine.',
      en: 'Argentine film. In pre-production. Magma Cine.',
    },
    role: { es: 'Creadora, guionista y directora.', en: 'Creator, writer and director.' },
    path: [
      {
        es: 'Ganadora del concurso Microficción del INCAA 2026 e Impulso BA 2026',
        en: 'Winner of the INCAA Microfiction competition 2026 and Impulso BA 2026',
      },
      {
        es: 'Seleccionada en Conecta Fiction 2026',
        en: 'Selected for Conecta Fiction 2026',
      },
    ],
    media: { kind: 'img', src: '/img/los-rotos.webp', ratio: '16 / 9' },
    alt: { es: 'Afiche de Los Rotos: una cara armada con recortes de fotos distintas', en: 'Los Rotos poster: a face pieced together from different photo cut-outs' },
  },
  {
    id: 'el-mundo-nuevo',
    title: 'El mundo nuevo',
    logline: {
      es: 'En una sociedad atravesada por la precariedad y la incertidumbre, un grupo de jóvenes encuentra en las promesas de éxito económico, la manosfera y las comunidades digitales una respuesta a sus frustraciones, sin advertir cómo estas los radicalizan.',
      en: 'In a society marked by precarity and uncertainty, a group of young people find an answer to their frustrations in promises of financial success, the manosphere and online communities, without noticing how these are radicalising them.',
    },
    credit: {
      es: 'Largometraje de ficción español. Drama coral y thriller social. En etapa de desarrollo.',
      en: 'Spanish fiction feature. Ensemble drama and social thriller. In development.',
    },
    role: { es: 'Creadora y guionista.', en: 'Creator and writer.' },
    path: [
      {
        es: 'Seleccionado en Ibicine, Festival Internacional de Cine de Ibiza',
        en: 'Selected for Ibicine, Ibiza International Film Festival',
      },
    ],
    media: { kind: 'img', src: '/img/el-mundo-nuevo.webp', ratio: '16 / 9' },
    alt: { es: 'Afiche de El mundo nuevo: una generación rota, un discurso que promete arreglarla', en: 'El mundo nuevo poster: a broken generation, a speech that promises to fix it' },
  },
];

export const shorts: Project[] = [
  {
    id: 'infinito',
    title: 'Infinito',
    year: '2023',
    credit: { es: 'Cortometraje. Guionista.', en: 'Short film. Writer.' },
    media: { kind: 'clip', src: 'infinito', ratio: '3840 / 2060' },
    alt: { es: 'Una mujer sola en el pasillo inundado de un hospital abandonado', en: 'A woman alone in the flooded corridor of an abandoned hospital' },
  },
  {
    id: 'al-desnudo',
    title: 'Al desnudo',
    year: '2023',
    credit: { es: 'Cortometraje. Guionista.', en: 'Short film. Writer.' },
    media: { kind: 'clip', src: 'desnudo', ratio: '3840 / 1620' },
    alt: { es: 'Una mujer fuma frente a una cortina roja', en: 'A woman smokes in front of a red curtain' },
  },
  {
    id: 'la-obra-de-las-mascaras',
    title: 'La obra de las máscaras',
    credit: { es: 'Cortometraje. Guionista.', en: 'Short film. Writer.' },
    media: { kind: 'clip', src: 'mascaras', ratio: '3840 / 1620' },
    alt: { es: 'Un actor maquillado de mimo mira a cámara', en: 'An actor in mime make-up looks at the camera' },
  },
];

export const others: Project[] = [
  {
    id: 'el-cuerpo-sabe',
    title: 'El cuerpo sabe',
    credit: { es: 'Corto documental. Creadora y directora.', en: 'Short documentary. Creator and director.' },
    links: [
      { label: { es: 'Ver en Vimeo', en: 'Watch on Vimeo' }, href: 'https://vimeo.com/847791844' },
    ],
    media: { kind: 'clip', src: 'cuerpo', ratio: '3300 / 1560' },
    alt: { es: 'Primer plano de una cara a medio maquillar', en: 'Close-up of a half made-up face' },
  },
  {
    id: 'tu-mirada',
    title: 'Tu mirada',
    credit: { es: 'Videoclip para Eterna Inocencia. Creadora y guionista.', en: 'Music video for Eterna Inocencia. Creator and writer.' },
    links: [
      { label: { es: 'Ver en YouTube', en: 'Watch on YouTube' }, href: 'https://www.youtube.com/watch?v=b7urKz7m0Uk' },
    ],
    media: { kind: 'clip', src: 'mirada', ratio: '4 / 3' },
    alt: { es: 'Un grupo de chicos se pasa latas de aerosol frente a una pared', en: 'A group of kids pass spray cans around in front of a wall' },
  },
];

export const press: { outlet: string; title: Text; href: string }[] = [
  {
    outlet: 'Marie Claire',
    title: { es: 'Los hombres escapan del dolor convirtiéndolo en enojo', en: 'Men escape pain by turning it into anger' },
    href: '/img/planeta-mujer.webp',
  },
  {
    outlet: 'El Español',
    title: { es: 'La violencia machista está muy aceptada en ciertos entornos sociales', en: 'Violence against women is widely accepted in certain social circles' },
    href: 'https://www.elespanol.com/el-cultural/cine/20231002/candela-buttigliero-guionista-violencia-machista-aceptada-ciertos-entornos-sociales/798170535_0.html',
  },
  {
    outlet: 'La Capital',
    title: { es: 'Una guionista rosarina ganó un premio en España por un corto contra el abuso sexual', en: 'A screenwriter from Rosario wins an award in Spain for a short film against sexual abuse' },
    href: 'https://www.lacapital.com.ar/zoom/una-guionista-rosarina-gano-un-premio-espana-un-corto-contra-el-abuso-sexual-n10068882.html',
  },
  {
    outlet: 'INCAA',
    title: { es: 'Los Rotos, ganador del concurso del INCAA de Microficción', en: 'Los Rotos wins the INCAA Microfiction competition' },
    href: 'https://www.incaa.gob.ar/conoce-los-ganadores-del-concurso-microficcion-2026/',
  },
  {
    outlet: 'Producción Audiovisual',
    title: { es: 'El mundo nuevo, seleccionado para el Festival de Cine de Ibiza', en: 'El mundo nuevo selected for the Ibiza Film Festival' },
    href: 'https://produccionaudiovisual.com/noticias/ibicine-selecciona-cinco-proyectos-primera-edicion-scriptlab/',
  },
  {
    outlet: 'Makma',
    title: { es: 'Roberto Álamo homenajea a su padre en El chófer', en: 'Roberto Álamo pays tribute to his father in El chófer' },
    href: 'https://www.makma.net/roberto-alamo-candela-buttigliero-el-chofer/',
  },
  {
    outlet: 'Cinemanía',
    title: { es: 'El chófer acelera en el Festival de San Sebastián', en: 'El chófer speeds through the San Sebastián Festival' },
    href: 'https://www.20minutos.es/cinemania/noticias/chofer-audi-future-stories-buenas-sensaciones-san-sebastian-5178078/',
  },
  {
    outlet: '35 milímetros',
    title: { es: 'El chófer gana el III Certamen Audi Future Stories', en: 'El chófer wins the 3rd Audi Future Stories competition' },
    href: 'https://35milimetros.es/el-chofer-candela-buttigliero-audi-future-stories/',
  },
  {
    outlet: 'Onda Cero',
    title: { es: 'Entrevista a la ganadora de Audi Future Stories', en: 'Interview with the winner of Audi Future Stories' },
    href: 'https://www.youtube.com/watch?v=3FqIe2KhPWM',
  },
  {
    outlet: 'AI Echoes, Spotify',
    title: { es: 'Writing, filmmaking and coding with Candela Buttigliero', en: 'Writing, filmmaking and coding with Candela Buttigliero' },
    href: 'https://open.spotify.com/episode/1hGRgjRUsMk5jzfyQPOvIa',
  },
];

export const social = [
  { label: 'Instagram', href: 'https://instagram.com/candebut' },
  { label: 'IMDb', href: 'https://www.imdb.com/name/nm15293418/' },
];
