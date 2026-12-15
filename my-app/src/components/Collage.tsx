/* eslint-disable @next/next/no-img-element */
import { featured, others, shorts } from '@/data/site';
import Clip from './Clip';

const all = [...featured, ...shorts, ...others];

/**
 * En orden de relevancia.
 * `area` ubica cada pieza en la grilla: ver .tile-* en globals.css.
 * `whole` muestra la imagen entera, sin recortar el título del afiche.
 */
const tiles: { area: string; id: string; clip?: string; img?: string; whole?: boolean }[] = [
  { area: 'a', id: 'visceral', img: '/img/visceral-sm.webp', whole: true },
  { area: 'b', id: 'el-chofer', clip: 'chofer' },
  { area: 'c', id: 'los-rotos', img: '/img/los-rotos-sm.webp', whole: true },
  { area: 'd', id: 'el-mundo-nuevo', img: '/img/el-mundo-nuevo-sm.webp', whole: true },
  { area: 'e', id: 'infinito', clip: 'infinito' },
  { area: 'f', id: 'el-cuerpo-sabe', img: '/img/cuerpo-sm.webp' },
  { area: 'g', id: 'tu-mirada', clip: 'mirada' },
  { area: 'h', id: 'infinito', img: '/img/rodaje-infinito-1-sm.webp' },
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

      {tiles.map((tile) => {
        const p = all.find((x) => x.id === tile.id)!;
        return (
          <div key={tile.area} className={`tile tile-${tile.area}`}>
            <a
              href={`#${tile.id}`}
              className={tile.whole ? 'whole' : undefined}
              aria-label={`${p.title}. ${p.credit}`}
            >
              {tile.clip ? <Clip name={tile.clip} /> : <img src={tile.img} alt='' fetchPriority={tile.area === 'a' ? 'high' : 'auto'} />}
              <span className='overlay'>
                <b>{p.title}</b>
                <span>{p.credit}</span>
              </span>
            </a>
          </div>
        );
      })}
    </section>
  );
}
