'use client';
import { useEffect, useState } from 'react';
import { CLIPS_EVENT } from './Clip';

export default function Nav() {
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
          <a href='#proyectos' onClick={close}>
            Proyectos
          </a>
          <a href='#sobre-mi' onClick={close}>
            Sobre mí y contacto
          </a>
        </nav>
        <button type='button' className='nav-clips' onClick={() => apply(!paused)}>
          {paused ? 'Reproducir clips' : 'Pausar clips'}
        </button>
      </div>
    </header>
  );
}
