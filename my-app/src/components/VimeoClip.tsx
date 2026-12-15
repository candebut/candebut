'use client';
import { useEffect, useRef, useState } from 'react';
import { CLIPS_EVENT } from './Clip';

const ORIGIN = 'https://player.vimeo.com';

/**
 * Fragmento de un video de Vimeo en loop y sin sonido.
 * Hasta que arranca (o si Vimeo no responde) se ve la imagen fija.
 */
export default function VimeoClip({ id, from, to, poster }: { id: string; from: number; to: number; poster: string }) {
  const box = useRef<HTMLSpanElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [load, setLoad] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let visible = false;
    const send = (method: string, value?: string | number) =>
      frame.current?.contentWindow?.postMessage(JSON.stringify({ method, value }), ORIGIN);
    const active = () => visible && document.documentElement.dataset.clips !== 'paused';
    const sync = () => {
      if (active()) setLoad(true);
      send(active() ? 'play' : 'pause');
    };
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== ORIGIN || e.source !== frame.current?.contentWindow) return;
      const msg = typeof e.data === 'string' ? JSON.parse(e.data) : e.data;
      if (msg.event === 'playProgress' || msg.event === 'timeupdate') {
        const s = msg.data.seconds;
        if (s >= to || s < from - 2) send('setCurrentTime', from);
        else if (s >= from) setPlaying(true);
      }
    };
    const onLoad = () => {
      send('addEventListener', 'timeupdate');
      sync();
    };
    // El evento load no burbujea: se escucha en la fase de captura
    el.addEventListener('load', onLoad, true);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    io.observe(el);
    window.addEventListener(CLIPS_EVENT, sync);
    window.addEventListener('message', onMessage);
    return () => {
      io.disconnect();
      el.removeEventListener('load', onLoad, true);
      window.removeEventListener(CLIPS_EVENT, sync);
      window.removeEventListener('message', onMessage);
    };
  }, [from, to]);

  return (
    <span ref={box} className='vimeo' data-playing={playing || undefined}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={poster} alt='' />
      {load && (
        <iframe
          ref={frame}
          src={`${ORIGIN}/video/${id}?background=1&dnt=1#t=${from}s`}
          allow='autoplay'
          title='Vimeo'
          tabIndex={-1}
          aria-hidden
        />
      )}
    </span>
  );
}
