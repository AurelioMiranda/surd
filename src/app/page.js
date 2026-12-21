'use client';

import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import React, { useEffect, useState } from 'react';
import Slider from 'react-slick';
import HeroSection from './components/HeroSection';
import MarqueeStrip from './components/MarqueeStrip';
import StickerConfiguratorPreview from './components/StickerConfiguratorPreview';
import StickerGallery from './components/StickerGallery';
import { Reveal } from './components/Reveal';
import styles from './Home.module.css';

export default function HomePage() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3200,
    arrows: true,
  };

  return (
    <div className={styles.container}>
      <HeroSection />

      <MarqueeStrip />

      <Reveal delay={0.05}>
        <StickerConfiguratorPreview />
      </Reveal>

      {/* --- SPLIT SCREEN SECTION START --- */}
      <Reveal>
        <section className={styles.weeklyStickers}>
          <div className={styles.splitContent}>
            {/* Left Column: Text */}
            <div className={styles.textColumn}>
              <span className={styles.sectionKicker}>Drop semanal</span>
              <h2>Stickers da Semana</h2>
              <p className={styles.belowCarousel}>
                Para comprar este tipo de artigo entre em contacto connosco através do nosso instagram{' '}
                <a
                  href="https://www.instagram.com/surd.pt/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @surd.pt
                </a>.
              </p>
            </div>

            {/* Right Column: Carousel */}
            <div className={styles.carouselColumn}>
              <div className={styles.carouselColumnInner}>
                {isClient && (
                  <Slider {...settings}>
                    <div>
                      <img className={styles.slideImg} src="/weekly/28d10m/6.png" alt="Carousel Image 5" />
                    </div>
                    <div>
                      <img className={styles.slideImg} src="/weekly/28d10m/5.png" alt="Carousel Image 4" />
                    </div>
                    <div>
                      <img className={styles.slideImg} src="/weekly/28d10m/2.png" alt="Carousel Image 1" />
                    </div>
                    <div>
                      <img className={styles.slideImg} src="/weekly/28d10m/3.png" alt="Carousel Image 2" />
                    </div>
                    <div>
                      <img className={styles.slideImg} src="/weekly/28d10m/4.png" alt="Carousel Image 3" />
                    </div>
                  </Slider>
                )}
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <StickerGallery />
      </Reveal>

      <div className={styles.infoGrid}>
        <Reveal delay={0.04}>
          <section className={styles.infoCard} style={{ height: '100%' }}>
            <h2>A nossa equipa</h2>
            <p>
              A SURD é composta por diversos elementos, das mais diversas áreas de especialização, estando todos comprometidos com um único objetivo,
              entregar ao cliente o produto certo, na quantidade certa, com a melhor qualidade possível, a um preço justo e no menor tempo possível.
            </p>
          </section>
        </Reveal>

        <Reveal delay={0.1}>
          <section className={styles.infoCard} style={{ height: '100%' }}>
            <h2>Os nossos valores</h2>
            <p>
              Nós acreditamos na criatividade, na arte e na sustentabilidade. Queremos que cada pessoa tenha liberdade de expressar o seu estilo de forma acessível e única.
              Comprometemo-nos a trabalhar apenas com empresas que tenham objetivos sustentáveis no curto e médio prazo. Predispomo-nos a, sempre que assim necessitarmos, adquirir as tecnologias mais sustentáveis existentes no mercado, a utilizar materiais eco-friendly na produção dos stickers, como o papel reciclado ou o vinil biodegradável, reduzindo o impacto ambiental.
            </p>
            <p>
              Implementamos práticas de produção eficientes para minimizar o desperdício de materiais e energia e utilizamos embalagens sustentáveis, preferencialmente feitas de materiais reciclados ou biodegradáveis.
            </p>
          </section>
        </Reveal>
      </div>

      <Reveal>
        <section className={styles.sustentabilidade}>
          <h3>Compromisso com a Sustentabilidade</h3>
          <ul className={styles.sustainList}>
            <li className={styles.sustainItem}>
              <span className={styles.sustainIndex}>01</span>
              <span>A utilização de materiais como papel reciclado ou vinil biodegradável.</span>
            </li>
            <li className={styles.sustainItem}>
              <span className={styles.sustainIndex}>02</span>
              <span>Práticas de produção eficientes, reduzindo o desperdício.</span>
            </li>
            <li className={styles.sustainItem}>
              <span className={styles.sustainIndex}>03</span>
              <span>Embalagens sustentáveis feitas de materiais reciclados ou biodegradáveis.</span>
            </li>
          </ul>
        </section>
      </Reveal>
    </div>
  );
}