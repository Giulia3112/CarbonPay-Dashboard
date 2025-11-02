'use client'

import { TreePine, Users, Recycle } from 'lucide-react'

export default function ImpactWidget() {
  const impactData = [
    {
      icon: TreePine,
      label: 'Hectares Financiados',
      value: '12.450',
      color: 'text-neon-green',
    },
    {
      icon: Users,
      label: 'Famílias Beneficiadas',
      value: '3.280',
      color: 'text-carbon-400',
    },
    {
      icon: Recycle,
      label: 'CO₂ Compensado (t)',
      value: '45.680',
      color: 'text-neon-green',
    },
  ]

  return (
    <div className="glass-effect rounded-xl p-6 bg-green-glow neon-glow-sm">
      <h3 className="text-lg font-semibold text-white mb-4">Impacto Gerado</h3>
      <div className="space-y-4">
        {impactData.map((item, index) => {
          const Icon = item.icon
          return (
            <div
              key={index}
              className="flex items-center gap-4 p-3 bg-dark-card/30 rounded-lg border border-dark-border/50"
            >
              <div className="p-2 bg-dark-surface rounded-lg">
                <Icon className={`w-5 h-5 ${item.color}`} />
              </div>
              <div className="flex-1">
                <p className="text-xs text-carbon-400">{item.label}</p>
                <p className="text-xl font-bold text-white mt-1">{item.value}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

