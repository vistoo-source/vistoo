import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Link href="/" className="brand brand--dark" aria-label="Vistoo — página inicial">
            <Image
              src="/assets/logo.png"
              alt="Logótipo da Vistoo"
              width={32}
              height={32}
              className="brand__logo"
            />
            <span className="brand__name">Vistoo</span>
          </Link>
          <p className="footer__tag">
            Criamos websites profissionais para clínicas de estética em
            Portugal — com SEO local, marcações online e entrega em 14 dias
            úteis.
          </p>
          <p className="footer__small">
            Portugal · Atendimento remoto, todos os dias das 09:00 às 20:00.
          </p>
        </div>
        <div className="footer__cols">
          <div>
            <p className="footer__col-head">Empresa</p>
            <Link href="/#sobre">Sobre a Vistoo</Link>
            <Link href="/#trabalhos">Portefólio</Link>
            <Link href="/#processo">Como trabalhamos</Link>
            <Link href="/#precos">Planos e preços</Link>
            <a
              href="https://calendly.com/vistoo-pt/agendar"
              target="_blank"
              rel="noopener noreferrer"
            >
              Agendar chamada grátis
            </a>
          </div>
          <div>
            <p className="footer__col-head">Recursos</p>
            <Link href="/blog">Blog</Link>
            <Link href="/#faq">Perguntas frequentes</Link>
            <Link href="/#contacto">Falar connosco</Link>
          </div>
          <div>
            <p className="footer__col-head">Legal</p>
            <Link href="/privacidade">Política de privacidade</Link>
            <Link href="/termos">Termos e condições</Link>
          </div>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© 2026 Vistoo. Todos os direitos reservados.</span>
        <span className="footer__contacts">
          <a href="tel:+351934882249" aria-label="Ligar para a Vistoo">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M5 4h3l2 5-2.5 1.5a11 11 0 005 5L14 13l5 2v3a2 2 0 01-2 2A14 14 0 013 6a2 2 0 012-2z"/></svg>
            +351 934 882 249
          </a>
          <a href="https://wa.me/351962537808" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp da Vistoo">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22c5.46 0 9.9-4.45 9.9-9.91C21.94 6.45 17.5 2 12.04 2zm4.52 14.13c-.21.58-.85 1.08-1.42 1.18-.43.07-.86.13-1.29-.04-.36-.11-.76-.26-1.12-.43-2.48-1.07-4.08-3.08-4.23-3.74-.15-.66-.21-1.85.22-2.31.23-.25.48-.31.66-.31h.48c.15.01.36-.06.56.43.21.49.77 1.71.83 1.84.06.12.1.26-.02.43-.12.16-.25.25-.37.4-.12.13-.25.28-.11.53.14.25.63.91 1.38 1.72.94.84 1.74 1.1 1.99 1.23.25.12.4.1.54-.06.14-.17.62-.73.78-.97.16-.25.32-.21.56-.13.23.09 1.45.68 1.7.81.25.13.42.19.48.29.06.11 0 .64-.21 1.18z"/></svg>
            +351 962 537 808
          </a>
          <a href="mailto:vistoobusiness@gmail.com" aria-label="Email da Vistoo">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>
            vistoobusiness@gmail.com
          </a>
        </span>
      </div>
    </footer>
  );
}
