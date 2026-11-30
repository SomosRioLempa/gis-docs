import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import HomepageHero from '../components/HomepageHero';
import WaveDivider from '../components/WaveDivider';
import SectionHeading from '../components/SectionHeading';
import DocumentationGroups from '../components/DocumentationGroups';
import StatsBand from '../components/StatsBand';
import Testimonial from '../components/Testimonial';
import projects from '../data/projects';
import {useDocsIndex} from '../data/docsIndex';
import {homepageStats, homepageTestimonial} from '../data/homepage';
import styles from './index.module.css';

const DOCS_SECTION_ID = 'documentacion';

export default function Home(): ReactNode {
  // Registra el ancla para el verificador de enlaces de Docusaurus.
  useBrokenLinks().collectAnchor(DOCS_SECTION_ID);
  const {collections} = useDocsIndex();
  const featured = projects.find((project) => project.featured) ?? projects[0];

  const groups = projects.map((project) => ({
    project,
    // La página raíz de la colección ya está enlazada desde el título de la tarjeta.
    docs: (collections[project.id] ?? []).filter(
      (doc) => doc.permalink.replace(/\/$/, '') !== `/${project.routeBasePath}`,
    ),
  }));

  return (
    <Layout
      title="Portal de documentación geográfica"
      description="Guías y lineamientos geográficos del Programa Somos Río Lempa">
      <main>
        <HomepageHero
          eyebrow="Documentación geográfica del Programa Somos Río Lempa"
          title={
            <>
              Conocimiento geográfico que <em>fluye</em> y se comparte.
            </>
          }
          description="Punto de acceso público a guías, estándares y recursos para producir información territorial clara, consistente y reutilizable."
          primaryAction={{label: 'Ver documentación disponible', to: `#${DOCS_SECTION_ID}`}}
          secondaryAction={
            featured ? {label: `Abrir ${featured.title}`, to: `/${featured.routeBasePath}/`} : undefined
          }
          meta={[
            {
              value: projects.length,
              label: projects.length === 1 ? 'publicación disponible' : 'publicaciones disponibles',
            },
            {value: 'Acceso abierto', label: 'para equipos y socios en territorio'},
            
          ]}
        />

        <section id={DOCS_SECTION_ID} className={styles.documentation} aria-labelledby="documentacion-titulo">
          <WaveDivider placement="top" className={styles.heroWave} />
          <div className={`container ${styles.inner}`}>
            <SectionHeading
              id="documentacion-titulo"
              eyebrow="Explora la documentación"
              title={
                <>
                  Documentación <em>disponible</em>
                </>
              }
            />
            <DocumentationGroups groups={groups} />
          </div>
        </section>

        {homepageStats && <StatsBand {...homepageStats} />}
        {homepageTestimonial && <Testimonial {...homepageTestimonial} />}
      </main>
    </Layout>
  );
}
