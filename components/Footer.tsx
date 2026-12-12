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
            <a
              href="https://www.livroreclamacoes.pt/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Livro de Reclamações
            </a>
          </div>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© 2026 Vistoo. Todos os direitos reservados.</span>
        <span>
          <a href="mailto:vistoobusiness@gmail.com">vistoobusiness@gmail.com</a>
          {" · "}
          <a href="tel:+351962537808">+351 962 537 808</a>
        </span>
      </div>
    </footer>
  );
}
