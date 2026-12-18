import type { Metadata } from 'next'
import Link from 'next/link'
import { pageOg } from '@/lib/og'
import { SolutionPageTemplate } from '@/components/solution-page-template'

const DESC =
  'Marketing para construtoras: leads qualificados com Google e Meta Ads, página por empreendimento e CRM no WhatsApp. Case LBEL: de R$ 0 a R$ 23 mi em 48 meses.'

export const metadata: Metadata = {
  title: 'Marketing para Construtoras: leads que viram venda | OxBrand',
  description: DESC,
  ...pageOg({ title: 'Marketing para Construtoras', description: DESC, path: '/marketing-para-construtoras', subtitle: 'Construção civil' }),
}

const h2 = 'text-2xl sm:text-3xl font-bold text-zinc-900'
const h3 = 'text-xl font-bold text-zinc-900 mt-4'
const p = 'text-zinc-700 leading-relaxed'
const a = 'text-primary hover:underline'

export default function Page() {
  return (
    <SolutionPageTemplate
      pageUrl="/marketing-para-construtoras"
      serviceType="Marketing para construtoras"
      breadcrumb="Marketing para Construtoras"
      metaDescription={DESC}
      tag="Construção civil"
      headline="Marketing para construtoras: leads qualificados"
      headlineHighlight="que viram visita, proposta e venda"
      subheadline="Agência de marketing para construtoras e incorporadoras com tráfego pago, página por empreendimento e CRM integrado ao WhatsApp. O objetivo não é encher o funil de cadastro, é abastecer o comercial com quem tem perfil e renda para comprar."
      extraSection={
        <section className="py-16 bg-white border-b border-zinc-200">
          <div className="max-w-3xl mx-auto px-6 flex flex-col gap-4">
            <h2 className={h2}>O que é marketing para construtoras, na prática</h2>
            <p className={p}>
              Marketing para construtoras é o sistema que leva o comprador certo até o empreendimento certo e acompanha esse contato até a assinatura. Ele junta quatro peças que quase sempre estão soltas: a <strong>geração de demanda</strong> (Google Ads, Meta Ads e busca orgânica), a <strong>página de conversão</strong> de cada empreendimento, o <strong>atendimento</strong> no WhatsApp com CRM e a <strong>medição</strong> que liga o investimento à venda de unidade.
            </p>
            <p className={p}>
              Quando uma dessas peças falta, o sintoma aparece no comercial: corretor reclamando de lead ruim, lead bom esfriando sem resposta, verba subindo sem que ninguém saiba quanto custa uma venda. Por isso o nosso trabalho começa pela pergunta que importa para a diretoria: quanto custa cada visita, cada proposta e cada contrato, e de qual campanha ele veio.
            </p>

            <h2 className={`${h2} mt-8`}>Como captar leads para construtoras e incorporadoras</h2>
            <p className={p}>
              Não existe canal único. Cada um tem um papel no funil de uma construtora, e a combinação muda com a fase da obra e o padrão do imóvel:
            </p>
            <ul className="list-disc pl-6 flex flex-col gap-2 text-zinc-700 leading-relaxed">
              <li><strong>Google Ads na região do empreendimento:</strong> captura quem já está procurando imóvel no bairro, na cidade ou na tipologia. É o lead de maior intenção e costuma ser o primeiro canal a pagar a conta.</li>
              <li><strong>Meta Ads (Instagram e Facebook):</strong> cria demanda onde ela ainda não existe. Funciona muito bem em lançamento, com criativo de planta, decorado e condição de pagamento, e com público montado por renda provável e localização.</li>
              <li><strong>Busca orgânica e Google Meu Negócio:</strong> o comprador pesquisa a construtora antes de visitar. Avaliações, fotos de obra entregue e conteúdo respondendo dúvidas de financiamento sustentam a confiança e baixam o custo da mídia ao longo do tempo.</li>
              <li><strong>Base própria:</strong> quem não comprou no lançamento pode comprar no estoque. Uma base bem cuidada no CRM vira campanha de remarketing e de lista, com custo perto de zero.</li>
            </ul>
            <p className={p}>
              O passo a passo completo, com custo por lead, qualificação e roteiro de atendimento, está no guia <Link href="/blog/leads-para-construtoras" className={a}>leads para construtoras</Link>. A parte de campanhas, com estrutura, verba e metas, está em <Link href="/blog/trafego-pago-para-construcao-civil" className={a}>tráfego pago para construção civil</Link>.
            </p>

            <h2 className={`${h2} mt-8`}>Qualificação de leads: onde a construtora ganha ou perde a venda</h2>
            <p className={p}>
              Lead de imóvel é caro e esfria rápido. A mesma pessoa preenche formulário de três construtoras na mesma noite, e quem responde primeiro, com informação útil, sai na frente. A qualificação acontece em três momentos:
            </p>
            <h3 className={h3}>1. Na entrada da campanha</h3>
            <p className={p}>
              A oferta e a segmentação já filtram. Anúncio que mostra faixa de preço, metragem e bairro atrai menos curioso do que anúncio genérico de "realize o sonho da casa própria". Menos lead, mais venda.
            </p>
            <h3 className={h3}>2. Na página do empreendimento</h3>
            <p className={p}>
              Cada empreendimento precisa de página própria, rápida no celular, com localização, tipologias, condições e um formulário que pergunta o que o corretor precisa saber: faixa de renda, uso de FGTS, prazo de mudança. A home da construtora não faz esse trabalho.
            </p>
            <h3 className={h3}>3. No atendimento pelo WhatsApp</h3>
            <p className={p}>
              O lead cai no CRM com a campanha de origem marcada, recebe resposta em minutos e é distribuído para o corretor certo. Somos parceiros Top 5% do Kommo no Brasil e montamos esse fluxo com funil por empreendimento, tarefas de retorno e motivo de perda registrado. Veja como funciona em <Link href="/blog/crm-integrado-ao-whatsapp" className={a}>CRM integrado ao WhatsApp</Link>.
            </p>

            <h2 className={`${h2} mt-8`}>Mídia paga para construtoras: quanto investir</h2>
            <p className={p}>
              A verba certa sai da conta de trás para frente: meta de unidades vendidas, taxa de conversão de visita em venda, de lead em visita e custo por lead da região. Com esses quatro números o investimento deixa de ser palpite. No começo, a conta é feita com referência de mercado; em poucas semanas de campanha rodando, ela passa a ser feita com os números da própria construtora.
            </p>
            <p className={p}>
              O indicador que decide a verba não é o custo por lead, é o <strong>custo por visita qualificada</strong>. Um lead de R$ 40 que nunca agenda visita sai mais caro que um de R$ 120 que vira proposta. Se quiser fazer a conta de retorno da sua mídia, use a nossa <Link href="/blog/como-calcular-roas" className={a}>calculadora de ROAS</Link>.
            </p>

            <h2 className={`${h2} mt-8`}>Prova: LBEL Telhas, construção civil</h2>
            <p className={p}>
              A LBEL Telhas, do setor de construção civil, saiu de R$ 0 para R$ 23 milhões em 48 meses com site, CRM, social e tráfego direcionado ao WhatsApp, com ROAS de 54,12. É o mesmo método que aplicamos em construtoras: demanda medida do anúncio até a venda. O case completo está em <Link href="/nossos-clientes/lbel-telhas" className={a}>LBEL Telhas</Link>.
            </p>

            <h2 className={`${h2} mt-8`}>Construtora, incorporadora ou imobiliária?</h2>
            <p className={p}>
              O método é o mesmo, a régua muda. Para a <strong>construtora</strong>, o foco é obra entregue, reputação regional e venda de estoque e de unidades na planta. Para a <strong>incorporadora</strong>, é o lançamento e o VGV, com ciclo longo e nutrição; veja <Link href="/marketing-para-incorporadoras" className={a}>marketing para incorporadoras</Link>. Para a <strong>imobiliária</strong>, é captação de imóvel e giro de carteira; veja <Link href="/marketing-imobiliario" className={a}>marketing imobiliário</Link>.
            </p>
          </div>
        </section>
      }
      introTitle="Foco em venda de unidade, não em volume de cadastro"
      intro="Construtora não precisa de mais lead, precisa de mais visita qualificada e mais contrato assinado. A OxBrand monta o marketing da construtora como engenharia de resultado: leitura do empreendimento e do comprador real do ticket, campanhas no Google e no Meta separadas por intenção, página de conversão por empreendimento, CRM no WhatsApp com resposta em minutos e um painel que mostra custo por visita, proposta e venda. Atendemos construtoras de todo o Brasil a partir de Mogi das Cruzes."
      steps={[
        { number: '01', title: 'Lead que não tem perfil', description: 'Curioso e comprador sem renda para o ticket entopem o funil e o corretor para de confiar no marketing.' },
        { number: '02', title: 'Resposta lenta', description: 'O contato chega à noite e é respondido no dia seguinte. A essa altura, outra construtora já agendou a visita.' },
        { number: '03', title: 'Ninguém sabe o custo da venda', description: 'Relatório mostra clique e cadastro. A diretoria não sabe quanto o marketing custou por unidade vendida.' },
        { number: '04', title: 'Dependência de plantão e indicação', description: 'Sem demanda própria, a venda oscila com a sorte do mês e com a imobiliária parceira.' },
      ]}
      features={[
        { title: 'Google Ads por empreendimento', description: 'Campanhas de pesquisa na região do imóvel para captar quem já procura, com termos negativos que cortam aluguel, emprego e curioso.' },
        { title: 'Meta Ads para lançamento e estoque', description: 'Criativos de planta, decorado e condição, com público por região e renda provável e testes semanais de oferta.' },
        { title: 'Página de conversão por obra', description: 'Landing page rápida com localização, tipologias, condições e formulário que já qualifica faixa de renda e prazo.' },
        { title: 'CRM Kommo no WhatsApp', description: 'Lead com origem marcada, distribuição automática para o corretor, tarefas de retorno e motivo de perda registrado.' },
        { title: 'SEO e Google Meu Negócio', description: 'Presença orgânica para o nome da construtora e dos empreendimentos, com avaliação e fotos de obra entregue.' },
        { title: 'Painel de visita e venda', description: 'Custo por lead, por visita, por proposta e por contrato, por campanha e por empreendimento.' },
      ]}
      audience={{
        isFor: [
          'Construtoras com empreendimento em obra ou estoque para vender',
          'Quem quer saber quanto o marketing custa por unidade vendida',
          'Times comerciais prontos para responder lead no mesmo dia',
          'Construtoras que querem sair da dependência de plantão e indicação',
        ],
        isNotFor: [
          'Quem busca volume de cadastro sem compromisso com venda',
          'Quem não tem estrutura para atender o lead que chega',
          'Quem espera resultado sem verba de mídia e sem processo',
        ],
      }}
      relatedLinks={[
        { label: 'Leads para construtoras', href: '/blog/leads-para-construtoras' },
        { label: 'Tráfego pago para construção civil', href: '/blog/trafego-pago-para-construcao-civil' },
        { label: 'Marketing para incorporadoras', href: '/marketing-para-incorporadoras' },
        { label: 'Case LBEL Telhas', href: '/nossos-clientes/lbel-telhas' },
      ]}
      ctaHeading="Quer saber quanto custa uma venda no seu próximo empreendimento?"
      faqItems={[
        { q: 'O que faz uma agência de marketing para construtora?', a: 'Gera demanda qualificada para os empreendimentos com Google Ads, Meta Ads e busca orgânica, cria a página de conversão de cada obra, organiza o atendimento no WhatsApp com CRM e mede o custo por visita, proposta e venda. O entregável é unidade vendida, não relatório de clique.' },
        { q: 'Como gerar leads qualificados para construtora?', a: 'Com oferta e segmentação que já filtram (preço, metragem, bairro), página do empreendimento que pergunta faixa de renda e prazo, e resposta em minutos pelo WhatsApp com CRM. A qualidade do lead se define na entrada da campanha, não depois.' },
        { q: 'Qual o melhor canal de marketing para construtora?', a: 'Google Ads costuma ser o primeiro a pagar a conta, porque captura quem já procura imóvel na região. Meta Ads é o canal de criar demanda, forte em lançamento. Busca orgânica e Google Meu Negócio reduzem o custo ao longo do tempo. A combinação muda com a fase da obra.' },
        { q: 'Quanto uma construtora deve investir em marketing?', a: 'A verba sai da meta de vendas: unidades desejadas, taxa de conversão de visita em venda e de lead em visita, e custo por lead da região. Com esses números a verba vira cálculo. O indicador que decide é o custo por visita qualificada, não o custo por lead.' },
        { q: 'Vocês atendem construtoras fora de Mogi das Cruzes?', a: 'Sim. A sede é em Mogi das Cruzes, no Alto Tietê, e atendemos construtoras e incorporadoras de todo o Brasil, com campanhas segmentadas pela região de cada empreendimento.' },
      ]}
    />
  )
}
