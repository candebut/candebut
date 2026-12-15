import { CV, EMAIL, social } from '@/data/site';

export default function Contact() {
  return (
    <footer id='contacto' className='contact'>
      <a className='contact-mail' href={`mailto:${EMAIL}`}>
        {EMAIL.split('@')[0]}
        <wbr />@{EMAIL.split('@')[1]}
      </a>
      <div>
        {social.map((s) => (
          <a key={s.href} className='link' href={s.href} target='_blank' rel='noreferrer'>
            {s.label}
          </a>
        ))}
        <a className='link' href={encodeURI(CV)} download>
          Descargar CV
        </a>
      </div>
    </footer>
  );
}
