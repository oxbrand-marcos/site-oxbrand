import type { Metadata } from 'next'
import Link from 'next/link'
import { pageOg } from '@/lib/og'
import { SolutionPageTemplate } from '@/components/solution-page-template'

const DESC =
  'Agência de marketing em Suzano: tráfego pago, SEO local, sites e CRM no WhatsApp para indústria, comércio e serviços. Equipe a 15 minutos, em Mogi das Cruzes.'

export const metadata: Metadata = {
  title: 'Agência de Marketing em Suzano | OxBrand',
  description: DESC,
  ...pageOg({ title: 'Agência de Marketing em Suzano', description: DESC, path: '/agencia-de-marketing-suzano', subtitle: 'Suzano e Alto Tietê' }),
}

const h2 = 'text-2xl sm:text-3xl font-bold text-zinc-900'
const p = 'text-zinc-700 leading-relaxed'
const a = 'text-primary hover:underline'

export default function Page() {
  return (
    <SolutionPageTemplate
      pageUrl="/agencia-de-marketing-suzano"
      serviceType="Agência de marketing digital"
      cities={['Suzano', 'Mogi das Cruzes', 'Poá', 'Itaquaquecetuba', 'Ferraz de Vasconcelos', 'Ribeirão Pires']}
      breadcrumb="Agência de Marketing em Suzano"
      metaDescription={DESC}
      tag="Suzano e Alto Tietê"
      headline="Agência de marketing em Suzano"
      headlineHighlight="com método, medição e equipe aqui do lado"
      subheadline="Tráfego pago, SEO local, sites e CRM no WhatsApp para empresas de Suzano. Nossa sede fica em Mogi das Cruzes, a cerca de 15 minutos: dá para sentar à mesa, olhar os números juntos e decidir rápido."
      extraSection={
        <section className="py-16 bg-white border-b border-zinc-200">
          <div className="max-w-3xl mx-auto px-6 flex flex-col gap-4">
            <h2 className={h2}>Marketing digital para empresas de Suzano</h2>
            <p className={p}>
              Suzano tem um perfil próprio: um polo industrial forte, muito comércio de rua e de bairro e um setor de serviços que cresce junto com a cidade. Isso pede estratégias diferentes. A <strong>indústria</strong> precisa de geração de demanda B2B, com conteúdo técnico, página por linha de produto e um comercial que recebe o lead organizado. O <strong>comércio e os serviços locais</strong> vivem de aparecer no Google Maps e na busca do bairro, com anúncio segmentado por raio para não pagar clique de quem nunca vai visitar a loja.
            </p>
            <p className={p}>
              O que não muda é o método: antes de colocar verba, medimos. Cada contato que chega pelo WhatsApp ou pelo formulário carrega a campanha de origem até o CRM, e o relatório mostra quantos contatos viraram venda, não quantas pessoas viram o anúncio.
            </p>

            <h2 className={`${h2} mt-8`}>Por que uma agência de Mogi para uma empresa de Suzano</h2>
            <p className={p}>
              Porque a distância é de vizinho e o mercado é o mesmo. Conhecemos o consumidor do Alto Tietê, as buscas que ele faz e os concorrentes que disputam a mesma região. Reunião presencial é simples de marcar, e a equipe que cuida da sua conta é a mesma que atende as empresas de Mogi. Veja como trabalhamos na sede em <Link href="/agencia-de-marketing-digital-mogi-das-cruzes" className={a}>agência de marketing digital em Mogi das Cruzes</Link>.
            </p>

            <h2 className={`${h2} mt-8`}>O que fazemos para empresas de Suzano</h2>
            <ul className="list-disc pl-6 flex flex-col gap-2 text-zinc-700 leading-relaxed">
              <li><strong>Tráfego pago:</strong> Google Ads e Meta Ads segmentados por Suzano e cidades vizinhas, ligados ao CRM. Detalhes em <Link href="/trafego-pago-mogi-das-cruzes" className={a}>tráfego pago no Alto Tietê</Link>.</li>
              <li><strong>SEO local e Google Meu Negócio:</strong> aparecer no mapa e na busca de quem procura o seu serviço em Suzano. Saiba mais em <Link href="/blog/seo-local" className={a}>SEO local</Link>.</li>
              <li><strong>Criação de sites:</strong> site rápido, encontrado e medido. Veja <Link href="/criacao-de-sites-mogi-das-cruzes" className={a}>criação de sites no Alto Tietê</Link>.</li>
              <li><strong>CRM no WhatsApp:</strong> implementação do Kommo, do qual somos parceiros Top 5% no Brasil. Veja <Link href="/solucoes/crm-kommo" className={a}>CRM Kommo</Link>.</li>
              <li><strong>Marketing para indústria:</strong> demanda B2B para fabricantes e distribuidores. Veja <Link href="/marketing-para-industria" className={a}>marketing para indústria</Link>.</li>
            </ul>
          </div>
        </section>
      }
      introTitle="Marketing que mostra venda, não curtida"
      intro="A OxBrand é uma agência de marketing de performance com sede em Mogi das Cruzes e clientes em todo o Alto Tietê. Para empresas de Suzano, montamos o marketing como um sistema: demanda (anúncio e busca orgânica), conversão (site e WhatsApp), atendimento (CRM) e medição. A conta é simples: quanto entrou, quanto custou cada cliente e o que fazer na semana seguinte."
      steps={[
        { number: '01', title: 'Leitura do negócio', description: 'Público, ticket, região de atendimento e o que os concorrentes de Suzano já fazem no Google e no Instagram.' },
        { number: '02', title: 'Medição antes de verba', description: 'Rastreio de WhatsApp, formulário e ligação pronto antes do primeiro real investido.' },
        { number: '03', title: 'Campanhas por intenção', description: 'Quem já procura o serviço recebe uma mensagem; quem ainda não procura, outra.' },
        { number: '04', title: 'Ciclo semanal', description: 'Corte do que não traz cliente e reforço do que traz, com relatório de venda.' },
      ]}
      features={[
        { title: 'Google Ads local', description: 'Anúncio para quem busca o seu serviço em Suzano e região, com raio e horário ajustados.' },
        { title: 'Meta Ads', description: 'Instagram e Facebook para gerar demanda com criativo e oferta testados.' },
        { title: 'SEO e Google Maps', description: 'Ficha otimizada, avaliações e páginas locais para aparecer sem pagar por clique.' },
        { title: 'Sites e landing pages', description: 'Páginas rápidas no celular, com WhatsApp e rastreio de origem.' },
        { title: 'CRM Kommo', description: 'Funil no WhatsApp, distribuição de leads e motivo de perda registrado.' },
        { title: 'Social media', description: 'Presença consistente que sustenta a confiança na hora da compra.' },
      ]}
      audience={{
        isFor: [
          'Empresas de Suzano que querem previsibilidade de clientes',
          'Indústrias que precisam de demanda B2B organizada',
          'Comércios e serviços que dependem da busca local',
        ],
        isNotFor: [
          'Quem quer só posts bonitos sem meta de venda',
          'Quem não tem como atender os contatos que chegarem',
        ],
      }}
      relatedLinks={[
        { label: 'Agência em Mogi das Cruzes', href: '/agencia-de-marketing-digital-mogi-das-cruzes' },
        { label: 'Tráfego pago no Alto Tietê', href: '/trafego-pago-mogi-das-cruzes' },
        { label: 'Criação de sites', href: '/criacao-de-sites-mogi-das-cruzes' },
        { label: 'Marketing para indústria', href: '/marketing-para-industria' },
      ]}
      ctaHeading="Vamos conversar sobre o marketing da sua empresa em Suzano?"
      faqItems={[
        { q: 'A OxBrand tem escritório em Suzano?', a: 'Nossa sede é em Mogi das Cruzes, a cerca de 15 minutos de Suzano. Atendemos empresas de Suzano com a mesma equipe, com reuniões presenciais ou online.' },
        { q: 'Quais serviços de marketing vocês oferecem em Suzano?', a: 'Tráfego pago no Google e no Meta, SEO local e Google Meu Negócio, criação de sites e landing pages, implementação de CRM Kommo no WhatsApp, social media e assessoria de marketing.' },
        { q: 'Vocês atendem indústrias de Suzano?', a: 'Sim. Para indústria trabalhamos geração de demanda B2B: páginas por linha de produto, conteúdo técnico, campanhas para compradores e CRM para o comercial acompanhar cada oportunidade.' },
        { q: 'Como sei se o marketing está trazendo resultado?', a: 'Todo contato chega com a campanha de origem marcada no CRM. O relatório mostra quantos contatos viraram venda e quanto custou cada cliente, não apenas alcance e curtidas.' },
      ]}
    />
  )
}
