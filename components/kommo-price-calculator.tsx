'use client'

import { useState } from 'react'

/**
 * Calculadora de custo do Kommo em reais, do post /blog/kommo-planos-e-precos.
 * Preços da tabela em português (Básico 20, Avançado 30, Pro 45 por usuário/mês, em USD),
 * conferidos em 12/11/2026. Ciclo mínimo de 6 meses.
 * Regra de copy da casa: sem travessão no texto visível.
 */

const PLANS = [
  { id: 'basico', label: 'Básico', usd: 20 },
  { id: 'avancado', label: 'Avançado', usd: 30 },
  { id: 'pro', label: 'Pro', usd: 45 },
] as const

const CYCLES = [6, 9, 12, 24]

function toNumber(v: string): number {
  const n = parseFloat(v.replace(/\./g, '').replace(',', '.').replace(/[^\d.]/g, ''))
  return Number.isFinite(n) ? n : 0
}

const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2 })
const usd = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

export function KommoPriceCalculator() {
  const [plan, setPlan] = useState<(typeof PLANS)[number]['id']>('avancado')
  const [users, setUsers] = useState('3')
  const [cycle, setCycle] = useState(6)
  const [rate, setRate] = useState('5,74')

  const p = PLANS.find((x) => x.id === plan)!
  const u = Math.max(0, Math.round(toNumber(users)))
  const r = toNumber(rate)
  const mensalUsd = p.usd * u
  const cicloUsd = mensalUsd * cycle
  const valido = u > 0 && r > 0

  const field = 'w-full border border-zinc-300 bg-white px-3 py-2.5 text-zinc-900 text-base focus:outline-none focus:border-primary'

  return (
    <section id="calculadora-kommo" aria-label="Calculadora de preço do Kommo em reais" className="border border-zinc-200 bg-zinc-50 p-6 flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <span className="mono-tag text-primary/70">Ferramenta gratuita</span>
        <h2 className="text-xl font-bold text-zinc-900">Calculadora: quanto o Kommo custa em reais para o seu time</h2>
        <p className="text-sm text-zinc-600">Escolha o plano, o número de usuários e o ciclo. Ajuste o dólar do dia. A conta é feita aqui no navegador.</p>
      </div>

      <div className="grid sm:grid-cols-4 gap-4 items-end">
        <label className="flex flex-col gap-1.5 text-sm text-zinc-700">
          Plano
          <select className={field} value={plan} onChange={(e) => setPlan(e.target.value as typeof plan)}>
            {PLANS.map((x) => (
              <option key={x.id} value={x.id}>{`${x.label} (US$ ${x.usd})`}</option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1.5 text-sm text-zinc-700">
          Usuários
          <input inputMode="numeric" className={field} value={users} onChange={(e) => setUsers(e.target.value)} />
        </label>
        <label className="flex flex-col gap-1.5 text-sm text-zinc-700">
          Ciclo (meses)
          <select className={field} value={cycle} onChange={(e) => setCycle(Number(e.target.value))}>
            {CYCLES.map((c) => (
              <option key={c} value={c}>{c} meses</option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1.5 text-sm text-zinc-700">
          Dólar (R$)
          <input inputMode="decimal" className={field} value={rate} onChange={(e) => setRate(e.target.value)} />
        </label>
      </div>

      <div className="grid sm:grid-cols-3 gap-4" aria-live="polite">
        <div className="bg-white border border-zinc-200 p-4">
          <p className="text-xs uppercase tracking-widest text-zinc-500">Por usuário/mês</p>
          <p className="text-2xl font-bold text-zinc-900">{r > 0 ? brl(p.usd * r) : '...'}</p>
          <p className="text-xs text-zinc-500">{usd(p.usd)} na tabela</p>
        </div>
        <div className="bg-white border border-zinc-200 p-4">
          <p className="text-xs uppercase tracking-widest text-zinc-500">Time por mês</p>
          <p className="text-2xl font-bold text-zinc-900">{valido ? brl(mensalUsd * r) : '...'}</p>
          <p className="text-xs text-zinc-500">{valido ? `${u} × ${usd(p.usd)} = ${usd(mensalUsd)}` : 'usuários × plano'}</p>
        </div>
        <div className="bg-white border border-zinc-200 p-4">
          <p className="text-xs uppercase tracking-widest text-zinc-500">Total do ciclo</p>
          <p className="text-2xl font-bold text-zinc-900">{valido ? brl(cicloUsd * r) : '...'}</p>
          <p className="text-xs text-zinc-500">{valido ? `${usd(cicloUsd)} em ${cycle} meses` : 'valor contratado'}</p>
        </div>
      </div>

      <p className="text-xs text-zinc-500">
        Referência sem desconto de ciclo: ciclos de 9, 12 e 24 meses costumam ter valor menor por usuário, confirmado pelo Kommo na proposta. O valor final em real é fechado no dia da contratação.
      </p>
    </section>
  )
}
