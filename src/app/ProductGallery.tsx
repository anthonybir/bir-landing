'use client';

import Image from 'next/image';
import { useRef, useState, type MouseEvent } from 'react';
import styles from './ProductGallery.module.css';

const galleries = {
  aena: [
    {
      file: 'aena-planificacion-equipo',
      title: 'Planificación',
      alt: 'El equipo directivo consulta el cierre de la etapa y los borradores de los docentes.',
    },
    {
      file: 'aena-seguimiento',
      title: 'Seguimiento',
      alt: 'El calendario muestra las semanas planificadas, los planes con IA y las calificaciones por materia.',
    },
  ],
  ipu: [
    {
      file: 'ipu-resultados',
      title: 'Tesorería nacional',
      alt: 'Tesorería revisa los informes, la conciliación y el saldo de la red.',
    },
    {
      file: 'ipu-cierre',
      title: 'Cierre mensual',
      alt: 'El mes figura como cerrado y el equipo puede consultar el extracto bancario del período.',
    },
  ],
  aula: [
    {
      file: 'aula-preparacion',
      title: 'Preparar la clase',
      alt: 'El docente revisa las fuentes y los materiales de la próxima clase de Dones Espirituales.',
    },
    {
      file: 'aula-curso',
      title: 'Panel académico',
      alt: 'El Instituto Bíblico Apostólico consulta los cursos aprobados y las clases listas para impartir.',
    },
  ],
};

type Props = { system: keyof typeof galleries; priority?: boolean };

export default function ProductGallery({ system, priority = false }: Props) {
  const views = galleries[system];
  const [index, setIndex] = useState(0);
  const [device, setDevice] = useState<'mobile' | 'desktop' | null>(null);
  const mobile = device === 'mobile';
  const [zoomed, setZoomed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const { file, title, alt } = views[index];
  const base = `/screenshots/pages/${file}`;
  const original = `${base}${mobile ? '-movil' : ''}-completa.png`;

  function enlarge(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return;
    event.preventDefault();
    setDevice(window.matchMedia('(max-width: 599px)').matches ? 'mobile' : 'desktop');
    dialog.current.showModal();
  }

  return (
    <figure className={`product-figure ${styles.gallery}`}>
      <div className={styles.views} role="group" aria-label="Vistas del sistema">
        {views.map((view, i) => (
          <button key={view.file} type="button" aria-pressed={index === i} onClick={() => setIndex(i)}>
            {view.title}
          </button>
        ))}
      </div>
      <a className="product-figure-link" href={`${base}-completa.png`} onClick={enlarge} aria-haspopup="dialog" aria-label={`Ver página completa: ${title}`}>
        <picture>
          <source media="(max-width: 599px)" srcSet={`${base}-movil.png`} width={390} height={844} />
          <Image className="product-figure-image" src={`${base}.png`} alt={alt} width={1440} height={960}
            sizes="(min-width: 1088px) 1008px, 100vw" loading={priority ? 'eager' : 'lazy'} />
        </picture>
      </a>
      <dialog ref={dialog} className={styles.viewer} aria-label={title} onClose={() => { setDevice(null); setZoomed(false); }}>
        <div className={styles.tools}>
          <button type="button" onClick={() => setZoomed(!zoomed)}>{zoomed ? 'Ajustar' : 'Acercar'}</button>
          <button type="button" onClick={() => { setDevice(mobile ? 'desktop' : 'mobile'); setZoomed(false); }}>
            {mobile ? 'Escritorio' : 'Móvil'}
          </button>
          <a href={original} target="_blank" rel="noopener noreferrer" aria-label="Abrir original en otra pestaña">Original</a>
          <button type="button" onClick={() => dialog.current?.close()}>Cerrar</button>
        </div>
        {device && (
          <div key={`${original}-${zoomed}`} className={styles.canvas} tabIndex={0}>
            <Image unoptimized src={original} alt={alt} width={mobile ? 390 : 1440} height={mobile ? 844 : 960} data-mobile={mobile} className={zoomed ? styles.zoomed : styles.fit} />
          </div>
        )}
      </dialog>
      <figcaption>
        <span aria-live="polite">{alt}{system !== 'aula' && ' Datos de ejemplo.'}</span>
        <a className="link-quiet" href={`${base}-completa.png`} onClick={enlarge} aria-haspopup="dialog">Ver página completa</a>
      </figcaption>
    </figure>
  );
}
