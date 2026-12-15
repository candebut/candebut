/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from 'react';
import { featured, others, shorts, type Lang } from '@/data/site';
import { ui } from '@/data/ui';
import marcos from '@/data/marcos.json';
import Clip from './Clip';
import VimeoClip from './VimeoClip';

const all = [...featured, ...shorts, ...others];

/**
 * En orden de relevancia. Cada pieza lleva a su proyecto, más abajo en la página.
 * `marco` es el marco de película: se generan con scripts/marcos.mjs.
 * La ubicación, el tamaño y la inclinación están en .tile-* (globals.css).
 */
const tiles: {
  marco: keyof typeof marcos;
  id: string;
  clip?: string;
  img?: string;
  vimeo?: { id: string; from: number; to: number; poster: string };
}[] = [
  {
    marco: 'visceral',
    id: 'visceral',
    // Teaser: mientras carga se ve el primer fotograma del fragmento
    vimeo: { id: '1160207793', from: 26.3, to: 38, poster: '/img/visceral-clip.webp' },
  },
  { marco: 'chofer', id: 'el-chofer', clip: 'chofer' },
  { marco: 'los-rotos', id: 'los-rotos', img: '/img/los-rotos-sm.webp' },
  { marco: 'el-mundo-nuevo', id: 'el-mundo-nuevo', img: '/img/el-mundo-nuevo-sm.webp' },
  { marco: 'infinito', id: 'infinito', clip: 'infinito' },
  {
    marco: 'cuerpo',
    id: 'el-cuerpo-sabe',
    vimeo: { id: '847791844', from: 418, to: 425.7, poster: '/img/cuerpo-sm.webp' },
  },
  { marco: 'mirada', id: 'tu-mirada', clip: 'mirada' },
  { marco: 'infinito-puerta', id: 'infinito', clip: 'infinito-puerta' },
  { marco: 'rodaje-chofer', id: 'el-chofer', img: '/img/rodaje-chofer-1-sm.webp' },
];

export default function Collage({ lang }: { lang: Lang }) {
  return (
    <section className='collage'>
      <div className='collage-name'>
        <h1>
          Candela <span>Buttigliero</span>
        </h1>
        <p>{ui[lang].role}</p>
      </div>

      {tiles.map((tile, i) => {
        const p = all.find((x) => x.id === tile.id)!;
        const m = marcos[tile.marco];
        return (
          <a
            key={tile.marco}
            href={`#${tile.id}`}
            className={`tile tile-${tile.marco}`}
            aria-label={`${p.title}. ${p.credit[lang]}`}
            style={{ aspectRatio: m.ratio, '--i': i } as CSSProperties}
          >
            <span className='shot' style={{ inset: m.inset }}>
              {tile.clip && <Clip name={tile.clip} />}
              {tile.vimeo && <VimeoClip {...tile.vimeo} />}
              {tile.img && <img src={tile.img} alt='' fetchPriority={i === 0 ? 'high' : 'auto'} />}
            </span>
            <img className='film' src={`/film/${tile.marco}.webp?v=${m.v}`} alt='' />
          </a>
        );
      })}
    </section>
  );
}
