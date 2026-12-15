'use client';
import { useEffect, useRef } from 'react';

export const CLIPS_EVENT = 'clips:toggle';

/** Loop mudo que solo se reproduce cuando está en pantalla. */
export default function Clip({ name, alt }: { name: string; alt?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    let visible = false;
    const sync = () => {
      const paused = document.documentElement.dataset.clips === 'paused';
      if (visible && !paused) video.play().catch(() => {});
      else video.pause();
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { rootMargin: '100px' }
    );
    io.observe(video);
    window.addEventListener(CLIPS_EVENT, sync);
    return () => {
      io.disconnect();
      window.removeEventListener(CLIPS_EVENT, sync);
    };
  }, []);

  return (
    <video
      ref={ref}
      src={`/clips/${name}.mp4`}
      poster={`/clips/${name}.jpg`}
      aria-label={alt}
      muted
      loop
      playsInline
      preload='none'
    />
  );
}
