import { pageMetadata } from '../page-metadata';
import ContactForm from './ContactForm';
import { WHATSAPP_URL } from '../WhatsAppFloat';

export const metadata = pageMetadata('Escríbeme', 'Cuéntame en qué puedo ayudarte. También puedes escribirme por correo o WhatsApp.', '/contacto');

export default function ContactoPage() {
  return (
    <section className="page-container page-intro">
      <h1 className="display display-hero">
        Escríbeme.
      </h1>
      <div className="mt-10 grid gap-12 md:grid-cols-[1.4fr_1fr] md:gap-16">
        <ContactForm />

        <aside className="md:pt-2" aria-label="Otras vías de contacto">
          <p className="font-sans text-base">
            <a href="mailto:anthony@bir.com.py" className="link-quiet">
              anthony@bir.com.py
            </a>
          </p>
          <p className="mt-3 font-sans text-base">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="link-quiet"
            >
              WhatsApp +595 994 790 348
            </a>
          </p>
        </aside>
      </div>
    </section>
  );
}
