import Link from 'next/link';
import { PageIntro, ContactClose } from '../PageLayout';
import ProductGallery from '../ProductGallery';
import { pageMetadata } from '../page-metadata';

export const metadata = pageMetadata('Aula: gestión académica e IA para formación', 'Gestión académica y preparación de materiales con fuentes institucionales, IA gobernada y revisión docente.', '/aula', 'ABN');

export default function AulaPage() {
  return (
    <>
      <PageIntro label="Aula · Formación" title="Cómo preparamos las clases en Aula">
        <p>En el Instituto Bíblico Apostólico formamos a personas que se preparan para el ministerio.</p>
        <p>En Aula, cada docente tiene a mano el programa de su curso y los documentos que necesita para preparar sus clases. Con esas fuentes, la IA puede ayudarle a redactar un primer borrador.</p>
        <Link href="/contacto" className="btn-primary mt-8">Consultar sobre Aula</Link>
      </PageIntro>
      <section className="page-container page-section" aria-label="Aula en uso">
        <ProductGallery system="aula" priority />
      </section>
      <section className="page-container" aria-label="Cómo se organiza el trabajo">
        <div className="editorial-grid">
          <article className="editorial-item">
            <h2 className="display section-title">El material de cada curso</h2>
            <p className="body-copy">Para preparar una clase de Dones Espirituales, por ejemplo, el docente puede revisar el borrador junto a los textos que la institución eligió para esa materia.</p>
          </article>
          <article className="editorial-item">
            <h2 className="display section-title">La revisión académica</h2>
            <p className="body-copy">La dirección puede ver qué materiales están en preparación, cuáles necesitan revisión y cuáles ya se aprobaron. Cada institución define quién los revisa y aprueba.</p>
          </article>
        </div>
        <Link href="/casos#iba" className="link-quiet mt-6 inline-block font-sans text-base">Conocer el caso del IBA</Link>
      </section>
      <ContactClose title="¿Cómo preparan las clases en tu institución?">Cuéntame qué parte les lleva más tiempo a tus docentes.</ContactClose>
    </>
  );
}
