/* eslint-disable @next/next/no-img-element */
import Bio from './Bio';
import Collage from './Collage';
import Contact from './Contact';
import Nav from './Nav';
import ProjectRow from './ProjectRow';
import { featured, others, press, shorts, type Lang } from '@/data/site';
import { ui } from '@/data/ui';

export default function Home({ lang }: { lang: Lang }) {
  const t = ui[lang];
  return (
    <>
      <Nav lang={lang} />
      <main>
        <Collage lang={lang} />

        <section id='proyectos' aria-labelledby='t-destacados'>
          <h2 id='t-destacados'>{t.featured}</h2>
          {featured.slice(0, 2).map((p) => (
            <ProjectRow key={p.id} lang={lang} project={p} layout='wide' />
          ))}
          <div className='project-pair'>
            {featured.slice(2).map((p) => (
              <ProjectRow key={p.id} lang={lang} project={p} layout='plain' />
            ))}
          </div>
        </section>

        <section aria-labelledby='t-cortos'>
          <h2 id='t-cortos'>{t.shorts}</h2>
          {shorts.map((p, i) => (
            <ProjectRow key={p.id} lang={lang} project={p} layout={i % 2 ? 'right' : 'left'} />
          ))}
        </section>

        <section aria-labelledby='t-otros'>
          <h2 id='t-otros'>{t.others}</h2>
          {others.map((p, i) => (
            <ProjectRow key={p.id} lang={lang} project={p} layout={i % 2 ? 'right' : 'left'} />
          ))}
        </section>

        <section id='sobre-mi' aria-labelledby='t-sobre'>
          <h2 id='t-sobre'>{t.about}</h2>
          <div className='about'>
            <img
              src='/img/candela.webp'
              width={1284}
              height={975}
              alt={t.portrait}
              loading='lazy'
            />
            <div className='about-bio'>
              <h3>Candela Buttigliero</h3>
              <Bio lang={lang} />
            </div>
          </div>
        </section>

        <section id='prensa' aria-labelledby='t-prensa'>
          <h2 id='t-prensa'>{t.press}</h2>
          <ul className='press'>
            {press.map((p) => (
              <li key={p.href}>
                <a href={p.href} target='_blank' rel='noreferrer'>
                  <span>{p.outlet}</span>
                  <b>{p.title[lang]}</b>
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
