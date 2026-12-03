import type { ReactNode } from 'react';
import React, { useEffect, useMemo, useState } from 'react';
import clsx from 'clsx';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
      </div>
    </header>
  );
}

type Slide = { src: string; alt: string; caption?: string };

function HomeCarousel() {
  const bannerImg = useBaseUrl('/img/jim2027_banner.jpg');
  const campusImg = useBaseUrl('/img/banniere-campus84e4.png');
  const cannesImg = useBaseUrl('/img/cannes-bannierec068.png');

  const slides: Slide[] = useMemo(
    () => [
      {
        src: bannerImg,
        alt: 'JIM 2027 — Journées d’Informatique Musicale, Cannes',
        caption: 'JIM 2027 — Journées d’Informatique Musicale (31 mai – 4 juin 2027)',
      },
      {
        src: campusImg,
        alt: 'Campus Georges Méliès, Cannes',
        caption: 'JIM 2027 — Campus Georges Méliès, Université Côte d’Azur (Cannes)',
      },
      {
        src: cannesImg,
        alt: 'Panorama de la baie de Cannes',
        caption: 'Cannes, Côte d’Azur — 31 mai au 4 juin 2027',
      },
    ],
    [bannerImg, campusImg, cannesImg]
  );

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // Auto-advance
  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [paused, slides.length]);

  const goPrev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const goNext = () => setIndex((i) => (i + 1) % slides.length);

  return (
    <section className={styles.carouselSection}>
      <div
        className={styles.carousel}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {slides.map((s, i) => (
          <div
            key={s.src}
            className={clsx(styles.slide, i === index && styles.slideActive)}
            aria-hidden={i !== index}
          >
            <img className={styles.slideImage} src={s.src} alt={s.alt} />
            {s.caption && <div className={styles.caption}>{s.caption}</div>}
          </div>
        ))}

        <button
          type="button"
          className={clsx(styles.navBtn, styles.navPrev)}
          onClick={goPrev}
          aria-label="Previous slide"
        >
          ‹
        </button>
        <button
          type="button"
          className={clsx(styles.navBtn, styles.navNext)}
          onClick={goNext}
          aria-label="Next slide"
        >
          ›
        </button>

        <div className={styles.dots} role="tablist" aria-label="Carousel pagination">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              className={clsx(styles.dot, i === index && styles.dotActive)}
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="Accueil"
      description="JIM 2027 — Journées d'Informatique Musicale 2027 — Cannes, Campus Georges Méliès"
    >
      <HomepageHeader />

      {/* Banner / carousel */}
      <HomeCarousel />

      <main>
        <div className={styles.markdown} style={{ margin: '20px' }}>
          <h2>Bienvenue aux Journées d&apos;Informatique Musicale 2027 (JIM 2027)</h2>

          <p>
            Chaque année, les Journées d’Informatique Musicale réunissent des chercheuses et chercheurs,
            développeuses et développeurs, compositeurs, musiciens et plus généralement des personnes intéressées par
            la vie musicale et utilisant l’informatique comme outil de création, d’analyse, d’interprétation, de
            diffusion ou de pédagogie. Les JIM sont pilotées par l’
            <a href="https://www.afim-asso.org/" target="_blank" rel="noreferrer">
              Association Francophone d’Informatique Musicale (AFIM)
            </a>{' '}
            et sont soutenues par la Direction Générale de la Création Artistique du ministère français de la Culture.
          </p>

          <p>
            <strong>
              La 34<sup>e</sup> édition des JIM se déroulera du 31 mai au 4 juin 2027 à Cannes, sur le Campus Georges
              Méliès d’Université Côte d’Azur.
            </strong>{' '}
            Elle est organisée par les laboratoires <strong>I3S</strong> (équipe SPARKS) et <strong>CTELA</strong>{' '}
            d’Université Côte d’Azur, avec la participation du Conservatoire à Rayonnement Régional de Nice et le
            soutien de l’AFIM.
          </p>

          <p>
            Les participants partagent leurs travaux à travers des présentations d’articles scientifiques, des
            conférences invitées, des démonstrations de logiciels et de dispositifs, ainsi que des concerts et
            performances artistiques en soirée sur le site de Bastide Rouge / Campus Georges Méliès.
          </p>
        </div>

        <div style={{ margin: '20px' }}>
          <table className="date_table">
            <tbody>
              <tr>
                <td>Site de soumission</td>
                <td>Site EasyChair à venir...</td>
              </tr>
              <tr>
                <td>Appel à contributions</td>
                <td>20 janvier 2027</td>
              </tr>
              <tr>
                <td>Ouverture de la plateforme de soumission</td>
                <td>15 février 2027</td>
              </tr>
              <tr>
                <td>Limite de soumission (articles, musiques)</td>
                <td>15 mars 2027</td>
              </tr>
              <tr>
                <td>Notifications d’acceptation</td>
                <td>22 avril 2027</td>
              </tr>
              <tr>
                <td>Limite de soumission des versions finales</td>
                <td>15 mai 2027</td>
              </tr>
              <tr>
                <td>JIM 2027 à Cannes</td>
                <td>31 mai – 4 juin 2027</td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </Layout>
  );
}