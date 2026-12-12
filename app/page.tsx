import Image from "next/image";
import Showcase from "@/components/Showcase";
import Faq from "@/components/Faq";
import ContactForm from "@/components/ContactForm";
import ScrollReveal from "@/components/ScrollReveal";
import RecentArticles from "@/components/RecentArticles";
import DarkHero from "@/components/DarkHero";
import Footer from "@/components/Footer";
import { ArrowRight, Crosshair, Rocket, ShieldCheck } from "lucide-react";

export const revalidate = 3600;

export default function Home() {
  return (
    <>
      <DarkHero />
      
      <section className="logos">
        <div className="container">
          <p className="logos__title">Clínicas que confiam na Vistoo em todo o país</p>
          <div className="logos__marquee" aria-hidden="false">
            <div className="logos__inner">
              <div className="logos__track">
                <span className="logo-mark"><em>Daniela</em> Fernandes</span>
                <span className="logo-mark"><em>Synthesis</em> Estética</span>
                <span className="logo-mark"><em>Laserin</em></span>
                <span className="logo-mark"><em>Eduardo</em> de Fátima</span>
                <span className="logo-mark"><em>Salão</em> Eufrasia</span>
              </div>
              <div className="logos__track" aria-hidden="true">
                <span className="logo-mark"><em>Daniela</em> Fernandes</span>
                <span className="logo-mark"><em>Synthesis</em> Estética</span>
                <span className="logo-mark"><em>Laserin</em></span>
                <span className="logo-mark"><em>Eduardo</em> de Fátima</span>
                <span className="logo-mark"><em>Salão</em> Eufrasia</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <section className="features" id="funcionalidades" aria-labelledby="h2-features">
        <div className="container">
          <div className="section-head">
            <span className="kicker">Funcionalidades</span>
            <h2 className="h2" id="h2-features">Tudo o que uma clínica precisa,<br/>num só site.</h2>
            <p className="section-sub">Componentes pensados para o setor da estética — desde o primeiro clique até à marcação confirmada.</p>
          </div>
          <div className="feat-bento">
            <article className="feat-card feat-card--large">
              <div className="feat-card__body">
                <div className="feat-card__icon">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/><circle cx="12" cy="14" r="2" fill="currentColor" stroke="none"/></svg>
                </div>
                <h3>Marcações online 24/7</h3>
                <p>Integração com Google Calendar e Doctoralia. As pacientes marcam sem ligar — a receção foca-se no atendimento.</p>
              </div>
              <div className="feat-mock feat-mock--calendar" aria-hidden="true">
                <div className="feat-cal">
                  <div className="feat-cal__head">
                    <span className="feat-cal__month">Junho 2026</span>
                    <span className="feat-cal__dots"><i /><i /><i /></span>
                  </div>
                  <div className="feat-cal__slots">
                    <div className="feat-cal__slot feat-cal__slot--booked">
                      <span className="feat-cal__time">10:00</span>
                      <span className="feat-cal__label">Limpeza de pele</span>
                      <span className="feat-cal__dot" />
                    </div>
                    <div className="feat-cal__slot feat-cal__slot--booked">
                      <span className="feat-cal__time">14:30</span>
                      <span className="feat-cal__label">Botox consulta</span>
                      <span className="feat-cal__dot" />
                    </div>
                    <div className="feat-cal__slot feat-cal__slot--booked">
                      <span className="feat-cal__time">16:00</span>
                      <span className="feat-cal__label">Peeling químico</span>
                      <span className="feat-cal__dot" />
                    </div>
                  </div>
                </div>
              </div>
            </article>

            <article className="feat-card feat-card--small">
              <div className="feat-card__icon feat-card__icon--lg">
                <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M4 19V5l8 6 8-6v14"/><path d="M4 19h16"/></svg>
              </div>
              <h3>Mobile-first, sempre</h3>
              <p>85% das pacientes pesquisam pelo telemóvel (dados do Google Analytics). Cada página é desenhada primeiro para o ecrã pequeno.</p>
            </article>

            <article className="feat-card feat-card--small">
              <div className="feat-card__icon feat-card__icon--lg">
                <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M3 12c0-5 4-9 9-9s9 4 9 9-4 9-9 9"/><path d="M3 12h6m3-6v6l4 2"/></svg>
              </div>
              <h3>Velocidade premium</h3>
              <p>Carregamento abaixo de 1,2 segundos. Score 95+ no PageSpeed Insights, garantido por escrito.</p>
            </article>

            <article className="feat-card feat-card--large">
              <div className="feat-card__body">
                <div className="feat-card__icon">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
                </div>
                <h3>SEO local otimizado</h3>
                <p>Estrutura, conteúdo e Google Business Profile preparados para aparecer no topo das pesquisas da sua cidade.</p>
              </div>
              <div className="feat-mock feat-mock--google" aria-hidden="true">
                <div className="feat-google">
                  <div className="feat-google__bar">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
                    <span>clínica estética Porto</span>
                  </div>
                  <div className="feat-google__results">
                    <div className="feat-google__result feat-google__result--top">
                      <span className="feat-google__rank">1</span>
                      <div>
                        <span className="feat-google__title">A sua clínica — Estética Avançada</span>
                        <span className="feat-google__url">asuaclinica.pt</span>
                        <span className="feat-google__stars">★★★★★ 5.0 · Estética · Porto</span>
                      </div>
                    </div>
                    <div className="feat-google__result">
                      <span className="feat-google__rank">2</span>
                      <div>
                        <span className="feat-google__title feat-google__title--muted">Outro resultado...</span>
                        <span className="feat-google__url feat-google__url--muted">exemplo.pt</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
      
      <section className="process" id="processo" aria-labelledby="h2-processo">
        <div className="container">
          <div className="proc-header">
            <div className="proc-header__left">
              <span className="kicker kicker--on-dark">Processo</span>
              <h2 className="h2 proc-header__h2" id="h2-processo">Do briefing ao lançamento<br/>em 14 dias.</h2>
              <p className="proc-header__sub">Quatro etapas, totalmente remotas. Sabe sempre em que dia está e o que vem a seguir.</p>
            </div>
            <div className="proc-meta">
              <span className="proc-meta__item">14 dias úteis</span>
              <span className="proc-meta__item">100% remoto</span>
              <span className="proc-meta__item">1 ronda de revisões</span>
            </div>
          </div>

          <ol className="proc-grid" aria-label="Cronograma do processo">
            <li className="proc-card">
              <span className="proc-card__watermark" aria-hidden="true">01</span>
              <div className="proc-card__content">
                <div className="proc-card__top">
                  <span className="proc-card__etapa">Etapa 01</span>
                  <span className="proc-card__day">Dia <strong>1</strong></span>
                </div>
                <h3 className="proc-card__title">Descoberta</h3>
                <p className="proc-card__desc">Reunião de 45 minutos para entender a clínica, os tratamentos e o tipo de paciente.</p>
                <span className="proc-card__deliv">
                  <svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 8l2.5 2.5L13 5"/></svg>
                  Briefing aprovado
                </span>
              </div>
            </li>
            <li className="proc-card">
              <span className="proc-card__watermark" aria-hidden="true">02</span>
              <div className="proc-card__content">
                <div className="proc-card__top">
                  <span className="proc-card__etapa">Etapa 02</span>
                  <span className="proc-card__day">Dias <strong>2–4</strong></span>
                </div>
                <h3 className="proc-card__title">Estratégia & copy</h3>
                <p className="proc-card__desc">Definimos arquitetura, palavras-chave e escrevemos os textos. Aprovação antes do design.</p>
                <span className="proc-card__deliv">
                  <svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 8l2.5 2.5L13 5"/></svg>
                  Wireframe + copy
                </span>
              </div>
            </li>
            <li className="proc-card">
              <span className="proc-card__watermark" aria-hidden="true">03</span>
              <div className="proc-card__content">
                <div className="proc-card__top">
                  <span className="proc-card__etapa">Etapa 03</span>
                  <span className="proc-card__day">Dias <strong>5–12</strong></span>
                </div>
                <h3 className="proc-card__title">Design & desenvolvimento</h3>
                <p className="proc-card__desc">Protótipo navegável no Figma e depois construção em código limpo, com uma ronda de revisões.</p>
                <span className="proc-card__deliv">
                  <svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 8l2.5 2.5L13 5"/></svg>
                  Site em staging
                </span>
              </div>
            </li>
            <li className="proc-card proc-card--launch">
              <span className="proc-card__watermark" aria-hidden="true">04</span>
              <div className="proc-card__content">
                <div className="proc-card__top">
                  <span className="proc-card__etapa">Etapa 04</span>
                  <span className="proc-card__day">Dia <strong>14</strong></span>
                </div>
                <h3 className="proc-card__title">Lançamento</h3>
                <p className="proc-card__desc">Migração, SEO, analytics e formação de 30 minutos para a sua equipa. O site fica online.</p>
                <span className="proc-card__deliv proc-card__deliv--accent">
                  <svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 8l2.5 2.5L13 5"/></svg>
                  Site público
                </span>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <RecentArticles />
      
      <section className="pricing" id="precos" aria-labelledby="h2-precos">
        <div className="container">
          <div className="section-head">
            <span className="kicker">Preços</span>
            <h2 className="h2" id="h2-precos">Setup único.<br/>Resultados mensais.</h2>
            <p className="section-sub" style={{color: 'rgba(255,255,255,.45)'}}>Dois planos, um add-on. Tudo transparente desde o primeiro dia — sem surpresas no segundo ano.</p>
          </div>
          <div className="price-grid">
      
            <article className="price-card">
              <div className="price-card__head">
                <h3>Essencial</h3>
                <p>Para clínicas que precisam de presença online sólida e profissional.</p>
              </div>
              <div className="price-card__price">
                <span className="amount">€397</span>
                <span className="once">setup único</span>
              </div>
              <div className="price-monthly">+ <strong>€55/mês</strong> · obrigatório · mín. 6 meses</div>
              <p className="price-note">Setup em 2x: 200€ no início + 197€ na entrega · 1.º ano: 1.057€ no total</p>
              <a href="#contacto" data-plan="essencial" className="btn btn--ghost btn--full">Começar com Essencial</a>
              <ul className="price-list">
                <li>Site de 5 páginas personalizado</li>
                <li>Design premium focado em conversão</li>
                <li>Formulário de contacto + WhatsApp</li>
                <li>Otimização mobile-first</li>
                <li>SEO técnico local</li>
                <li>Domínio + alojamento gerido</li>
                <li>Entrega em 14 dias úteis</li>
              </ul>
            </article>
      
            <article className="price-card price-card--featured">
              <span className="badge">Mais escolhido</span>
              <div className="price-card__head">
                <h3>Crescimento</h3>
                <p>Tudo o Essencial — mais tudo o que precisa para atrair e converter pacientes.</p>
              </div>
              <div className="price-card__price">
                <span className="amount">€597</span>
                <span className="once">setup único</span>
              </div>
              <div className="price-monthly">+ <strong>€55/mês</strong> · obrigatório · mín. 6 meses</div>
              <p className="price-note">Setup em 2x: 300€ no início + 297€ na entrega · 1.º ano: 1.257€ no total</p>
              <a href="#contacto" data-plan="crescimento" className="btn btn--primary btn--full btn--invert">Começar com Crescimento</a>
              <ul className="price-list">
                <li>Tudo o que está no Essencial</li>
                <li>Marcações online integradas</li>
                <li>Página por cada tratamento</li>
                <li>Blog otimizado para SEO</li>
                <li>Google Business Profile</li>
                <li>Pixel Meta + Google Analytics</li>
                <li>3 meses de suporte prioritário</li>
              </ul>
            </article>
      
          </div>

          <div className="addon-block">
            <div className="addon-block__left">
              <span className="addon-block__badge">Add-on opcional</span>
              <h3 className="addon-block__title">Crescimento SEO com IA</h3>
              <div className="addon-block__price">
                <span className="addon-block__amount">+€89</span>
                <span className="addon-block__per">/mês</span>
              </div>
              <p className="addon-block__sub">Compatível com qualquer plano. Cancele quando quiser.</p>
              <a href="#contacto" data-addon="true" className="btn btn--primary">Adicionar ao meu plano</a>
            </div>
            <ul className="addon-block__list">
              <li>4 artigos de blog por mês otimizados para SEO com IA</li>
              <li>Optimizações técnicas semanais ao site</li>
              <li>Relatório mensal de performance com dados reais (GA4)</li>
              <li>Plano de ação para o mês seguinte</li>
              <li>Sugestões de conteúdo para redes sociais</li>
            </ul>
          </div>

          <div className="pricing-terms">
            <p className="pricing-terms__guarantee"><strong>Garantia de 7 dias</strong> — se não ficar satisfeita com o site entregue, devolvemos o valor do setup.</p>
            <p className="pricing-terms__small">Após 6 meses, cancele quando quiser. Pequenas alterações de conteúdo incluídas.</p>
          </div>
        </div>
      </section>
      
      <section className="portfolio" id="trabalhos" aria-labelledby="h2-trabalhos">
        <div className="container">
          <div className="port-head">
            <div>
              <span className="kicker">Trabalhos</span>
              <h2 className="h2" id="h2-trabalhos">Algumas das clínicas que confiam<br/>no nosso trabalho.</h2>
            </div>
            <div className="port-stats">
              <div className="port-stat">
                <span className="port-stat__num">100<i>+</i></span>
                <span className="port-stat__lbl">Clientes satisfeitos</span>
              </div>
              <div className="port-stat">
                <span className="port-stat__num">+150%</span>
                <span className="port-stat__lbl">Marcações médias</span>
              </div>
              <div className="port-stat">
                <span className="port-stat__num">5.0<i>★</i></span>
                <span className="port-stat__lbl">Avaliação clientes</span>
              </div>
            </div>
          </div>
      
         
          <Showcase />
        </div>
      </section>

      <section className="about" id="sobre" aria-labelledby="h2-sobre">
        <div className="container">
          <div className="section-head">
            <span className="kicker">Sobre a Vistoo</span>
            <h2 className="h2" id="h2-sobre">Especializados em<br/>clínicas de estética.</h2>
            <p className="section-sub">Dedicamo-nos a um único setor — clínicas de estética em Portugal — e conhecemos o que transforma uma visita numa marcação.</p>
          </div>
          <div className="about-grid">
            <article className="about-card">
              <span className="about-card__num" aria-hidden="true">01</span>
              <span className="about-card__icon"><Crosshair size={22} /></span>
              <h3>Especialização</h3>
              <p>Estrutura, copy e SEO pensados para tratamentos, marcações e pesquisa local.</p>
            </article>
            <article className="about-card">
              <span className="about-card__num" aria-hidden="true">02</span>
              <span className="about-card__icon"><Rocket size={22} /></span>
              <h3>Processo fechado em 14 dias</h3>
              <p>Briefing, estratégia, design e lançamento em 14 dias úteis, 100% remoto.</p>
            </article>
            <article className="about-card">
              <span className="about-card__num" aria-hidden="true">03</span>
              <span className="about-card__icon"><ShieldCheck size={22} /></span>
              <h3>Tudo incluído</h3>
              <p>Domínio, alojamento, segurança, suporte e pequenas alterações tratados por nós.</p>
            </article>
          </div>
          <div className="about-cta">
            <a href="https://calendly.com/vistoo-pt/agendar" target="_blank" rel="noopener noreferrer" className="dark-hero__primary-btn cta-pill--on-light">
              <span>Agendar chamada grátis</span>
              <span className="dark-hero__primary-btn-icon">
                <ArrowRight size={20} />
              </span>
            </a>
            <span>15 minutos · sem compromisso</span>
          </div>
        </div>
      </section>

      {/* ====================== TESTIMONIALS ====================== */}
      <section className="testi" aria-labelledby="h2-testemunhos">
        <div className="container">
          <div className="section-head">
            <span className="kicker">Testemunhos</span>
            <h2 className="h2" id="h2-testemunhos" style={{color: '#fff'}}>O que as clínicas dizem.</h2>
          </div>
          <div className="testi-grid">
            <figure className="testi-card">
              <div className="stars" aria-label="5 estrelas"><span aria-hidden="true">★★★★★</span></div>
              <blockquote>"Em menos de uma semana depois do lançamento já tínhamos novas marcações através do site. O design ficou exatamente como eu queria — profissional, elegante e muito rápido."</blockquote>
              <figcaption>
                <span className="ava ava--a">DF</span>
                <span>
                  <strong>Daniela Fernandes</strong>
                  <em>Daniela Fernandes Estética, Porto</em>
                </span>
              </figcaption>
            </figure>
      
            <figure className="testi-card">
              <div className="stars" aria-label="5 estrelas"><span aria-hidden="true">★★★★★</span></div>
              <blockquote>"Temos 26 anos de experiência e o site anterior já não nos representava. A Vistoo entregou algo de que nos orgulhamos — e o retorno foi imediato, 4:1 nos primeiros 30 dias."</blockquote>
              <figcaption>
                <span className="ava ava--b">LA</span>
                <span>
                  <strong>Laserin Clinic</strong>
                  <em>Clínica de estética laser, Portugal</em>
                </span>
              </figcaption>
            </figure>
      
            <figure className="testi-card">
              <div className="stars" aria-label="5 estrelas"><span aria-hidden="true">★★★★★</span></div>
              <blockquote>"O acompanhamento foi excecional do início ao fim. Em menos de 10 dias tínhamos mais 150% de interações. Profissionalismo e resultado que superou todas as expectativas."</blockquote>
              <figcaption>
                <span className="ava ava--c">SB</span>
                <span>
                  <strong>Synthesis Estética</strong>
                  <em>Estética & Bem-estar, Portugal</em>
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
      
      <Faq />
      <section className="contact" id="contacto" aria-labelledby="h2-contacto">
        <div className="container contact__grid">
          <div className="contact__copy">
            <span className="kicker">Contacto</span>
            <h2 className="h2" id="h2-contacto" style={{color: '#fff'}}>Pronto para criar o site<br/>da sua clínica de estética?</h2>
            <p className="section-sub" style={{marginLeft: 0, color: 'rgba(255,255,255,.45)'}}>Respondemos em menos de 24 horas. Sem compromisso, sem comerciais a ligar.</p>
            <ul className="contact__list">
              <li>
                <span className="ci"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M5 4h3l2 5-2.5 1.5a11 11 0 005 5L14 13l5 2v3a2 2 0 01-2 2A14 14 0 013 6a2 2 0 012-2z"/></svg></span>
                <a href="tel:+351934882249">+351 934 882 249</a>
              </li>
              <li>
                <span className="ci"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22c5.46 0 9.9-4.45 9.9-9.91C21.94 6.45 17.5 2 12.04 2zm4.52 14.13c-.21.58-.85 1.08-1.42 1.18-.43.07-.86.13-1.29-.04-.36-.11-.76-.26-1.12-.43-2.48-1.07-4.08-3.08-4.23-3.74-.15-.66-.21-1.85.22-2.31.23-.25.48-.31.66-.31h.48c.15.01.36-.06.56.43.21.49.77 1.71.83 1.84.06.12.1.26-.02.43-.12.16-.25.25-.37.4-.12.13-.25.28-.11.53.14.25.63.91 1.38 1.72.94.84 1.74 1.1 1.99 1.23.25.12.4.1.54-.06.14-.17.62-.73.78-.97.16-.25.32-.21.56-.13.23.09 1.45.68 1.7.81.25.13.42.19.48.29.06.11 0 .64-.21 1.18z"/></svg></span>
                <a href="https://wa.me/351962537808" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp da Vistoo">+351 962 537 808</a>
              </li>
              <li>
                <span className="ci"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg></span>
                <a href="mailto:vistoobusiness@gmail.com">vistoobusiness@gmail.com</a>
              </li>
              <li>
                <span className="ci"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M12 22s8-7 8-13a8 8 0 10-16 0c0 6 8 13 8 13z"/><circle cx="12" cy="9" r="2.5"/></svg></span>
                Portugal · Atendimento remoto, todos os dias 09:00–20:00
              </li>
            </ul>
          </div>
          
          <ContactForm />
        </div>
      </section>

      <Footer />
      <ScrollReveal />
    </>
  );
}