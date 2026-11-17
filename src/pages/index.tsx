import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import ProjectCard from '../components/ProjectCard';
import projects from '../data/projects';
import styles from './index.module.css';

function MapaLempa(): ReactNode {
  return (
    <div className="cuencaCard">
      <div className="cuencaCard__title">
        CUENCA DEL RÍO LEMPA
      </div>

      <div className="cuencaCard__map">
        <img
          src="/img/cuenca-rio-lempa.svg"
          alt="Cuenca del río Lempa"
        />
      </div>
    </div>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout title="Portal de documentación geográfica" description="Guías y lineamientos geográficos del Programa Somos Río Lempa">
      <main>
        <header className={styles.hero}>
          <div className="container">
            <div className={styles.heroGrid}>
              <div className={styles.heroCopy}>
                <p className={styles.kicker}>Equipo MIRA - Programa Somos Río Lempa</p>
                <h1>Conocimiento geográfico que <em>fluye</em> y se comparte.</h1>
                <p className={styles.lead}>Punto de acceso público a guías, estándares y recursos para producir información territorial clara, consistente y reutilizable.</p>
                <div className={styles.actions}>
                  <a className="button button--primary button--lg" href="#documentacion">Ver documentación disponible</a>
                </div>
                <div className={styles.meta}>
                  <span><strong>{projects.length}</strong> {projects.length === 1 ? 'publicación disponible' : 'publicaciones disponibles'}</span>
                  <span><strong>Acceso abierto</strong> para equipos y socios en territorio</span>
                </div>
              </div>
              <div className={styles.heroVisual}>
                <div className={styles.mapCard}>                  
                  <MapaLempa />
                </div>
              </div>
            </div>
          </div>
        </header>

        <section className={styles.projects} id="documentacion">
          <div className="container">
            <div className={styles.sectionHead}>
              <div><h2>Documentación disponible</h2></div> 
            </div>
            <div className={styles.projectGrid}>{projects.map((project) => <ProjectCard key={project.id} project={project}/>)}</div>
          </div>
        </section>

        <section className={styles.principles}>
          <div className="container">
            <div className={styles.principleGrid}>
              
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
