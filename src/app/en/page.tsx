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

const scope = [
  'Review of your US-origin apostilled documents for completeness and fit for Migraciones requirements.',
  'Certified Spanish translations where required, coordinated with a Paraguayan certified translator.',
  'Notarized copies at a Paraguayan escribanía for every original submitted to Migraciones.',
  'We accompany you to Interpol in Asunción and help with the Paraguayan police background certificate.',
  'Preparation and filing of the sworn declarations required by Migraciones.',
  'Submission and follow-up of your Temporary Residency application until resolution.',
  'Updates in English or Spanish throughout the process.',
] as const;

const phases = [
  {
    title: 'Before you travel',
    desc: 'We tell you which documents to order in the US, including FBI background checks, vital records and apostilles. We review them before you ship them.',
  },
  {
    title: 'Once you’re here',
    desc: 'We meet to check your documents and schedule your appointments. We arrange translations and notarizations and go with you to your local appointments.',
  },
  {
    title: 'While you wait',
    desc: 'We file your application with the Dirección Nacional de Migraciones and keep you updated in English. Migraciones makes the final decision.',
  },
] as const;

const pricing = [
  'Itemized quotes in USD: government fees, translations, notarizations and our professional fee, each on its own line.',
  'Each quote states the Banco Central del Paraguay reference exchange rate used.',
  'You pay in stages as we complete the work.',
  'Government fees are charged at cost, with documentation. We discuss any change to the estimate before you commit.',
] as const;

export default function RelocationPage() {
  return (
    <div lang="en">
      <PageIntro label="ABN · Lambaré, Paraguay · Relocation services" title="Moving to Paraguay?">
        <p>I’m Anthony Bir. I was born in the United States and live in Lambaré, Paraguay. I’ve been through the residency process myself.</p>
        <p>I run a school here and work with local institutions every day. My team at ABN and I help families apply for temporary residency in Paraguay. We walk you through the paperwork in English.</p>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <a href="#contact" className="btn-primary">Tell me about your move</a>
          <a href={WHATSAPP_EN_URL} target="_blank" rel="noopener noreferrer" className="link-quiet">Chat on WhatsApp</a>
        </div>
      </PageIntro>

      {/* Scope */}
      <section className="page-container page-section" aria-label="What we handle">
        <p className="label-caps mb-10">What we handle</p>
        <ul className="grid max-w-4xl gap-x-12 gap-y-5 md:grid-cols-2">
          {scope.map((s) => (
            <li key={s} className="flex gap-3 font-sans text-base leading-relaxed text-gray-900">
              <span className="mt-2.5 h-1 w-4 shrink-0 bg-gray-300" aria-hidden />
              {s}
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-2xl font-sans text-base text-gray-600">
          US-origin items (FBI summaries, apostilles, couriers, travel) stay
          under your control and are never marked up by us. We tell you exactly
          what to order and when.
        </p>
      </section>

      {/* Process */}
      <section className="page-container page-section" aria-label="How it works">
        <p className="label-caps mb-10">How it works</p>
        <div className="grid gap-10 md:grid-cols-3">
          {phases.map((p) => (
            <article key={p.title} className="min-w-0">
              <h2 className="font-sans text-base font-semibold text-gray-900">{p.title}</h2>
              <p className="mt-3 font-sans text-base leading-relaxed text-gray-600">{p.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="page-container page-section" aria-label="Requirements and timing">
        <p className="body-copy">We confirm the document list and a working schedule after reviewing your situation. Requirements depend on the application, and processing times are set by the authorities.</p>
        <a href="https://migraciones.gov.py/residencia-temporal/" target="_blank" rel="noopener noreferrer" className="link-quiet mt-5 inline-block font-sans text-base">Official temporary residency requirements (Spanish)</a>
      </section>

      {/* Pricing principles */}
      <section className="page-container page-section" aria-label="Pricing">
        <div className="max-w-2xl">
          <p className="label-caps mb-6">How we price</p>
          <ul className="space-y-4">
            {pricing.map((p) => (
              <li key={p} className="font-sans text-base leading-relaxed text-gray-600">
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="teal-band mb-16 md:mb-20" aria-labelledby="scope-title">
        <div className="page-container grid gap-8 py-16 md:grid-cols-2 md:py-20">
          <h2 className="display section-title" id="scope-title">What you’ll get in writing</h2>
          <p className="font-sans text-base leading-relaxed text-brand-cream">
            We’ll send you an itemized quote and spell out what we’ll handle and what you’ll need to do. Our team coordinates the administrative and legal work in Paraguay.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="page-container page-section" aria-label="Contact">
        <div className="py-4">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-lg">
              <h2 className="display section-title">Tell me about your family.</h2>
              <p className="mt-3 font-sans text-base text-gray-600">
                Let me know who’s moving with you and when you plan to arrive. Please include the number of adults and children. We reply within 48 business hours to confirm the information
                needed for an itemized quote.
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-start gap-4">
              <a href="mailto:anthony@bir.com.py?subject=Paraguay%20residency%20inquiry" className="btn-primary">
                Email anthony@bir.com.py
              </a>
              <a
                href={WHATSAPP_EN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="link-quiet font-sans text-base"
              >
                Or chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
