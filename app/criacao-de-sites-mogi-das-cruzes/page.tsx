import type { Metadata } from 'next'
import Link from 'next/link'
import { pageOg } from '@/lib/og'
import { SolutionPageTemplate } from '@/components/solution-page-template'
import { SitePerformanceTerminal } from '@/components/site-performance-terminal'

const DESC =
  'Criação de sites em Mogi das Cruzes: site rápido, pronto para o Google e para o WhatsApp, com SEO local e rastreio de lead. Agência com sede em Mogi. Fale conosco.'

export const metadata: Metadata = {
  title: 'Criação de Sites em Mogi das Cruzes | OxBrand',
  description: DESC,
  ...pageOg({ title: 'Criação de Sites em Mogi das Cruzes', description: DESC, path: '/criacao-de-sites-mogi-das-cruzes', subtitle: 'Sites em Mogi das Cruzes' }),
}

const CITIES = ['Mogi das Cruzes', 'Suzano', 'Itaquaquecetuba', 'Poá', 'Ferraz de Vasconcelos', 'Arujá', 'Guararema', 'Santa Isabel', 'Biritiba Mirim', 'Salesópolis']

const h2 = 'text-2xl sm:text-3xl font-bold text-zinc-900'
const p = 'text-zinc-700 leading-relaxed'
const a = 'text-primary hover:underline'

export default function Page() {
  return (
    <SolutionPageTemplate
      pageUrl="/criacao-de-sites-mogi-das-cruzes"
      serviceType="Criação de sites"
      cities={CITIES}
      breadcrumb="Criação de Sites em Mogi das Cruzes"
      metaDescription={DESC}
      tag="Sites em Mogi das Cruzes"
      headline="Criação de sites em Mogi das Cruzes"
      headlineHighlight="feitos para gerar cliente, não só para existir"
      subheadline="Site rápido no celular, encontrado no Google por quem procura o seu serviço em Mogi e no Alto Tietê, com WhatsApp e formulário que avisam de onde cada contato veio. Feito pela equipe da nossa sede em Mogi das Cruzes."
      extraSection={
        <>
          <section className="py-16 bg-white border-b border-zinc-200">
            <div className="max-w-3xl mx-auto px-6 flex flex-col gap-4">
              <h2 className={h2}>O que muda num site feito por uma agência de Mogi</h2>
              <p className={p}>
                Quem procura um serviço em Mogi das Cruzes digita o serviço e a cidade, ou o bairro. Um site que não fala de Mogi, do Alto Tietê e dos bairros que você atende não aparece para essa busca, por mais bonito que seja. Por isso cada site que criamos para empresas da região nasce com <strong>SEO local</strong>: páginas por serviço, endereço e área de atendimento marcados para o Google, ligação com o Google Meu Negócio e textos que respondem às perguntas reais de quem busca.
              </p>
              <p className={p}>
                A segunda diferença é medir. Todo formulário e todo botão de WhatsApp sai do site com rastreio de origem, então você sabe quantos contatos o site gerou no mês e se vieram do Google, do Instagram ou do anúncio. Site sem medição é custo; site medido é canal de venda.
              </p>

              <h2 className={`${h2} mt-8`}>O que vem em todo site</h2>
              <ul className="list-disc pl-6 flex flex-col gap-2 text-zinc-700 leading-relaxed">
                <li><strong>Velocidade de verdade:</strong> carregamento rápido no 4G, que é como a maioria do seu público entra. Google e cliente abandonam site lento.</li>
                <li><strong>SEO técnico e local:</strong> títulos, dados estruturados, sitemap, Search Console configurado e páginas pensadas para as buscas de Mogi e região.</li>
                <li><strong>Conversão:</strong> WhatsApp com mensagem pronta, formulário curto e chamadas claras em cada seção.</li>
                <li><strong>Rastreio:</strong> Google Tag Manager, GA4 e eventos de lead prontos para alimentar campanhas de <Link href="/trafego-pago-mogi-das-cruzes" className={a}>tráfego pago em Mogi das Cruzes</Link>.</li>
                <li><strong>Presença em IA:</strong> estrutura que ajuda ChatGPT, Gemini e a visão geral de IA do Google a entender e citar a sua empresa.</li>
                <li><strong>Autonomia:</strong> você é dono do domínio e do conteúdo, sem ficar preso à agência.</li>
              </ul>

              <h2 className={`${h2} mt-8`}>Quanto custa criar um site em Mogi das Cruzes</h2>
              <p className={p}>
                O valor depende de três coisas: quantidade de páginas, se o conteúdo é escrito por nós e se há integrações (CRM, agenda, catálogo). Uma página única de captação é um projeto; um site institucional com páginas por serviço e blog é outro. Explicamos as faixas e o que encarece em <Link href="/blog/quanto-custa-criar-um-site" className={a}>quanto custa criar um site</Link> e, para página de campanha, em <Link href="/blog/quanto-custa-uma-landing-page" className={a}>quanto custa uma landing page</Link>. O orçamento exato sai depois de uma conversa rápida sobre o seu objetivo.
              </p>

              <h2 className={`${h2} mt-8`}>Sites que já entregamos na região</h2>
              <p className={p}>
                Fizemos sites para empresas e profissionais de Mogi e do Alto Tietê, como o escritório BMR Advogados, a Comissão de Direito Empresarial da OAB Mogi, a Truck Center e a LBEL Telhas, entre dezenas de outros projetos no nosso <Link href="/portfolio" className={a}>portfólio</Link>. Atendemos também {CITIES.slice(1).join(', ')}.
              </p>
              <p className={p}>
                Se além do site você quer uma agência que cuide do digital inteiro, veja a nossa <Link href="/agencia-de-marketing-digital-mogi-das-cruzes" className={a}>agência de marketing digital em Mogi das Cruzes</Link>.
              </p>
            </div>
          </section>
          <SitePerformanceTerminal />
        </>
      }
      introTitle="Site é vendedor, não cartão de visita"
      intro="A maioria dos sites de empresas de Mogi foi feita para existir: uma vitrine bonita que ninguém encontra e que não avisa quando gera contato. O nosso método trata o site como o vendedor que trabalha 24 horas: aparece no Google para quem procura o seu serviço na região, carrega rápido no celular, leva para o WhatsApp com poucos toques e registra de onde veio cada cliente. Do planejamento ao lançamento, com a mesma equipe que cuida de SEO e tráfego pago na agência."
      steps={[
        { number: '01', title: 'Diagnóstico', description: 'Entendemos o que você vende, para quem e em quais cidades, e o que o Google mostra hoje para essas buscas.' },
        { number: '02', title: 'Estrutura e texto', description: 'Mapa de páginas por serviço e região e textos escritos para vender e para ranquear.' },
        { number: '03', title: 'Design e desenvolvimento', description: 'Layout próprio da sua marca, sem cara de modelo pronto, rápido no celular.' },
        { number: '04', title: 'Rastreio e SEO', description: 'GTM, GA4, Search Console, dados estruturados e eventos de lead antes de publicar.' },
        { number: '05', title: 'Lançamento e ajuste', description: 'Publicação, envio ao Google e leitura dos primeiros contatos para ajustar o que não converte.' },
      ]}
      features={[
        { title: 'Site institucional', description: 'Páginas por serviço, sobre, contato e blog, com SEO local para Mogi e região.' },
        { title: 'Landing page de captação', description: 'Página única focada numa oferta, para campanhas de Google e Meta Ads.' },
        { title: 'Site de profissional liberal', description: 'Advogados, médicos, arquitetos e consultores, dentro das regras de cada conselho.' },
        { title: 'Integração com CRM', description: 'Lead do site direto no Kommo, com origem marcada e resposta pelo WhatsApp.' },
        { title: 'Reforma de site existente', description: 'Quando o site atual é lento ou não aparece, refazemos sem perder o que já ranqueia.' },
        { title: 'Manutenção e evolução', description: 'Novas páginas, conteúdo e ajustes de conversão depois do lançamento.' },
      ]}
      audience={{
        isFor: [
          'Empresas de Mogi e do Alto Tietê que querem ser encontradas no Google',
          'Quem quer saber quantos clientes o site gera por mês',
          'Quem vai investir em anúncio e precisa de uma página que converta',
        ],
        isNotFor: [
          'Quem procura apenas o site mais barato possível',
          'Quem não pretende atualizar nem divulgar o site depois',
        ],
      }}
      relatedLinks={[
        { label: 'Desenvolvimento de sites', href: '/solucoes/desenvolvimento-de-sites' },
        { label: 'SEO', href: '/solucoes/seo' },
        { label: 'Tráfego pago em Mogi das Cruzes', href: '/trafego-pago-mogi-das-cruzes' },
        { label: 'Agência em Mogi das Cruzes', href: '/agencia-de-marketing-digital-mogi-das-cruzes' },
      ]}
      ctaHeading="Vamos criar o site que traz cliente para a sua empresa em Mogi?"
      faqItems={[
        { q: 'Quanto custa criar um site em Mogi das Cruzes?', a: 'Depende do número de páginas, de quem escreve o conteúdo e das integrações. Uma landing page de captação custa bem menos que um site institucional com páginas por serviço e blog. Passamos o orçamento exato depois de entender o seu objetivo, sem taxa escondida.' },
        { q: 'Quanto tempo leva para criar um site?', a: 'Uma landing page costuma ficar pronta em poucas semanas; um site institucional completo, em algumas semanas a mais, conforme o volume de páginas e a velocidade de aprovação do conteúdo.' },
        { q: 'O site já sai aparecendo no Google?', a: 'Ele sai pronto para o Google: SEO técnico, dados estruturados, sitemap e Search Console configurados. A posição nas buscas cresce com o tempo, com conteúdo e autoridade. Para aparecer de imediato, combinamos com Google Ads.' },
        { q: 'Vocês fazem site para empresas de Suzano e do Alto Tietê?', a: 'Sim. A sede é em Mogi das Cruzes e atendemos Suzano, Itaquaquecetuba, Poá, Ferraz de Vasconcelos, Arujá, Guararema, Santa Isabel, Biritiba Mirim e Salesópolis, além de projetos em todo o Brasil.' },
        { q: 'Posso atualizar o site sozinho depois?', a: 'Sim. O domínio e o conteúdo são seus, e deixamos o caminho para atualizações simples. Para evolução contínua, oferecemos manutenção.' },
      ]}
    />
  )
}
