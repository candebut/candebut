'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { CLIPS_EVENT } from './Clip';

export default function Nav({ page }: { page: 'home' | 'fotos' }) {
  const [paused, setPaused] = useState(false);

  const apply = (value: boolean) => {
    document.documentElement.dataset.clips = value ? 'paused' : 'playing';
    window.dispatchEvent(new Event(CLIPS_EVENT));
    setPaused(value);
  };

  useEffect(() => {
    apply(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  return (
    <header className='nav'>
      <nav aria-label='Principal'>
        <Link href='/' aria-current={page === 'home' ? 'page' : undefined}>
          Proyectos
        </Link>
        <Link href='/fotos' aria-current={page === 'fotos' ? 'page' : undefined}>
          Fotos
        </Link>
        <Link href='/#sobre-mi'>Sobre mí</Link>
        <Link href='/#contacto'>Contacto</Link>
      </nav>
      {page === 'home' && (
        <button type='button' onClick={() => apply(!paused)}>
          {paused ? 'Reproducir clips' : 'Pausar clips'}
        </button>
      )}
    </header>
  );
}
