import { ReactNode } from 'react';
import { COMPANY } from './company';

// Textos da política de privacidade e dos termos de uso.
// Cada item vira uma página própria em /<slug>/ no build (ver scripts/prerender.mjs).
// Ao ligar o Google Analytics ou outro serviço que receba dados, atualize a
// política de privacidade e a data `updatedAt`.

export type LegalPageData = {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  updatedAt: string;
  sections: { title: string; body: ReactNode }[];
};

const emailLink = <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>;
const whatsappLink = (
  <a href={COMPANY.whatsappUrl} target="_blank" rel="noreferrer">
    {COMPANY.phone}
  </a>
);

const companyDetails = (
  <ul>
    <li>
      <strong>Empresa:</strong> {COMPANY.legalName}
    </li>
    <li>
      <strong>CNPJ:</strong> {COMPANY.cnpj}
    </li>
    <li>
      <strong>Endereço:</strong> {COMPANY.address}, {COMPANY.city}
    </li>
    <li>
      <strong>E-mail:</strong> {emailLink}
    </li>
    <li>
      <strong>Telefone e WhatsApp:</strong> {whatsappLink}
    </li>
  </ul>
);

export const legalPages: LegalPageData[] = [
  {
    slug: 'privacidade',
    name: 'Política de privacidade',
    metaTitle: 'Política de Privacidade | Vidraçaria Ramos',
    metaDescription:
      'Saiba quais dados o site da Vidraçaria Ramos coleta, para que usamos, com quem compartilhamos e como pedir acesso, correção ou exclusão.',
    intro:
      'Aqui explicamos quais dados seus recebemos pelo site, para que servem e como você pode pedir para ver, corrigir ou apagar o que temos.',
    updatedAt: '30 de dezembro de 2026',
    sections: [
      { title: 'Quem é responsável pelos seus dados', body: companyDetails },
      {
        title: 'Quais dados recebemos',
        body: (
          <ul>
            <li>
              <strong>Formulário de orçamento:</strong> nome, telefone, tipo de projeto, a mensagem
              que você escrever e as fotos ou arquivos que decidir anexar.
            </li>
            <li>
              <strong>WhatsApp, telefone e e-mail:</strong> seu número ou endereço, o nome do seu
              perfil e o que você nos contar na conversa.
            </li>
            <li>
              <strong>Dados técnicos:</strong> como em qualquer site, os serviços que o mantêm no ar
              podem registrar informações do acesso, como endereço IP, navegador e horário.
            </li>
          </ul>
        )
      },
      {
        title: 'Para que usamos',
        body: (
          <p>
            Só para preparar o seu orçamento, prestar o atendimento e cumprir o que for combinado,
            incluindo a garantia. Não usamos seu contato para divulgação e não vendemos seus dados.
            A LGPD permite esse uso porque ele é necessário para atender ao pedido que você mesmo
            fez.
          </p>
        )
      },
      {
        title: 'Com quem os dados são compartilhados',
        body: (
          <>
            <p>Usamos serviços de outras empresas para o site e o atendimento funcionarem:</p>
            <ul>
              <li>
                <strong>FormSubmit:</strong> recebe o que você envia no formulário e encaminha para o
                nosso e-mail.
              </li>
              <li>
                <strong>Google:</strong> hospeda o nosso e-mail (Gmail) e fornece o mapa que aparece
                no site. Ao carregar o mapa, o Google pode receber dados do seu acesso e usar
                cookies.
              </li>
              <li>
                <strong>Meta:</strong> é a dona do WhatsApp, por onde passam as conversas iniciadas
                pelo botão do site.
              </li>
              <li>
                <strong>Vercel:</strong> hospeda o site.
              </li>
            </ul>
            <p>
              Essas empresas podem guardar dados em servidores fora do Brasil e seguem as próprias
              políticas de privacidade. Também podemos entregar dados quando a lei ou a Justiça
              exigir.
            </p>
          </>
        )
      },
      {
        title: 'Por quanto tempo guardamos',
        body: (
          <p>
            Não há um prazo fixo. Guardamos os pedidos de orçamento e os arquivos enquanto forem
            úteis para o seu atendimento e para a garantia, que é vitalícia. Você pode pedir a
            exclusão a qualquer momento. Nesse caso, mantemos só o que a lei nos obrigar a guardar.
          </p>
        )
      },
      {
        title: 'Seus direitos',
        body: (
          <>
            <p>Pela Lei Geral de Proteção de Dados (LGPD), você pode pedir para:</p>
            <ul>
              <li>saber se temos dados seus e receber uma cópia;</li>
              <li>corrigir dados errados ou desatualizados;</li>
              <li>apagar seus dados;</li>
              <li>saber com quem eles foram compartilhados;</li>
              <li>se opor a algum uso.</li>
            </ul>
            <p>
              Para isso, escreva para {emailLink} ou chame no WhatsApp {whatsappLink}. Podemos pedir
              alguma informação para confirmar que o pedido é mesmo seu. Se não ficar satisfeito com
              a resposta, você pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).
            </p>
          </>
        )
      },
      {
        title: 'Mudanças nesta política',
        body: (
          <p>
            Se mudarmos a forma de usar seus dados, atualizamos esta página e a data no topo dela.
          </p>
        )
      }
    ]
  },
  {
    slug: 'termos',
    name: 'Termos de uso',
    metaTitle: 'Termos de Uso | Vidraçaria Ramos',
    metaDescription:
      'Regras de contratação da Vidraçaria Ramos: orçamento, pagamento, prazo, garantia, cancelamento e direito de desistência.',
    intro:
      'Estas são as regras para usar o site e contratar nossos serviços: orçamento, pagamento, prazo, garantia e cancelamento.',
    updatedAt: '30 de dezembro de 2026',
    sections: [
      { title: 'Quem somos', body: companyDetails },
      {
        title: 'O que o site oferece',
        body: (
          <p>
            O site apresenta nossos serviços em vidro e esquadrias de alumínio sob medida e permite
            pedir orçamento. Não há compra nem pagamento pelo site, e enviar o formulário não obriga
            você a contratar.
          </p>
        )
      },
      {
        title: 'Como funciona a contratação',
        body: (
          <p>
            Você pede o orçamento, nós visitamos o local, medimos e informamos o preço. A visita, a
            medição e o orçamento são gratuitos. O serviço é fechado pelo WhatsApp ou pessoalmente,
            depois que você aprova o que foi combinado.
          </p>
        )
      },
      {
        title: 'Pagamento',
        body: <p>Aceitamos dinheiro, Pix e cartão. Não cobramos entrada.</p>
      },
      {
        title: 'Prazo',
        body: (
          <p>
            O prazo típico é de 2 semanas e pode variar conforme o tamanho e a complexidade do
            projeto. O prazo do seu serviço é informado junto com o orçamento. Se houver atraso, seu
            pedido passa a ter prioridade no nosso atendimento, sem prejuízo dos direitos que a lei
            garante a você.
          </p>
        )
      },
      {
        title: 'Garantia',
        body: (
          <p>
            Nossa garantia é vitalícia e cobre todo o serviço: os produtos e a instalação. Para usar,
            fale com a gente pelo WhatsApp {whatsappLink} ou pelo e-mail {emailLink}.
          </p>
        )
      },
      {
        title: 'Cancelamento, desistência e reembolso',
        body: (
          <>
            <p>
              Para cancelar, avise pelo WhatsApp ou por e-mail. Se o serviço for cancelado, as peças
              e os materiais da encomenda ficam com a Vidraçaria Ramos ou, se já tiverem sido
              entregues, são recolhidos por nós. Como não cobramos entrada, não há sinal a devolver.
            </p>
            <p>
              <strong>Direito de desistência em 7 dias:</strong> quando o serviço é contratado fora
              da nossa loja, como pelo WhatsApp, você pode desistir em até 7 dias, contados da
              contratação ou do recebimento. Não é preciso explicar o motivo, e qualquer valor já
              pago é devolvido por inteiro, como prevê o artigo 49 do Código de Defesa do Consumidor.
            </p>
          </>
        )
      },
      {
        title: 'Seus dados',
        body: (
          <p>
            O uso dos seus dados está explicado na{' '}
            <a href="/privacidade/">política de privacidade</a>.
          </p>
        )
      },
      {
        title: 'Lei e foro',
        body: (
          <p>
            Valem as leis brasileiras. O foro é o de {COMPANY.city}, mas o consumidor também pode
            entrar com ação na cidade onde mora.
          </p>
        )
      }
    ]
  }
];

export function findLegalPageByPath(pathname: string): LegalPageData | undefined {
  const clean = pathname.replace(/^\/+|\/+$/g, '');
  return legalPages.find((page) => page.slug === clean);
}
