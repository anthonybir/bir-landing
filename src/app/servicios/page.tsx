import Link from 'next/link';
import JsonLd from '../JsonLd';
import { absoluteUrl, ABN_ORGANIZATION } from '../site-information';
import { PageIntro, ContactClose } from '../PageLayout';
import { pageMetadata } from '../page-metadata';

export const metadata = pageMetadata('Sistemas de gestión e IA en Paraguay', 'En ABN conectamos procesos y datos en sistemas propios, con IA y revisión humana. Diagnóstico, implementación por etapas y acompañamiento en Paraguay.', '/servicios', 'ABN');

const modes = [
  {
    num: '01',
    title: 'Diagnóstico',
    plazo: '2 a 4 semanas',
    intro: 'Nos sentamos con tu equipo para entender cómo trabaja, qué dificultades tiene y qué necesita resolver primero.',
    desc: 'Al terminar, tendrás un diagnóstico con los riesgos identificados y un plan de trabajo con prioridades y responsables.',
  },
  {
    num: '02',
    title: 'Desarrollo e implementación',
    plazo: '3 a 6 meses',
    intro: 'Empezamos por una necesidad concreta, como gestionar los cobros de un colegio o consolidar los informes de varias sedes.',
    desc: 'Desarrollamos el sistema por etapas, definimos los permisos y capacitamos al equipo. A medida que lo utilizan, vamos ajustando lo que haga falta.',
  },
  {
    num: '03',
    title: 'Acompañamiento a la dirección',
    plazo: 'Continuo',
    intro: 'A veces, para resolver un problema hay que revisar una política de cobros o cambiar la forma de aprobar un gasto.',
    desc: 'Trabajamos con la dirección en esas decisiones, con apoyo financiero, legal o pedagógico según la necesidad.',
  },
] as const;

const sectors = [
  {
    title: 'Educación',
    desc: 'Planificación docente, libreta digital, comunicación con las familias y gestión de cobros.',
  },
  {
    title: 'Organizaciones eclesiásticas',
    desc: 'Contabilidad por partida doble, informes por sede y cierres mensuales para una red de unas 30 iglesias.',
  },
] as const;

export default function ServiciosPage() {
  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': absoluteUrl('/servicios#service'),
        url: absoluteUrl('/servicios'),
        name: 'Sistemas de gestión e inteligencia artificial para organizaciones',
        serviceType: 'Diagnóstico, implementación de sistemas y acompañamiento',
        provider: ABN_ORGANIZATION,
        areaServed: { '@type': 'Country', name: 'Paraguay' },
      }} />
      <PageIntro label="ABN · Servicios" title="Sistemas de gestión para organizaciones en Paraguay.">
        <p>Dirijo un colegio y llevo la tesorería de una red de iglesias. Muchos de los sistemas que construyo nacieron de problemas que necesitaba resolver en mi propio trabajo.</p>
        <p>En ABN ayudamos a otras organizaciones a ordenar su información y desarrollar sistemas propios para el trabajo diario.</p>
      </PageIntro>
      <section className="page-container page-section" aria-labelledby="methods-title">
        <h2 id="methods-title" className="label-caps mb-8">Cómo trabajamos</h2>
        {modes.map(mode => (
          <article key={mode.num} className="method-row">
            <div>
              <p className="label-caps">{mode.num} · {mode.plazo}</p>
              <h3>{mode.title}</h3>
            </div>
            <div>
              <p className="body-copy">{mode.intro}</p>
              <p className="body-copy mt-4">{mode.desc}</p>
            </div>
          </article>
        ))}
        <p className="body-copy mt-8">Los plazos son orientativos. Acordamos el alcance y el calendario después del diagnóstico.</p>
      </section>
      <section className="teal-band" aria-labelledby="working-agreement">
        <div className="page-container py-16 md:py-20 grid gap-8 md:grid-cols-2">
          <h2 className="display section-title" id="working-agreement">Qué necesitamos de tu parte</h2>
          <p className="font-sans text-base leading-relaxed text-brand-cream">
            Que la dirección participe, que podamos revisar la información necesaria y que el equipo esté dispuesto a cambiar algunas formas de trabajar.
          </p>
        </div>
      </section>
      <section className="page-container pt-16 md:pt-20" aria-label="Nuestra experiencia">
        <p className="label-caps mb-8">Nuestra experiencia</p>
        <div className="editorial-grid">{sectors.map(sector => <article key={sector.title}><h2 className="font-sans text-base font-semibold">{sector.title}</h2><p className="body-copy mt-3">{sector.desc}</p></article>)}</div>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4 font-sans text-base">
          <Link href="/casos" className="link-quiet">Ver nuestros casos ↗</Link>
          <Link href="/nosotros" className="link-quiet">Conocer al equipo de ABN ↗</Link>
          <Link href="/ia-gobernada" className="link-quiet">Cómo usamos la inteligencia artificial ↗</Link>
        </div>
      </section>
      <ContactClose title="Cuéntame qué necesitas resolver.">Aunque todavía no tengas claro qué sistema necesitas, podemos empezar por ahí.</ContactClose>
    </>
  );
}
