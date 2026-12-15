'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { CLIPS_EVENT } from './Clip';

export default function Nav({ page }: { page: 'home' | 'fotos' }) {
  const [paused, setPaused] = useState(false);
  /** Solo en celular: el menú se guarda detrás del "+". */
  const [open, setOpen] = useState(false);

  const apply = (value: boolean) => {
    document.documentElement.dataset.clips = value ? 'paused' : 'playing';
    window.dispatchEvent(new Event(CLIPS_EVENT));
    setPaused(value);
  };

  useEffect(() => {
    apply(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className='nav' data-open={open || undefined}>
      <button
        type='button'
        className='nav-toggle'
        aria-expanded={open}
        aria-controls='menu'
        aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        onClick={() => setOpen(!open)}
      />
      <div id='menu' className='nav-menu'>
        <nav aria-label='Principal'>
          <Link href='/' onClick={close} aria-current={page === 'home' ? 'page' : undefined}>
            Proyectos
          </Link>
          <Link href='/fotos' onClick={close} aria-current={page === 'fotos' ? 'page' : undefined}>
            Fotos
          </Link>
          <Link href='/#sobre-mi' onClick={close}>
            Sobre mí
          </Link>
          <Link href='/#contacto' onClick={close}>
            Contacto
          </Link>
        </nav>
        {page === 'home' && (
          <button type='button' className='nav-clips' onClick={() => apply(!paused)}>
            {paused ? 'Reproducir clips' : 'Pausar clips'}
          </button>
        )}
      </div>
    </header>
  );
}
