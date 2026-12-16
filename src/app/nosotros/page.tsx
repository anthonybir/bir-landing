import Link from 'next/link';
import JsonLd from '../JsonLd';
import { ABN_ORGANIZATION } from '../site-information';
import { PageIntro, ContactClose } from '../PageLayout';
import { pageMetadata } from '../page-metadata';

export const metadata = pageMetadata('Equipo de sistemas e IA en Paraguay', 'Dirección, sistemas, pedagogía, derecho y finanzas. Un equipo con experiencia directa en las operaciones que presenta como casos.', '/nosotros', 'ABN');

const team = [
  { name: 'Anthony Bir', area: 'Dirección y sistemas', text: 'Presido el Consejo Administrativo de AENA y llevo la tesorería de IPU Paraguay. También desarrollo los sistemas que usamos en ambas organizaciones.' },
  { name: 'Diana', area: 'Pedagogía', text: 'Dirige el trabajo pedagógico de AENA y el marco curricular MEAA 3.0. Con ella definimos cómo ayudar a los docentes a planificar sus clases y evaluar a sus alumnos.' },
  { name: 'Danae', area: 'Derecho', text: 'Revisa los contratos y las responsabilidades legales de cada proyecto, incluidas las exigencias del MEC cuando trabajamos con colegios.' },
  { name: 'Stephanie', area: 'Finanzas', text: 'Trabaja en gestión financiera y cobros. Participó en el trabajo que permitió reducir la morosidad de AENA del 70 % al 2,9 % en tres años.' },
] as const;

export default function NosotrosPage() {
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', ...ABN_ORGANIZATION }} />
      <PageIntro label="ABN · Equipo" title="Quiénes somos">
        <p>Cuando desarrollamos el sistema del colegio, tuvimos que entender cómo prepara una clase un docente y cómo se lleva el control de las cuotas. También había que cumplir con las exigencias del MEC.</p>
        <p>En ABN cada uno de nosotros se ocupa de una parte de ese trabajo.</p>
      </PageIntro>
      <section className="page-container" aria-label="Equipo">
        <div className="editorial-grid">{team.map(person => <article key={person.name} className="editorial-item"><p className="label-caps">{person.area}</p><h2 className="display section-title">{person.name}</h2><p className="body-copy">{person.text}</p></article>)}</div>
        <Link href="/casos" className="link-quiet mt-8 inline-block">Conoce nuestro trabajo ↗</Link>
      </section>
      <ContactClose title="Hablemos de tu organización.">Cuéntame dónde necesita ayuda tu equipo.</ContactClose>
    </>
  );
}
