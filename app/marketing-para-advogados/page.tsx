import type { Metadata } from 'next'
import { pageOg } from '@/lib/og'
import { SolutionPageTemplate } from '@/components/solution-page-template'

const DESC = 'Marketing jurídico dentro do Provimento 205/2021 da OAB: autoridade, conteúdo e captação ética de clientes. Diagnóstico gratuito.'

export const metadata: Metadata = {
  title: 'Marketing para Advogados: ético e eficaz | OxBrand',
  description: DESC,
  ...pageOg({ title: 'Marketing para Advogados', description: DESC, path: '/marketing-para-advogados', subtitle: 'Marketing Jurídico' }),
}

export default function Page() {
  return (
    <SolutionPageTemplate
      pageUrl="/marketing-para-advogados"
      serviceType="Marketing jurídico"
      breadcrumb="Marketing para Advogados"
      metaDescription={DESC}
      tag="Marketing Jurídico"
      headline="Marketing para Advogados: autoridade e clientes,"
      headlineHighlight="dentro das regras da OAB"
      subheadline="Nem tímido a ponto de não gerar cliente, nem agressivo a ponto de expor o escritório. Marketing jurídico com autoridade e segurança ética, dentro do Provimento 205/2021 da OAB."
      extraSection={
        <section className="py-16 bg-white border-b border-zinc-200">
          <div className="max-w-3xl mx-auto px-6 flex flex-col gap-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900">Marketing para advogados dentro das regras da OAB</h2>
            <p className="text-zinc-700 leading-relaxed">Marketing jurídico não é propaganda de serviço nem promessa de resultado. O marketing para advogados que estruturamos é baseado em autoridade e informação: conteúdo que esclarece dúvidas reais, presença digital sóbria e captação por relevância, sempre dentro do Provimento 205/2021 da OAB, sem mercantilização da advocacia nem captação indevida de clientela.</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 mt-6">Os quatro pilares do marketing para advogados</h2>
            <p className="text-zinc-700 leading-relaxed"><strong>1. Ser encontrado por quem tem o problema.</strong> A maior parte dos clientes de um escritório começa com uma busca no Google: "advogado trabalhista em Mogi", "como funciona o inventário", "posso ser demitido estando de atestado". Páginas por área de atuação e artigos que respondem essas perguntas colocam o escritório na frente de quem precisa, sem abordagem ativa. Detalhamos o método em <a href="/blog/marketing-juridico" className="text-primary hover:underline">marketing jurídico</a>.</p>
            <p className="text-zinc-700 leading-relaxed"><strong>2. Anunciar com moderação.</strong> O Provimento 205/2021 permite impulsionamento e anúncio no Google, desde que informativos e sem promessa de resultado. Bem feito, o anúncio leva o cliente para um conteúdo útil, não para uma oferta. Explicamos o que pode e o que não pode em <a href="/blog/google-ads-para-advogados" className="text-primary hover:underline">Google Ads para advogados</a> e em <a href="/blog/trafego-pago-para-advogados" className="text-primary hover:underline">tráfego pago para advogados</a>.</p>
            <p className="text-zinc-700 leading-relaxed"><strong>3. Não perder o contato que chega.</strong> Escritório que demora a responder perde o cliente para o colega que respondeu antes. Um CRM ligado ao WhatsApp registra cada consulta, a área do Direito e o andamento até o contrato de honorários. Veja <a href="/blog/crm-para-advogados" className="text-primary hover:underline">CRM para advogados</a>.</p>
            <p className="text-zinc-700 leading-relaxed"><strong>4. Reputação que se comprova.</strong> Identidade visual sóbria, site rápido, perfil no Google com avaliações e presença coerente nas redes. É o que o cliente confere antes de ligar. Fizemos isso, por exemplo, para o escritório BMR Advogados e para a Comissão de Direito Empresarial da OAB Mogi, cujos cases estão em <a href="/nossos-clientes" className="text-primary hover:underline">nossos clientes</a>.</p>
          </div>
        </section>
      }
      introTitle="Autoridade, não mercantilização"
      intro="Todo advogado sabe que precisa ser encontrado, e todo advogado tem medo de cruzar a linha da OAB. É aí que a maioria das agências erra: ou faz um marketing tímido demais, que não gera cliente, ou agressivo demais, que expõe o escritório a um processo ético. A OxBrand respeita o Provimento 205/2021: nada de mercantilização, sensacionalismo ou promessa de resultado. A régua é simples: construímos autoridade, não vendemos ações. Todo conteúdo passa por essa lente antes de ir ao ar, e a estratégia é revisada com você para que o escritório fique protegido."
      steps={[
        { number: '01', title: 'Conteúdo de autoridade', description: 'Artigos e materiais que respondem às dúvidas reais de quem tem um problema jurídico. Quem esclarece, é procurado.' },
        { number: '02', title: 'SEO jurídico', description: 'Sua página encontrada por quem busca a área do seu escritório, sem depender de anúncio agressivo.' },
        { number: '03', title: 'Copy sóbria e técnica', description: 'Textos que informam e transmitem competência, sem promessa nem apelo emocional barato.' },
        { number: '04', title: 'CRM e atendimento', description: 'O contato que chega não se perde: funil organizado, resposta rápida e acompanhamento profissional.' },
      ]}
      features={[
        { title: 'Direito Trabalhista', description: 'Conteúdo e presença para escritórios trabalhistas, no tom técnico e ético que a área exige.' },
        { title: 'Direito Empresarial', description: 'Autoridade para quem assessora empresas, societário e contencioso estratégico.' },
        { title: 'Direito Tributário', description: 'Posicionamento para uma área técnica, com conteúdo que educa e gera confiança.' },
        { title: 'Direito de Família', description: 'Comunicação sensível e sóbria para um público que decide pela confiança.' },
        { title: 'Previdenciário e Imobiliário', description: 'Captação por relevância nas áreas de maior busca do público final.' },
        { title: 'Escritórios full-service', description: 'Estratégia integrada para bancas com múltiplas áreas de atuação.' },
      ]}
      audience={{
        isFor: [
          'Você quer ser encontrado pelos clientes certos, com autoridade.',
          'Faz questão de crescer respeitando o Código de Ética da OAB.',
          'Entende que, no Direito, reputação é o ativo mais valioso.',
        ],
        isNotFor: [
          'Procura captação agressiva ou promessa de ganho de causa.',
          'Quer comparar-se a colegas ou tratar o serviço como mercadoria.',
          'Espera resultado sem construção de autoridade ao longo do tempo.',
        ],
      }}
      relatedLinks={[
        { label: 'Marketing jurídico', href: '/blog/marketing-juridico' },
        { label: 'CRM para advogados', href: '/blog/crm-para-advogados' },
        { label: 'Google Ads para advogados', href: '/blog/google-ads-para-advogados' },
        { label: 'Agência em Mogi das Cruzes', href: '/agencia-de-marketing-digital-mogi-das-cruzes' },
      ]}
      ctaHeading="Pronto para ser encontrado pelos clientes certos?"
      faqItems={[
        { q: 'Advogado pode fazer marketing digital?', a: 'Pode, sim, desde que dentro do Provimento 205/2021 da OAB. É permitido marketing de conteúdo informativo, presença digital sóbria e publicidade com moderação. O que é vedado é a captação mercantilizada, a promessa de resultado e o sensacionalismo.' },
        { q: 'O que não pode no marketing jurídico?', a: 'Promessa de ganho de causa, comparação com colegas, sensacionalismo, tratar o serviço como mercadoria e captação agressiva de clientela. Todo o nosso trabalho é desenhado para ficar do lado seguro dessa linha.' },
        { q: 'Como um escritório consegue clientes pela internet, então?', a: 'Construindo autoridade. Conteúdo que educa sobre direitos faz com que quem tem um problema jurídico encontre e confie no seu escritório, de forma ética e sustentável.' },
        { q: 'Vocês atendem escritórios de fora de Mogi das Cruzes?', a: 'Sim. Somos uma agência de marketing digital em Mogi das Cruzes com atuação nacional, atendemos advogados e escritórios em todo o Brasil.' },
      ]}
    />
  )
}
