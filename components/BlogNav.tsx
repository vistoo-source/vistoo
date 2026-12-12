import Image from "next/image";
import Link from "next/link";

export default function BlogNav() {
  return (
    <header className="nav">
      <div className="container nav__inner">
        <Link href="/" className="brand" aria-label="Vistoo">
          <Image
            src="/assets/logo.png"
            alt="Logótipo da Vistoo"
            width={32}
            height={32}
            className="brand__logo"
          />
          <span className="brand__name">Vistoo</span>
        </Link>
        <nav className="nav__links" aria-label="Principal">
          <Link href="/#funcionalidades">Serviços</Link>
          <Link href="/#trabalhos">Casos de sucesso</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/#precos">Preços</Link>
        </nav>
        <div className="nav__cta">
          <a
            href="https://calendly.com/vistoo-pt/agendar"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary btn--sm"
          >
            Agendar chamada grátis
          </a>
        </div>
      </div>
    </header>
  );
}
