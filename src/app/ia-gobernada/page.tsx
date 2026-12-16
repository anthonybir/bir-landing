import Link from 'next/link';
import { pageMetadata } from '../page-metadata';

export const metadata = pageMetadata('Cómo usamos la IA', 'Te cuento cómo usamos la IA en la tesorería de IPU Paraguay y qué reviso antes de registrar un gasto.', '/ia-gobernada', 'ABN');

export default function IaGobernadaPage() {
  return (
    <article className="article-shell">
      <h1 className="display display-hero">Cómo usamos la IA</h1>
      <div className="article mt-8">
        <p>Cuando incorporamos la IA a la tesorería de IPU Paraguay, tuvimos que decidir algo muy concreto. ¿Quién registra el gasto?</p>
        <p>La IA me sugiere una cuenta del catálogo. Yo reviso la sugerencia, la corrijo si hace falta y confirmo el registro.</p>
        <p>También importa quién hace la consulta. Si un tesorero solo tiene acceso a las cuentas de su congregación, la IA debe respetar ese mismo límite.</p>
        <h2 id="ejemplos">En el colegio</h2>
        <p>En Nuevas Alturas puedo preguntar cuánto hemos cobrado este mes. Para saber si la respuesta es correcta, la comparo con los registros del colegio.</p>
        <p>Si tuviera que empezar en otra organización, elegiría una tarea que el equipo ya conoce bien. Así podemos comprobar si la IA nos ahorra tiempo y en qué se equivoca.</p>
      </div>
      <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
        <Link href="/casos" className="link-quiet">Ver los sistemas que usamos</Link>
        <Link href="/servicios" className="link-quiet">Cómo trabajamos en ABN</Link>
      </div>
    </article>
  );
}
