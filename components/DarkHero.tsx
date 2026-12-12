"use client";

import { useEffect } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Silk from "./Silk";

export default function DarkHero() {

  useEffect(() => {
    const previousScrollRestoration = "scrollRestoration" in window.history
      ? window.history.scrollRestoration
      : null;

    if (previousScrollRestoration !== null) {
      window.history.scrollRestoration = "manual";
    }

    const forceTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    };

    forceTop();
    const rafId = window.requestAnimationFrame(forceTop);
    const timeoutId = window.setTimeout(forceTop, 120);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timeoutId);
      if (previousScrollRestoration !== null) {
        window.history.scrollRestoration = previousScrollRestoration;
      }
    };
  }, []);

  return (
    <>
      <header className="dark-hero__nav">
        <a href="/" className="dark-hero__brand" aria-label="Vistoo — página inicial">
          <img src="/assets/logo.png" alt="Logótipo da Vistoo" className="dark-hero__brand-logo" />
          <span className="dark-hero__brand-name">Vistoo</span>
        </a>

        <nav className="dark-hero__nav-center" aria-label="Navegação principal">
          <a href="#funcionalidades" className="dark-hero__nav-link">Serviços</a>
          <a href="#trabalhos" className="dark-hero__nav-link">Casos de sucesso</a>
          <a href="/blog" className="dark-hero__nav-link">Blog</a>
          <a href="#precos" className="dark-hero__nav-link">Preços</a>
        </nav>

        <div className="dark-hero__nav-right">
          <a href="https://calendly.com/vistoo-pt/agendar" target="_blank" rel="noopener noreferrer" className="dark-hero__get-started">Agendar chamada</a>
        </div>
      </header>

      <section className="dark-hero">
      <div className="dark-hero__bg">
        <div className="dark-hero__silk" aria-hidden="true">
          <Silk speed={6.9} scale={1.3} color="#307af7" noiseIntensity={0} rotation={4.78} />
        </div>
        <div className="dark-hero__overlay" aria-hidden="true" />
        <div className="dark-hero__gradient dark-hero__gradient--top-left" aria-hidden="true" />
        <div className="dark-hero__gradient dark-hero__gradient--bottom-right" aria-hidden="true" />
      </div>

      <div className="dark-hero__content-wrap">
        <div className="dark-hero__content">
          <motion.p
            className="dark-hero__preheadline"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Para clínicas de estética que querem crescer
          </motion.p>

          <motion.h1
            className="dark-hero__headline"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Websites que transformam visitas
            <br />
            em <span className="dark-hero__headline-serif">marcações</span>.
          </motion.h1>

          <motion.p
            className="dark-hero__subheadline"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Websites rápidos e elegantes para clínicas de estética, com SEO local, marcações online e WhatsApp — desde 397€, entregues em 14 dias úteis.
          </motion.p>

          <motion.div
            className="dark-hero__actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <a href="https://calendly.com/vistoo-pt/agendar" target="_blank" rel="noopener noreferrer" className="dark-hero__primary-btn">
              <span>Agendar chamada grátis de 15 min</span>
              <span className="dark-hero__primary-btn-icon">
                <ArrowRight size={20} />
              </span>
            </a>

            <a href="#trabalhos" className="dark-hero__secondary-btn">
              Ver trabalhos
              <ArrowRight size={18} />
            </a>
          </motion.div>

          <motion.div
            className="dark-hero__proof"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <span><strong>+100</strong> clientes</span>
            <span><strong>+150%</strong> marcações médias</span>
            <span><strong>5.0★</strong> avaliação das clientes</span>
            <span>Sem compromisso</span>
          </motion.div>
        </div>
      </div>
      </section>
    </>
  );
}
