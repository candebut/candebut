import type { Lang } from '@/data/site';

export default function Bio({ lang }: { lang: Lang }) {
  return lang === 'es' ? <Es /> : <En />;
}

function Es() {
  return (
    <>
      <p className='about-role'>Autora, guionista y directora</p>
      <p>
        Guionista y autora emergente con una voz propia y una mirada fresca sobre los
        vínculos humanos y las identidades contemporáneas. En 2022 fue ganadora del
        concurso <b>Creative Equity de Netflix</b>, que le otorgó una beca completa
        para estudiar el Máster de Guion en la Escola Superior de Cinema i
        Audiovisuals de Catalunya (ESCAC). Un año más tarde publicó su primer libro,{' '}
        <i>Caerse es partir con el cuerpo</i>, y ganó el concurso{' '}
        <b>Audi Future Stories</b> con <i>El Chofer</i>, cortometraje que codirigió
        junto a Kike Maíllo, estrenado en el Festival Internacional de Cine de San
        Sebastián y presentado en el BCN Film Festival.
      </p>
      <p>
        Actualmente colabora con múltiples productoras, como Arena Collective,
        Movimiento Audiovisual, Magma Cine e Indómita TV, y sus proyectos han recibido
        reconocimientos en mercados y festivales internacionales como Ventana Sur,
        Seriesland, el Festival de Cine de Ibiza y Latam Series.
      </p>
      <p>
        Es creadora, guionista y directora de <b>VISCERAL</b>, serie actualmente en
        postproducción y ganadora de Ibermedia 2025, y de <b>LOS ROTOS</b>, película en
        etapa de preproducción, seleccionada en CONECTA 2026. Ambos proyectos fueron
        premiados por el Instituto Nacional de Cine y Artes Audiovisuales de Argentina
        (INCAA): <b>VISCERAL</b> en el concurso de Series Cortas 2025 y <b>LOS ROTOS</b> en el
        concurso Microficción 2026.
      </p>
      <p>
        También integra la mesa de guionistas de <b>POBRES CORAZONES</b>, serie
        adquirida por Warner, y es coguionista de <b>DEEP FAKE</b> y <b>LAPSUS</b>,
        proyectos seleccionados en Iberseries Pitch que cuentan con financiación
        confirmada de Brasil y Argentina, con previsión de rodaje en 2027 en Río de
        Janeiro y Buenos Aires.
      </p>
    </>
  );
}

function En() {
  return (
    <>
      <p className='about-role'>Author, screenwriter and director</p>
      <p>
        Emerging screenwriter and author with a distinctive voice and a fresh take on human
        relationships and contemporary identities. In 2022, Candela won Netflix&rsquo;s{' '}
        <b>Creative Equity</b> competition, which awarded a full scholarship for the
        Master&rsquo;s in Screenwriting at the Escola Superior de Cinema i Audiovisuals de
        Catalunya (ESCAC). A year later came a first book, <i>Caerse es partir con el cuerpo</i>,
        and first prize in the <b>Audi Future Stories</b> competition with <i>El Chofer</i>, a
        short film co-directed with Kike Maíllo, premiered at the San Sebastián International
        Film Festival and screened at the BCN Film Festival.
      </p>
      <p>
        Candela currently works with several production companies, including Arena Collective,
        Movimiento Audiovisual, Magma Cine and Indómita TV, with projects recognised at
        international markets and festivals such as Ventana Sur, Seriesland, the Ibiza Film
        Festival and Latam Series.
      </p>
      <p>
        Creator, writer and director of <b>VISCERAL</b>, a series currently in post-production
        and winner of Ibermedia 2025, and of <b>LOS ROTOS</b>, a film in pre-production
        selected for CONECTA 2026. Both projects won awards from Argentina&rsquo;s
        National Institute of Cinema and Audiovisual Arts (INCAA): <b>VISCERAL</b> in the Short
        Series competition 2025 and <b>LOS ROTOS</b> in the Microfiction competition 2026.
      </p>
      <p>
        Candela is also part of the writers&rsquo; room of <b>POBRES CORAZONES</b>, a series
        acquired by Warner, and co-writer of <b>DEEP FAKE</b> and <b>LAPSUS</b>, projects
        selected for Iberseries Pitch with confirmed funding from Brazil and Argentina, due to
        shoot in 2027 in Rio de Janeiro and Buenos Aires.
      </p>
    </>
  );
}
