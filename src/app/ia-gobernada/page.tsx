import { PageIntro, ContactClose } from '../PageLayout';
import { pageMetadata } from '../page-metadata';
import Link from 'next/link';

export const metadata = pageMetadata('Inteligencia artificial para organizaciones en Paraguay', 'Integra IA en los procesos de tu organización con fuentes propias, permisos y revisión humana. Conoce los usos de ABN en gestión, tesorería y formación.', '/ia-gobernada', 'ABN');

const examples = [
  {
    title: 'AENA · Dirección escolar',
    text: 'Si quiero saber cuánto hemos cobrado este mes, puedo consultarlo en lenguaje natural. La respuesta debe coincidir con los registros del colegio y respetar mis permisos de acceso.',
  },
  {
    title: 'IPU Paraguay · Tesorería',
    text: 'La IA sugiere una categoría del catálogo de cuentas para cada movimiento. El tesorero la revisa, la corrige si hace falta y confirma el registro.',
  },
  {
    title: 'Aula · Formación',
    text: 'El docente puede preparar un borrador a partir de los documentos de su curso. El material pasa por la revisión académica correspondiente antes de publicarse.',
  },
] as const;

export default function IaGobernadaPage() {
  return (
    <>
      <PageIntro label="ABN · Inteligencia artificial" title="Cómo usamos la inteligencia artificial.">
        <p>Cuando incorporamos IA al sistema de tesorería de IPU Paraguay, tuvimos que decidir hasta dónde podía intervenir.</p>
        <p>Que la IA sugiera cómo clasificar un gasto me parece útil. Que lo registre en la contabilidad sin que el tesorero lo revise es otra cosa.</p>
        <p>Ese mismo criterio aplicamos en los sistemas que construimos en ABN.</p>
      </PageIntro>
      <section id="ejemplos" className="page-container page-section" aria-labelledby="examples-title">
        <h2 id="examples-title" className="display section-title">Algunos ejemplos</h2>
        <div className="mt-12 grid gap-12 lg:grid-cols-3">
          {examples.map(example => (
            <article key={example.title}>
              <h3 className="font-sans text-base font-semibold">{example.title}</h3>
              <p className="body-copy mt-4">{example.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="teal-band" aria-labelledby="rules-title">
        <div className="page-container grid gap-8 py-16 md:py-20 md:grid-cols-2">
          <h2 id="rules-title" className="display section-title">Quién decide qué puede hacer la IA</h2>
          <div className="space-y-4 font-sans text-base leading-relaxed text-brand-cream">
            <p>En cada organización definimos qué información puede consultar la IA, qué tareas puede realizar y quién aprueba el resultado.</p>
            <p>También conservamos las distintas versiones de las instrucciones que recibe para poder evaluar y corregir su funcionamiento.</p>
            <p>Si una persona solo tiene acceso a los datos de su sede, la IA debe respetar ese mismo límite.</p>
          </div>
        </div>
      </section>
      <section className="page-container pt-16 md:pt-20">
        <h2 className="display section-title">Por dónde empezaría</h2>
        <p className="body-copy mt-5 max-w-2xl">
          Elegiría una tarea que tu equipo conoce bien y cuyo resultado puede comprobar. Así podemos evaluar cuánto tiempo ahorra, dónde se equivoca y si vale la pena incorporarla.
        </p>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4 font-sans text-base">
          <Link href="/servicios" className="link-quiet">Cómo desarrollamos los sistemas ↗</Link>
          <Link href="/casos" className="link-quiet">Ver nuestros casos ↗</Link>
        </div>
      </section>
      <ContactClose title="¿Qué tarea tienes en mente?">Cuéntame cómo la hacen hoy y qué te gustaría mejorar.</ContactClose>
    </>
  );
}
