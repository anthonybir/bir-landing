import type { Metadata } from 'next';
import { PageIntro } from '../PageLayout';
import { WHATSAPP_EN_URL } from '../WhatsAppFloat';

export const metadata: Metadata = {
  title: {
    absolute: 'Paraguay Residency & Relocation Services | ABN · Agencia Bir Núñez',
  },
  description:
    'Paraguay temporary residency for English-speaking families, including translations, notarizations, Interpol and Migraciones filing.',
  alternates: {
    canonical: '/en',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Paraguay Residency & Relocation Services | ABN',
    description: 'Local residency support for English-speaking families in Paraguay.',
    images: '/en/opengraph-image',
  },
  openGraph: {
    title: 'Paraguay Residency & Relocation Services | ABN · Agencia Bir Núñez',
    description:
      'Paraguay temporary residency for English-speaking families, including translations, notarizations, Interpol and Migraciones filing.',
    url: '/en',
    locale: 'en_US',
    type: 'website',
    images: '/en/opengraph-image',
  },
};

export default function RelocationPage() {
  return (
    <div lang="en">
      <PageIntro label="ABN · Lambaré, Paraguay · Relocation services" title="Moving to Paraguay?">
        <p>I’m Anthony Bir. I was born in the United States and live in Lambaré, Paraguay. I’ve been through the residency process myself.</p>
        <p>I run a school here. My team at ABN and I help families apply for temporary residency and explain each step in English.</p>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <a href="#contact" className="btn-primary">Tell me about your move</a>
          <a href={WHATSAPP_EN_URL} target="_blank" rel="noopener noreferrer" className="link-quiet">Chat on WhatsApp</a>
        </div>
      </PageIntro>

      <section className="page-container page-section">
        <div className="editorial-grid">
          <div>
            <h2 className="display section-title">What do I need before I travel?</h2>
            <div className="body-copy mt-5 space-y-4">
              <p>What you need depends on your family’s situation. We’ll confirm your document list and outline a schedule.</p>
              <p>We’ll tell you when to order FBI background checks, vital records and apostilles. We check your documents against Migraciones requirements before you ship them.</p>
              <p>You arrange your US documents, shipping and travel. We don’t mark up those costs.</p>
            </div>
            <a href="https://migraciones.gov.py/residencia-temporal/" target="_blank" rel="noopener noreferrer" className="link-quiet mt-5 inline-block">Official requirements in Spanish</a>
          </div>
          <div>
            <h2 className="display section-title">What will ABN handle in Paraguay?</h2>
            <div className="body-copy mt-5 space-y-4">
              <p>We’ll meet to check your paperwork. We book appointments and go with you, including to Interpol in Asunción. We also help you get your Paraguayan police background certificate.</p>
              <p>We arrange certified Spanish translations in Paraguay when needed. A local escribanía notarizes a copy of each original you submit.</p>
              <p>We prepare and file your sworn declarations and application. Migraciones sets the timeline and decides. We keep you updated in English or Spanish until then.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="teal-band">
        <div className="page-container grid gap-6 py-12 md:grid-cols-2 md:py-16">
          <h2 className="display section-title">How much will it cost?</h2>
          <div className="space-y-4 font-sans text-base leading-relaxed text-brand-cream">
            <p>We’ll send you an itemized quote in US dollars. It lists our fee, translations, notarizations and government fees, along with the Banco Central del Paraguay reference rate.</p>
            <p>We put in writing which legal and administrative tasks we handle and what you’ll need to do.</p>
            <p>You pay in stages. We document government fees and charge them at cost. We discuss any changes before you commit.</p>
          </div>
        </div>
      </section>

      <section id="contact" className="page-container contact-close">
        <div>
          <h2 className="display section-title">How do I get started?</h2>
          <p className="body-copy mt-5">Tell me when you plan to arrive and how many adults and children are moving. We’ll reply within 48 business hours to confirm what we need for your quote.</p>
        </div>
        <div className="flex shrink-0 flex-col items-start gap-4">
          <a href="mailto:anthony@bir.com.py?subject=Paraguay%20residency%20inquiry" className="btn-primary">
            Email anthony@bir.com.py
          </a>
          <a href={WHATSAPP_EN_URL} target="_blank" rel="noopener noreferrer" className="link-quiet">Or chat on WhatsApp</a>
        </div>
      </section>
    </div>
  );
}
