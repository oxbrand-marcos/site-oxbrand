'use client'

import { useState } from 'react'

/**
 * Calculadora de ROAS do post /blog/como-calcular-roas.
 * Calcula ROAS, ROI sobre a margem e ROAS de equilíbrio (1 ÷ margem).
 * Regra de copy da casa: sem travessão no texto visível.
 */

function toNumber(v: string): number {
  const clean = v.replace(/\./g, '').replace(',', '.').replace(/[^\d.]/g, '')
  const n = parseFloat(clean)
  return Number.isFinite(n) ? n : 0
}

const brl = (n: number) =>
  n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })
const dec = (n: number, d = 2) => n.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d })

export function RoasCalculator() {
  const [invest, setInvest] = useState('10.000')
  const [receita, setReceita] = useState('40.000')
  const [margem, setMargem] = useState('30')

  const i = toNumber(invest)
  const r = toNumber(receita)
  const m = toNumber(margem) / 100

  const roas = i > 0 ? r / i : 0
  const lucroBruto = r * m
  const resultado = lucroBruto - i
  const roi = i > 0 ? resultado / i : 0
  const roasEquilibrio = m > 0 ? 1 / m : 0
  const valido = i > 0 && r > 0 && m > 0

  let veredito = ''
  if (valido) {
    if (roas < roasEquilibrio) veredito = 'Abaixo do ROAS de equilíbrio: a campanha está pagando para vender. Reveja oferta, público ou verba antes de escalar.'
    else if (roas < roasEquilibrio * 1.3) veredito = 'Pouco acima do equilíbrio: a campanha se paga, mas com folga curta. Qualquer alta no custo por clique vira prejuízo.'
    else veredito = 'Acima do equilíbrio com folga: há espaço para testar aumento de verba, sempre acompanhando a margem real.'
  }

  const field = 'w-full border border-zinc-300 bg-white px-3 py-2.5 text-zinc-900 text-base focus:outline-none focus:border-primary'

  return (
    <section id="calculadora-roas" aria-label="Calculadora de ROAS" className="border border-zinc-200 bg-zinc-50 p-6 flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <span className="mono-tag text-primary/70">Ferramenta gratuita</span>
        <h2 className="text-xl font-bold text-zinc-900">Calculadora de ROAS, ROI e ROAS de equilíbrio</h2>
        <p className="text-sm text-zinc-600">Preencha com os números do mês. A conta é feita aqui no navegador, nada é enviado.</p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <label className="flex flex-col gap-1.5 text-sm text-zinc-700">
          Investimento em anúncios (R$)
          <input inputMode="decimal" className={field} value={invest} onChange={(e) => setInvest(e.target.value)} />
        </label>
        <label className="flex flex-col gap-1.5 text-sm text-zinc-700">
          Receita atribuída aos anúncios (R$)
          <input inputMode="decimal" className={field} value={receita} onChange={(e) => setReceita(e.target.value)} />
        </label>
        <label className="flex flex-col gap-1.5 text-sm text-zinc-700">
          Margem de contribuição (%)
          <input inputMode="decimal" className={field} value={margem} onChange={(e) => setMargem(e.target.value)} />
        </label>
      </div>

      <div className="grid sm:grid-cols-3 gap-4" aria-live="polite">
        <div className="bg-white border border-zinc-200 p-4">
          <p className="text-xs uppercase tracking-widest text-zinc-500">ROAS</p>
          <p className="text-2xl font-bold text-zinc-900">{valido ? `${dec(roas)}x` : '...'}</p>
          <p className="text-xs text-zinc-500">receita ÷ investimento</p>
        </div>
        <div className="bg-white border border-zinc-200 p-4">
          <p className="text-xs uppercase tracking-widest text-zinc-500">ROI sobre a margem</p>
          <p className={`text-2xl font-bold ${valido && roi < 0 ? 'text-red-600' : 'text-zinc-900'}`}>{valido ? `${dec(roi * 100, 0)}%` : '...'}</p>
          <p className="text-xs text-zinc-500">{valido ? `resultado de ${brl(resultado)}` : 'lucro ÷ investimento'}</p>
        </div>
        <div className="bg-white border border-zinc-200 p-4">
          <p className="text-xs uppercase tracking-widest text-zinc-500">ROAS de equilíbrio</p>
          <p className="text-2xl font-bold text-zinc-900">{valido ? `${dec(roasEquilibrio)}x` : '...'}</p>
          <p className="text-xs text-zinc-500">1 ÷ margem, abaixo disso dá prejuízo</p>
        </div>
      </div>

      {veredito && <p className="text-sm text-zinc-800 border-l-2 border-primary pl-4">{veredito}</p>}
    </section>
  )
}
