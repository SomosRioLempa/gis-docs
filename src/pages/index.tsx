import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import ProjectCard from '../components/ProjectCard';
import projects from '../data/projects';
import styles from './index.module.css';

function ContourMap(): ReactNode {
  return (
    <svg className={styles.contours} viewBox="0 0 800 560" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M30 420C140 330 140 500 270 390s170 30 250-75 150 5 250-70"/>
        <path d="M-20 350C95 275 160 430 265 320s190 25 270-85 170 25 285-75"/>
        <path d="M15 275c105-55 170 65 255-15s175 10 250-65 170 25 270-55"/>
        <path d="M70 205c120-80 170 50 265-35s175 0 250-55 125 0 205-45"/>
        <path d="M150 525c80-80 155 5 230-70s185-5 250-75 110-35 170-95"/>
      </g>
      <g fill="currentColor"><circle cx="270" cy="390" r="6"/><circle cx="520" cy="315" r="6"/><circle cx="335" cy="170" r="6"/></g>
    </svg>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout title="Portal de documentación geográfica" description="Guías y lineamientos geográficos del Programa Somos Río Lempa">
      <main>
        <header className={styles.hero}>
          <ContourMap />
          <div className="container">
            <div className={styles.heroGrid}>
              <div className={styles.heroCopy}>
                <p className={styles.kicker}>Programa Somos Río Lempa · Equipo MIRA</p>
                <h1>Conocimiento geográfico que <em>fluye</em> y se comparte.</h1>
                <p className={styles.lead}>Un punto de acceso público a guías, estándares y recursos para producir información territorial clara, consistente y reutilizable.</p>
                <div className={styles.actions}>
                  <Link className="button button--primary button--lg" to="/guia-cartografica/">Explorar la guía</Link>
                  <a className="button button--outline button--lg" href="#documentacion">Ver documentación</a>
                </div>
                <div className={styles.meta}>
                  <span><strong>{projects.length}</strong> {projects.length === 1 ? 'publicación disponible' : 'publicaciones disponibles'}</span>
                  <span><strong>Acceso abierto</strong> para equipos y socios</span>
                </div>
              </div>
              <div className={styles.heroVisual}>
                <div className={styles.mapCard}>
                  <span className={styles.mapLabel}>Cuenca del río Lempa</span>
                  <svg viewBox="0 0 520 390" role="img" aria-label="Representación abstracta de una cuenca hidrográfica">
                    <defs><linearGradient id="river" x1="0" x2="1"><stop stopColor="#149fda"/><stop offset="1" stopColor="#0c4e84"/></linearGradient></defs>
                    <path className={styles.land} d="M42 202c26-46 83-27 110-75 29-51 81-25 114-63 43-50 86-7 102 27 18 38 77 24 92 65 17 47-29 78-70 84-48 8-65 56-115 51-51-6-57-52-103-57-45-6-107 20-130-32z"/>
                    <path className={styles.river} d="M283 71c-31 48 12 64-24 99-32 30-6 56-42 87-26 22-21 49-15 69"/>
                    <path className={styles.stream} d="M130 127c29 24 45 23 66 46M376 107c-37 19-52 42-83 57M406 211c-48-9-67 11-100 20M114 234c41-10 62 8 91 26"/>
                    <g className={styles.points}><circle cx="196" cy="173" r="5"/><circle cx="293" cy="164" r="5"/><circle cx="306" cy="231" r="5"/><circle cx="205" cy="260" r="5"/></g>
                  </svg>
                  <div className={styles.legend}><span><i className={styles.water}/>Red hídrica</span><span><i className={styles.bio}/>Biodiversidad</span><span><i className={styles.community}/>Comunidades</span></div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <section className={styles.projects} id="documentacion">
          <div className="container">
            <div className={styles.sectionHead}>
              <div><p className={styles.kicker}>Biblioteca técnica</p><h2>Documentación disponible</h2></div>
              <p>Cada colección mantiene su propia navegación y una URL estable dentro de <strong>gis-srl.rio.sv</strong>.</p>
            </div>
            <div className={styles.projectGrid}>{projects.map((project) => <ProjectCard key={project.id} project={project}/>)}</div>
          </div>
        </section>

        <section className={styles.principles}>
          <div className="container">
            <div className={styles.principleGrid}>
              <article><span>01</span><h3>Claridad</h3><p>Contenido organizado para encontrar criterios técnicos sin fricción.</p></article>
              <article><span>02</span><h3>Consistencia</h3><p>Una experiencia visual alineada con la identidad de Somos Río Lempa.</p></article>
              <article><span>03</span><h3>Reutilización</h3><p>Arquitectura preparada para sumar nuevas guías en rutas independientes.</p></article>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
