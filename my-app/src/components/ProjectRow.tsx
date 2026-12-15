/* eslint-disable @next/next/no-img-element */
import { type Project } from '@/data/site';
import Clip from './Clip';
import Player from './Player';

export default function ProjectRow({
  project: p,
  layout,
}: {
  project: Project;
  layout: 'wide' | 'left' | 'right' | 'plain';
}) {
  return (
    <article id={p.id} className={`project project-${layout}`}>
      {p.media && (
        <div className='project-media' style={{ aspectRatio: p.media.ratio }}>
          {p.media.kind === 'clip' ? (
            <Clip name={p.media.src} alt={p.alt} />
          ) : (
            <img src={p.media.src} alt={p.alt} loading='lazy' />
          )}
        </div>
      )}
      <div className='project-text'>
        <h3>
          {p.title}
          {p.year && <small> {p.year}</small>}
        </h3>
        <p className='credit'>{p.credit}</p>
        {(p.path || p.video || p.links) && (
          <div className='project-more'>
            {p.path && (
              <ul>
                {p.path.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {(p.video || p.links) && (
              <div className='actions'>
                {p.video && <Player src={p.video} title={p.title} />}
                {p.links?.map((l) => (
                  <a key={l.href} className='link' href={l.href} target='_blank' rel='noreferrer'>
                    {l.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
