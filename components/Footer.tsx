import Image from "next/image";
import Link from "next/link";
import WhatsAppIcon from "@/components/WhatsAppIcon";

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
            <WhatsAppIcon size={14} />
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
