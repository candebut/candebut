'use client';
import { useEffect, useState } from 'react';
import type { Lang } from '@/data/site';
import { ui } from '@/data/ui';
import { CLIPS_EVENT } from './Clip';

export default function Nav({ lang }: { lang: Lang }) {
  const t = ui[lang];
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
        aria-label={open ? t.closeMenu : t.openMenu}
        onClick={() => setOpen(!open)}
      />
      <div id='menu' className='nav-menu'>
        <nav aria-label={t.mainNav}>
          <a href='#proyectos' onClick={close}>
            {t.projects}
          </a>
          <a href='#sobre-mi' onClick={close}>
            {t.about}
          </a>
        </nav>
        <button type='button' className='nav-clips' onClick={() => apply(!paused)}>
          {paused ? t.playClips : t.pauseClips}
        </button>
      </div>
    </header>
  );
}
