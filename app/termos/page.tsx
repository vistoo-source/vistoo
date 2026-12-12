import type { Metadata } from "next";
import BlogNav from "@/components/BlogNav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Termos e Condições — Vistoo",
  description:
    "Termos e condições de utilização do vistoo.pt e dos serviços de criação de websites da Vistoo.",
  alternates: { canonical: "/termos" },
};

export default function TermosPage() {
  return (
    <>
      <BlogNav />
      <main className="legal">
        <div className="container legal__inner">
          <span className="kicker">Legal</span>
          <h1 className="h2">Termos e condições</h1>
          <p className="legal__updated">Última atualização: dezembro de 2026</p>

          <h2>1. Objeto</h2>
          <p>
            A Vistoo presta serviços de criação de websites para clínicas de
            estética em Portugal, incluindo design, desenvolvimento, copy,
            SEO local e, consoante o plano contratado, marcações online, blog
            e ferramentas de medição. Estes termos regulam a utilização deste
            website e enquadram a prestação desses serviços; as condições
            concretas de cada projeto são confirmadas na proposta aceite pelo
            cliente.
          </p>

          <h2>2. Planos e preços</h2>
          <p>
            Os planos e preços em vigor são os publicados na página inicial:
            plano Essencial com setup de 397€ e plano Crescimento com setup
            de 597€, ambos acrescidos de 55€/mês com compromisso mínimo de 6
            meses, e add-on opcional de SEO com IA por 89€/mês. O setup pode
            ser pago em duas prestações — 200€ no início e 197€ na entrega
            (Essencial) ou 300€ no início e 297€ na entrega (Crescimento).
            A mensalidade inclui alojamento, segurança, suporte técnico e
            pequenas alterações de conteúdo. Após os 6 meses iniciais, o
            serviço continua mês a mês e pode ser cancelado a qualquer
            momento, com efeitos no fim do mês em curso.
          </p>

          <h2>3. Prazos e processo</h2>
          <p>
            O prazo habitual de entrega é de 14 dias úteis a contar do
            briefing inicial aprovado, pressupondo a entrega atempada, pelo
            cliente, dos conteúdos e aprovações necessários. Está incluída
            uma ronda de revisões completa.
          </p>

          <h2>4. Garantia</h2>
          <p>
            Se, nos 7 dias seguintes à entrega do website, o cliente não
            ficar satisfeito com o resultado, a Vistoo devolve o valor do
            setup pago.
          </p>

          <h2>5. Propriedade</h2>
          <p>
            Os conteúdos fornecidos pelo cliente (textos, imagens, logótipos e
            marcas) permanecem propriedade do cliente. Após o pagamento
            integral do setup, o cliente pode solicitar a transferência do
            domínio registado em seu nome e uma cópia dos conteúdos do
            website. Ferramentas, modelos e código reutilizável da Vistoo
            permanecem propriedade da Vistoo.
          </p>

          <h2>6. Responsabilidades do cliente</h2>
          <p>
            O cliente é responsável pela exatidão e legalidade dos conteúdos
            que fornece para publicação, incluindo a conformidade da
            publicidade aos seus serviços de saúde com a legislação aplicável.
            A Vistoo não garante resultados clínicos, de faturação ou de
            posicionamento específico nos motores de busca.
          </p>

          <h2>7. Contactos e reclamações</h2>
          <p>
            Para qualquer questão sobre estes termos, contacte-nos através de{" "}
            <a href="mailto:vistoobusiness@gmail.com">
              vistoobusiness@gmail.com
            </a>{" "}
            ou pelo telefone <a href="tel:+351962537808">+351 962 537 808</a>,
            todos os dias das 09:00 às 20:00. Pode ainda apresentar
            reclamação através do{" "}
            <a
              href="https://www.livroreclamacoes.pt/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Livro de Reclamações
            </a>
            .
          </p>

          <h2>8. Lei aplicável</h2>
          <p>
            Estes termos regem-se pela lei portuguesa. A Vistoo pode
            atualizá-los sempre que necessário; a versão em vigor é a
            publicada nesta página.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
