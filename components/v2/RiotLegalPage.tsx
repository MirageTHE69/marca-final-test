import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import RiotFooter from '@/components/v2/RiotFooter';
import RiotNav from '@/components/v2/RiotNav';
import { getSettings } from '@/lib/cms';
import { LEGAL_PAGES, legalPage } from '@/lib/legal';

export const legalMetadata = (slug: string): Metadata => {
  const page = legalPage(slug);
  if (!page) return {};
  return {
    title: `${page.title} — Marca Creatives`,
    description: page.description,
    alternates: { canonical: `/${page.slug}` },
  };
};

/** One legal page: a header with tabs to the others, the text, and how to reach us. */
export default async function RiotLegalPage({ slug }: { slug: string }) {
  const page = legalPage(slug);
  if (!page) notFound();
  const site = await getSettings();

  return (
    <main className="riot">
      <RiotNav />

      <header className="riot-yellow riot-legal__head">
        <div className="riot-legal__wrap">
          <span className="riot-kicker">Legal</span>
          <h1 className="riot-display riot-legal__title">{page.title}</h1>
          <p className="riot-legal__updated">Last updated: {page.updated}</p>
          <nav className="riot-legal__tabs" aria-label="Legal pages">
            {LEGAL_PAGES.map((p) => (
              <Link key={p.slug} href={`/${p.slug}`} className={`riot-chip${p.slug === page.slug ? ' is-on' : ''}`} aria-current={p.slug === page.slug ? 'page' : undefined}>
                {p.title}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <section className="riot-cream riot-legal__body">
        <article className="riot-prose riot-legal__text">
          {page.blocks.map((b, i) =>
            'h' in b ? (
              <h2 key={i}>{b.h}</h2>
            ) : 'ul' in b ? (
              <ul key={i}>
                {b.ul.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ul>
            ) : (
              <p key={i}>{b.p}</p>
            ),
          )}
        </article>

        <aside className="riot-card riot-legal__contact" aria-label="Contact">
          <span className="riot-kicker">Questions about this policy?</span>
          <span className="riot-display" style={{ fontSize: 'clamp(24px,2.4vw,32px)' }}>Contact Marca Creatives</span>
          <dl>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={`tel:${site.phoneLink}`}>{site.phone}</a>
              </dd>
            </div>
            {(site.addressLine1 || site.addressLine2) && (
              <div>
                <dt>Address</dt>
                <dd>
                  {site.addressLine1}
                  {site.addressLine1 && site.addressLine2 && <br />}
                  {site.addressLine2}
                </dd>
              </div>
            )}
            <div>
              <dt>Website</dt>
              <dd>
                <a href="https://www.marcacreative.com">www.marcacreative.com</a>
              </dd>
            </div>
          </dl>
        </aside>
      </section>

      <RiotFooter />
    </main>
  );
}
