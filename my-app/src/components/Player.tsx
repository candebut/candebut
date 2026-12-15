'use client';
import { useRef, useState } from 'react';

/** Botón que abre el video completo, con sonido, en un diálogo. */
export default function Player({ src, title }: { src: string; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type='button'
        className='link'
        onClick={() => {
          setOpen(true);
          dialog.current?.showModal();
        }}
      >
        Ver fragmento con sonido
      </button>
      <dialog
        ref={dialog}
        className='player'
        aria-label={title}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
      >
        {open && <video src={src} controls autoPlay playsInline />}
        <button type='button' onClick={() => dialog.current?.close()}>
          Cerrar
        </button>
      </dialog>
    </>
  );
}
