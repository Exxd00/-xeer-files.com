import type { Metadata } from 'next';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';

export const metadata: Metadata = {
  title: 'Impressum',
  description: 'Anbieter und Kontakt für xeer-files.com.',
  alternates: { canonical: '/impressum' },
};

export default function ImpressumPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main lang="de" dir="ltr" className="flex-1 pt-16">
        <div className="section page-container">
          <div className="max-w-3xl mx-auto">
            <h1 className="heading-1 mb-4">Impressum</h1>
            <p className="text-muted-foreground mb-8">Angaben gemäß § 5 DDG</p>

            <h2 className="text-xl font-semibold mb-2">Anbieter</h2>
            <address className="not-italic mb-8">
              Emad eddin Alzaim<br />
              Einsteinring 12<br />
              90453 Nürnberg<br />
              Deutschland
            </address>

            <h2 className="text-xl font-semibold mb-2">Kontakt</h2>
            <p>
              E-Mail: <a className="underline" href="mailto:info@ixa-leads.de">info@ixa-leads.de</a>
              <br />
              Telefon: <a className="underline" href="tel:+491629155408">+49 162 9155408</a>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
