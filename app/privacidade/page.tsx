import type { Metadata } from "next";
import BlogNav from "@/components/BlogNav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Política de Privacidade — Vistoo",
  description:
    "Como a Vistoo recolhe, utiliza e protege os dados pessoais submetidos através do vistoo.pt.",
  alternates: { canonical: "/privacidade" },
};

export default function PrivacidadePage() {
  return (
    <>
      <BlogNav />
      <main className="legal">
        <div className="container legal__inner">
          <span className="kicker">Legal</span>
          <h1 className="h2">Política de privacidade</h1>
          <p className="legal__updated">Última atualização: dezembro de 2026</p>

          <h2>1. Responsável pelo tratamento</h2>
          <p>
            A Vistoo, agência de criação de websites para clínicas de estética
            com atividade em Portugal, é responsável pelo tratamento dos dados
            pessoais recolhidos através deste website. Para qualquer questão
            relacionada com privacidade, pode contactar-nos através de{" "}
            <a href="mailto:vistoobusiness@gmail.com">
              vistoobusiness@gmail.com
            </a>
            .
          </p>

          <h2>2. Dados que recolhemos</h2>
          <p>
            Recolhemos apenas os dados que nos fornece voluntariamente através
            do formulário de contacto: nome, nome da clínica, endereço de
            email, número de telefone, plano de interesse e a mensagem que
            escrever. Não recolhemos categorias especiais de dados pessoais
            (como dados de saúde) através deste website e pedimos que não os
            inclua na sua mensagem.
          </p>

          <h2>3. Finalidade e fundamento</h2>
          <p>
            Utilizamos estes dados exclusivamente para responder ao seu
            pedido, apresentar uma proposta e, se avançar connosco, executar
            o contrato de prestação de serviços. O fundamento do tratamento é
            o seu consentimento, ao submeter o formulário, e as diligências
            pré-contratuais ou a execução do contrato, conforme aplicável,
            nos termos do Regulamento Geral sobre a Proteção de Dados (RGPD).
          </p>

          <h2>4. Conservação</h2>
          <p>
            Conservamos os dados pelo tempo necessário para responder ao
            pedido e, havendo relação comercial, pelo período exigido pelas
            obrigações legais aplicáveis. Pedidos que não resultem em
            contrato são eliminados quando deixarem de ser necessários para a
            finalidade para que foram recolhidos.
          </p>

          <h2>5. Partilha com terceiros</h2>
          <p>
            Não vendemos nem cedemos os seus dados pessoais para fins de
            marketing de terceiros. Podemos recorrer a prestadores de serviços
            (por exemplo, alojamento do website e ferramentas de comunicação)
            que tratam dados apenas por nossa conta e com garantias adequadas
            de proteção.
          </p>

          <h2>6. Os seus direitos</h2>
          <p>
            Tem o direito de aceder, retificar, apagar, limitar ou opor-se ao
            tratamento dos seus dados pessoais, bem como o direito à
            portabilidade e o de retirar o consentimento a qualquer momento,
            sem comprometer a licitude do tratamento efetuado até essa data.
            Para exercer estes direitos, escreva para{" "}
            <a href="mailto:vistoobusiness@gmail.com">
              vistoobusiness@gmail.com
            </a>
            . Tem ainda o direito de apresentar reclamação junto da Comissão
            Nacional de Proteção de Dados (CNPD).
          </p>

          <h2>7. Cookies e medição</h2>
          <p>
            Este website pode utilizar ferramentas de medição de audiência
            (como o Google Analytics e o Pixel da Meta) para compreender, de
            forma agregada, como os visitantes utilizam o site e de onde vêm
            os pedidos de contacto. Pode bloquear ou eliminar cookies nas
            definições do seu navegador; o website continua a funcionar sem
            eles.
          </p>

          <h2>8. Alterações a esta política</h2>
          <p>
            Podemos atualizar esta política sempre que necessário. A versão em
            vigor é sempre a publicada nesta página, com a data de
            atualização indicada no topo.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
