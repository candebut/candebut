/* eslint-disable @next/next/no-img-element */
import Collage from '@/components/Collage';
import Contact from '@/components/Contact';
import Nav from '@/components/Nav';
import ProjectRow from '@/components/ProjectRow';
import { featured, others, press, shorts } from '@/data/site';

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Collage />

        <section id='proyectos' aria-labelledby='t-destacados'>
          <h2 id='t-destacados'>Proyectos destacados</h2>
          {featured.slice(0, 2).map((p) => (
            <ProjectRow key={p.id} project={p} layout='wide' />
          ))}
          <div className='project-pair'>
            {featured.slice(2).map((p) => (
              <ProjectRow key={p.id} project={p} layout='plain' />
            ))}
          </div>
        </section>

        <section aria-labelledby='t-cortos'>
          <h2 id='t-cortos'>Cortometrajes</h2>
          {shorts.map((p, i) => (
            <ProjectRow key={p.id} project={p} layout={i % 2 ? 'right' : 'left'} />
          ))}
        </section>

        <section aria-labelledby='t-otros'>
          <h2 id='t-otros'>Documental y videoclip</h2>
          {others.map((p, i) => (
            <ProjectRow key={p.id} project={p} layout={i % 2 ? 'right' : 'left'} />
          ))}
        </section>

        <section id='sobre-mi' aria-labelledby='t-sobre'>
          <h2 id='t-sobre'>Sobre mí</h2>
          <div className='about'>
            <img
              src='/img/candela.webp'
              width={1284}
              height={975}
              alt='Retrato de Candela Buttigliero'
              loading='lazy'
            />
            <div className='about-bio'>
              <h3>Candela Buttigliero</h3>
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
                postproducción y ganadora de Ibermedia 2025, y de <b>LOS ROTOS</b>, serie en
                etapa de preproducción, seleccionada en CONECTA 2026. Ambos proyectos fueron
                ganadores del Concurso de Series del Instituto Nacional de Cine y Artes
                Audiovisuales de Argentina (INCAA) en 2025 y 2026, respectivamente.
              </p>
              <p>
                También integra la mesa de guionistas de <b>POBRES CORAZONES</b>, serie
                adquirida por Warner, y es coguionista de <b>DEEP FAKE</b> y <b>LAPSUS</b>,
                proyectos seleccionados en Iberseries Pitch que cuentan con financiación
                confirmada de Brasil y Argentina, con previsión de rodaje en 2027 en Río de
                Janeiro y Buenos Aires.
              </p>
            </div>
          </div>
        </section>

        <section id='prensa' aria-labelledby='t-prensa'>
          <h2 id='t-prensa'>Prensa</h2>
          <ul className='press'>
            {press.map((p) => (
              <li key={p.href}>
                <a href={p.href} target='_blank' rel='noreferrer'>
                  <span>{p.outlet}</span>
                  <b>{p.title}</b>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Contact />
    </>
  );
}
