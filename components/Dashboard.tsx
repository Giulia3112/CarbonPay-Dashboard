'use client'

import { DollarSign, Leaf, Building2, Trees, TrendingUp, Receipt } from 'lucide-react'
import MetricCard from './MetricCard'
import ChartCard from './ChartCard'
import RecentTransactions from './RecentTransactions'
import ImpactWidget from './ImpactWidget'

export default function Dashboard() {
  const metrics = [
    {
      title: 'Receita Total (Mês)',
      value: 'R$ 1.195.500',
      change: 12.5,
      trend: 'up' as const,
      icon: DollarSign,
      color: 'text-neon-green',
      bgColor: 'bg-neon-green/10',
    },
    {
      title: 'Receita Acumulada',
      value: 'R$ 6.235.000',
      change: 8.3,
      trend: 'up' as const,
      icon: DollarSign,
      color: 'text-carbon-400',
      bgColor: 'bg-carbon-800/20',
    },
    {
      title: 'Créditos Vendidos (tCO₂e)',
      value: '8.680',
      change: 15.2,
      trend: 'up' as const,
      icon: Leaf,
      color: 'text-neon-green',
      bgColor: 'bg-neon-green/10',
    },
    {
      title: 'Empresas Ativas',
      value: '24',
      change: 4,
      trend: 'up' as const,
      icon: Building2,
      color: 'text-carbon-400',
      bgColor: 'bg-carbon-800/20',
    },
    {
      title: 'Fazendas Contribuintes',
      value: '156',
      change: 12,
      trend: 'up' as const,
      icon: Trees,
      color: 'text-neon-green',
      bgColor: 'bg-neon-green/10',
    },
    {
      title: 'Transações em Andamento',
      value: '8',
      change: -2,
      trend: 'down' as const,
      icon: Receipt,
      color: 'text-carbon-400',
      bgColor: 'bg-carbon-800/20',
    },
    {
      title: 'Taxa Média (R$/tCO₂e)',
      value: 'R$ 138,00',
      change: 2.8,
      trend: 'up' as const,
      icon: TrendingUp,
      color: 'text-neon-green',
      bgColor: 'bg-neon-green/10',
    },
    {
      title: 'Ticket Médio',
      value: 'R$ 259.792',
      change: 5.1,
      trend: 'up' as const,
      icon: DollarSign,
      color: 'text-carbon-400',
      bgColor: 'bg-carbon-800/20',
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-carbon-400">Visão geral das operações da CarbonPay</p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      {/* Charts and Recent Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <ChartCard
            title="Volume de Créditos Vendidos"
            type="area"
            dataKey="volume"
            xAxisKey="month"
          />
          <ChartCard
            title="Origem dos Créditos por Bioma"
            type="pie"
            dataKey="value"
            xAxisKey="name"
          />
          <ChartCard
            title="Margem de Lucro por Tipo de Contrato"
            type="line"
            dataKey="margem"
            xAxisKey="month"
          />
        </div>

        <div className="space-y-6">
          <RecentTransactions />
          <ImpactWidget />
        </div>
      </div>
    </div>
  )
}

