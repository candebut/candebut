/* eslint-disable @next/next/no-img-element */
import { type Lang, type Project } from '@/data/site';
import Clip from './Clip';

export default function ProjectRow({
  project: p,
  lang,
  layout,
}: {
  project: Project;
  lang: Lang;
  layout: 'wide' | 'left' | 'right' | 'plain';
}) {
  return (
    <article id={p.id} className={`project project-${layout}`}>
      {p.media && (
        <div className='project-media' style={{ aspectRatio: p.media.ratio }}>
          {p.media.kind === 'clip' ? (
            <Clip name={p.media.src} alt={p.alt?.[lang]} />
          ) : (
            <img src={p.media.src} alt={p.alt?.[lang]} loading='lazy' />
          )}
        </div>
      )}
      <div className='project-text'>
        <h3>
          {p.title}
          {p.year && <small> {p.year}</small>}
        </h3>
        {p.logline && <p className='logline'>{p.logline[lang]}</p>}
        <p className='credit'>{p.credit[lang]}</p>
        {p.role && <p className='credit credit-role'>{p.role[lang]}</p>}
        {(p.path || p.links) && (
          <div className='project-more'>
            {p.path && (
              <ul>
                {p.path.map((item) => (
                  <li key={item.es}>{item[lang]}</li>
                ))}
              </ul>
            )}
            {p.links && (
              <div className='actions'>
                {p.links.map((l) => (
                  <a key={l.href} className='link' href={l.href} target='_blank' rel='noreferrer'>
                    {l.label[lang]}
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
