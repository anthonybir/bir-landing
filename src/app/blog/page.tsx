import Image from 'next/image';
import Link from 'next/link';
import { getAllPosts } from '@/blog/posts';
import { PageIntro } from '../PageLayout';
import { pageMetadata } from '../page-metadata';

export const metadata = pageMetadata('Notas sobre gestión, sistemas e IA', 'Aquí comparto lo que aprendo al dirigir el colegio, llevar la tesorería y desarrollar nuestros sistemas.', '/blog');

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <PageIntro label="Blog" title="Notas de mi trabajo.">
        <p>Aquí comparto lo que voy aprendiendo al dirigir el colegio, llevar la tesorería y desarrollar nuestros sistemas.</p>
      </PageIntro>
      {/* Posts */}
      <section className="page-container page-section" aria-label="Publicaciones">
        <div className="journal-list">
          {posts.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="journal-entry"
              aria-labelledby={`post-${p.slug}`}
            >
              <Image src={p.lead.src} alt={p.lead.alt} width={p.leadSize.width} height={p.leadSize.height} className="journal-entry-image" sizes="(min-width: 1264px) 640px, (min-width: 900px) 55vw, 100vw" />
              <div className="min-w-0">
                <p className="label-caps">{p.tag}</p>
                <h2 id={`post-${p.slug}`} className="text-gray-900">{p.title}</h2>
                <p className="body-copy mt-3">
                  {p.description}
                </p>
                <div className="mt-auto flex flex-wrap items-center gap-2 pt-6 font-sans text-xs text-gray-600">
                  <time dateTime={p.dateISO}>{p.dateLabel}</time>
                  <span aria-hidden>·</span>
                  <span>{p.readingLabel}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
