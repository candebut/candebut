/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from 'react';
import { featured, others, shorts } from '@/data/site';
import marcos from '@/data/marcos.json';
import Clip from './Clip';
import VimeoClip from './VimeoClip';

const all = [...featured, ...shorts, ...others];

/**
 * En orden de relevancia.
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
  { marco: 'visceral', id: 'visceral', img: '/img/visceral-sm.webp' },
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
  { marco: 'rodaje-infinito', id: 'infinito', img: '/img/rodaje-infinito-1-sm.webp' },
  { marco: 'rodaje-chofer', id: 'el-chofer', img: '/img/rodaje-chofer-1-sm.webp' },
];

export default function Collage() {
  return (
    <section className='collage'>
      <div className='collage-name'>
        <h1>
          Candela <span>Buttigliero</span>
        </h1>
        <p>directora y guionista</p>
      </div>

      {tiles.map((tile, i) => {
        const p = all.find((x) => x.id === tile.id)!;
        const m = marcos[tile.marco];
        return (
          <a
            key={tile.marco}
            href={`#${tile.id}`}
            className={`tile tile-${tile.marco}`}
            aria-label={`${p.title}. ${p.credit}`}
            style={{ aspectRatio: m.ratio, '--i': i } as CSSProperties}
          >
            <span className='shot' style={{ inset: m.inset }}>
              {tile.clip && <Clip name={tile.clip} />}
              {tile.vimeo && <VimeoClip {...tile.vimeo} />}
              {tile.img && <img src={tile.img} alt='' fetchPriority={i === 0 ? 'high' : 'auto'} />}
            </span>
            <img className='film' src={`/film/${tile.marco}.webp`} alt='' />
            <span className='overlay' style={{ inset: m.inset }}>
              <b>{p.title}</b>
              <span>{p.credit}</span>
            </span>
          </a>
        );
      })}
    </section>
  );
}
