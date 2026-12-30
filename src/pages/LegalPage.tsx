import Footer from '../components/Footer';
import Header from '../components/Header';
import FloatingWhatsAppButton from '../components/FloatingWhatsAppButton';
import { LegalPageData } from '../data/legal';

function LegalPage({ page }: { page: LegalPageData }): JSX.Element {
  return (
    <div className="app-shell">
      {/* Esta página não tem formulário: o botão leva ao da página inicial. */}
      <Header contactHref="/#contato" />
      <main>
        <section className="service-hero" id="inicio">
          <div className="container">
            <nav className="breadcrumb" aria-label="Você está em">
              <a href="/">Início</a>
              <span aria-hidden="true">›</span>
              <span aria-current="page">{page.name}</span>
            </nav>
            <h1>{page.name}</h1>
            <p className="service-hero__intro">{page.intro}</p>
            <p className="legal-updated">Atualizado em {page.updatedAt}</p>
          </div>
        </section>

        <section className="section">
          <div className="container legal-content">
            {page.sections.map((section) => (
              <section key={section.title}>
                <h2>{section.title}</h2>
                {section.body}
              </section>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}

export default LegalPage;
