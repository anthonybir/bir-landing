import Link from 'next/link';
import JsonLd from '../JsonLd';
import { pageMetadata } from '../page-metadata';
import { absoluteUrl, PERSON_ID } from '../site-information';

export const metadata = pageMetadata(
  'Mi historia',
  'La trayectoria de Anthony Bir: ventas de exportación, proyectos internacionales, logística, dirección educativa, tesorería y sistemas.',
  '/historia',
);

export default function HistoriaPage() {
  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        '@id': absoluteUrl('/historia#profile'),
        url: absoluteUrl('/historia'),
        name: 'La trayectoria de Anthony Bir',
        mainEntity: { '@type': 'Person', '@id': PERSON_ID, name: 'Anthony Bir', url: absoluteUrl('/historia') },
      }} />
      <article className="article-shell">
        <h1 className="display display-hero">Un poco de mi historia</h1>
        <div className="article mt-8">
          <p>Empecé en ventas de exportación en HJ Heinz. Después coordiné proyectos internacionales en Thermo Fisher Scientific. De 2012 a 2019 dirigí mi propia empresa de logística.</p>
          <p>En 2020 asumí la presidencia del Consejo Administrativo de Nuevas Alturas. Estábamos en plena pandemia y el colegio corría el riesgo de cerrar. En tres años logramos reducir la morosidad del 70 % al 2,9 %.</p>
          <h2 id="actualidad-title">Lo que hago hoy</h2>
          <p>Sigo al frente del Consejo Administrativo del colegio, donde tenemos unos 300 alumnos. También llevo la tesorería de IPU Paraguay, una red de unas 30 iglesias.</p>
          <p>En el colegio necesito saber qué familias tienen cuotas pendientes. En la tesorería, cada mes tenemos que reunir las cuentas de todas las congregaciones.</p>
          <h2 id="abn-title">Cómo nació ABN</h2>
          <p>Fundé Agencia Bir Núñez para poner esa experiencia al servicio de otras organizaciones en Paraguay.</p>
        </div>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
          <Link href="/nosotros" className="link-quiet">Conoce al equipo</Link>
          <Link href="/servicios" className="link-quiet">Conoce los servicios de ABN</Link>
        </div>
      </article>
    </>
  );
}
