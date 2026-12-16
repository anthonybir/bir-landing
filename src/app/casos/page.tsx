import Link from 'next/link';
import { PageIntro, ContactClose } from '../PageLayout';
import ProductGallery from '../ProductGallery';
import { pageMetadata } from '../page-metadata';

export const metadata = pageMetadata('Casos de sistemas de gestión e IA en Paraguay', 'AENA, IPU Paraguay e IBA: problemas de gestión, cambios concretos y sistemas construidos para cada operación.', '/casos', 'ABN');

const cases = [
  {
    id: 'aena',
    inst: 'AENA',
    sector: 'Educación · Asociación Educativa Nuevas Alturas',
    antes:
      'Cuando asumí la presidencia del Consejo en 2020, llevábamos los registros en papel. En plena pandemia, con una morosidad del 70 %, el colegio corría el riesgo de cerrar.',
    ahora:
      'Tenemos unos 300 alumnos. Desde 2024 usamos el sistema para planificar las clases, preparar las libretas y mantener informadas a las familias a través del portal de padres.',
    kpi: { num: '70% → 2,9%', label: 'Morosidad en tres años de dirección directa' },
    system: 'aena',
  },
  {
    id: 'ipu-paraguay',
    inst: 'IPU Paraguay',
    sector: 'Tesorería · Iglesia Pentecostal Unida del Paraguay',
    antes:
      'Cada congregación llevaba su propia hoja de cálculo. Faltaba una forma de reunir los registros y seguir los movimientos.',
    ahora:
      'Desde 2024 llevamos la contabilidad por partida doble en un mismo sistema. Hoy podemos revisar los movimientos de cada sede y cerrar el mes en un día para unas 30 iglesias.',
    kpi: { num: '1 día', label: 'Cierre mensual consolidado' },
    system: 'ipu',
  },
  {
    id: 'iba',
    inst: 'IBA',
    sector: 'Editorial · Instituto Bíblico Apostólico',
    antes:
      'Cada docente preparaba sus clases con su propio material.',
    ahora:
      'Ahora compartimos un marco curricular y editorial. En Aula, los docentes consultan las fuentes de cada curso y preparan los materiales para su revisión.',
    label: 'Un programa común para la formación pastoral',
    system: 'aula',
  },
] as const;

export default function CasosPage() {
  return (
    <>
      <PageIntro label="Casos" title="Los sistemas que usamos">
        <p>En el colegio, en la tesorería de la iglesia y en la formación pastoral hemos tenido que resolver problemas distintos. Aquí puedes ver cómo trabajábamos antes y qué usamos hoy.</p>
      </PageIntro>
      <section className="page-container" aria-label="Casos de trabajo">
        {cases.map((item, index) => (
          <article className="case-study" id={item.id} key={item.id} aria-labelledby={`${item.id}-title`}>
            <div className="case-overview">
              <div>
                <p className="label-caps case-index">0{index + 1} · {item.sector}</p>
                <h2 className="case-name" id={`${item.id}-title`}>{item.inst}</h2>
                <p className="case-result">
                  {'kpi' in item ? <><strong>{item.kpi.num}</strong><br />{item.kpi.label}</> : item.label}
                </p>
                {item.system === 'aula' && <Link href="/aula" className="link-quiet mt-6 inline-block">Conocer Aula ↗</Link>}
              </div>
              <dl className="case-story">
                <div><dt className="label-caps">El punto de partida</dt><dd>{item.antes}</dd></div>
                <div><dt className="label-caps">Qué cambió</dt><dd>{item.ahora}</dd></div>
              </dl>
            </div>
            <ProductGallery system={item.system} priority={index === 0} />
          </article>
        ))}
      </section>
      <ContactClose title="¿Te pasa algo parecido?">Cuéntame cómo lo estás resolviendo en tu organización.</ContactClose>
    </>
  );
}
