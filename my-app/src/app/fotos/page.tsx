/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next';
import Contact from '@/components/Contact';
import Nav from '@/components/Nav';
import { photos } from '@/data/site';

export const metadata: Metadata = {
  title: 'Fotos de rodaje | Candela Buttigliero',
  description: 'Fotos de los rodajes de El chófer e Infinito.',
  alternates: { canonical: '/fotos' },
};

export default function Fotos() {
  return (
    <>
      <Nav page='fotos' />
      <main className='photos-page'>
        <h1>Fotos de rodaje</h1>
        <div className='photos'>
          {photos.map((p, i) => (
            <figure key={p.src}>
              <img
                src={p.src}
                width={p.w}
                height={p.h}
                alt={p.alt}
                loading={i < 2 ? 'eager' : 'lazy'}
              />
              <figcaption>{p.film}</figcaption>
            </figure>
          ))}
        </div>
      </main>
      <Contact />
    </>
  );
}
