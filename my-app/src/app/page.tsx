/* eslint-disable @next/next/no-img-element */
import Collage from '@/components/Collage';
import Contact from '@/components/Contact';
import Nav from '@/components/Nav';
import ProjectRow from '@/components/ProjectRow';
import { books, development, featured, others, press, shorts } from '@/data/site';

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

        <section aria-labelledby='t-desarrollo'>
          <h2 id='t-desarrollo'>En desarrollo</h2>
          <div className='project-pair'>
            {development.map((p) => (
              <ProjectRow key={p.id} project={p} layout='plain' />
            ))}
          </div>
        </section>

        <section id='libros' aria-labelledby='t-libros'>
          <h2 id='t-libros'>Libros</h2>
          <div className='books'>
            {books.map((b) => (
              <a key={b.title} href={b.href} target='_blank' rel='noreferrer'>
                <img
                  src={b.src}
                  width={b.w}
                  height={b.h}
                  alt={`Portada de ${b.title}`}
                  loading='lazy'
                />
                <h3>{b.title}</h3>
                <p className='credit'>{b.note}</p>
              </a>
            ))}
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

        <section id='sobre-mi' aria-labelledby='t-sobre'>
          <h2 id='t-sobre'>Sobre mí y contacto</h2>
          <div className='about'>
            <img
              src='/img/candela.webp'
              width={1284}
              height={975}
              alt='Retrato de Candela Buttigliero'
              loading='lazy'
            />
            <div className='about-bio'>
              <p className='logline'>
                Nací en Rosario, Argentina, en 1993. Estudié Ciencias de la Comunicación en
                la UBA y cualquier carrera que me permitiera posponer el hecho de que lo que
                amaba era escribir.
              </p>
              <p>
                Me formé en guion con Jorge Maestro, Pablo Culell y Ramiro San Honorio,
                empecé a escribir cortometrajes y trabajé como fotógrafa. En 2021 me mudé a
                Barcelona. Un año después gané la beca Creative Equity de Netflix, con la que
                hice el Máster de Guion en la ESCAC.
              </p>
              <p>
                En 2023 gané Audi Future Stories con <i>El chófer</i>, que escribí, dirigí
                junto a Kike Maíllo y estrené en el Festival de San Sebastián. También creé{' '}
                <i>Visceral</i>, ganadora del concurso de Series Cortas del INCAA 2024 e
                Ibermedia 2025.
              </p>
            </div>
            <div className='about-work'>
              <h3>También leo guiones de otros</h3>
              <p>
                Hago script doctoring, informes de lectura, biblias y pitch decks para
                productoras de España y Latinoamérica. Trabajé con Onza, Magma Cine, Indómita
                TV y Arena Collective, y con operadoras como Warner, TNT y HBO Max.
              </p>
              <p>
                Fundé Diversidad en el Cine, una consultora que acompaña a guionistas y
                productoras a trabajar la representación desde la escritura, y soy analista
                voluntaria del Observatorio de la Diversidad en el Audiovisual (ODA).
              </p>
            </div>
          </div>
          <Contact />
        </section>
      </main>
    </>
  );
}
