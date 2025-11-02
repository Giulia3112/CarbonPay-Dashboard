'use client'

import Link from 'next/link'
import { ArrowRight, CheckCircle, Clock, XCircle } from 'lucide-react'
import { mockTransactions } from '@/lib/mockData'
import { format } from 'date-fns'
import ptBR from 'date-fns/locale/pt-BR'

export default function RecentTransactions() {
  const recent = mockTransactions.slice(0, 5)

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Concluída':
        return <CheckCircle className="w-4 h-4 text-neon-green" />
      case 'Pendente':
        return <Clock className="w-4 h-4 text-yellow-400" />
      case 'Cancelada':
        return <XCircle className="w-4 h-4 text-red-400" />
      default:
        return null
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Concluída':
        return 'bg-neon-green/10 text-neon-green border-neon-green/30'
      case 'Pendente':
        return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30'
      case 'Cancelada':
        return 'bg-red-500/10 text-red-400 border-red-500/30'
      default:
        return ''
    }
  }

  return (
    <div className="glass-effect rounded-xl p-6 hover:neon-glow-sm transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">Transações Recentes</h3>
        <Link
          href="/transactions"
          className="text-sm text-neon-green hover:text-neon-green-dark flex items-center gap-1 transition-colors"
        >
          Ver todas
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="space-y-3">
        {recent.map((transaction) => (
          <div
            key={transaction.id}
            className="p-3 bg-dark-card/50 rounded-lg border border-dark-border hover:border-neon-green/30 transition-colors"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <p className="text-sm font-medium text-white">{transaction.empresaCompradora}</p>
                <p className="text-xs text-carbon-400">{transaction.fazendaEmissora}</p>
              </div>
              {getStatusIcon(transaction.status)}
            </div>
            <div className="flex items-center justify-between mt-2">
              <div>
                <p className="text-xs text-carbon-500">
                  {transaction.quantidade.toLocaleString('pt-BR')} tCO₂e
                </p>
                <p className="text-sm font-semibold text-white mt-1">
                  R$ {transaction.valorTotal.toLocaleString('pt-BR')}
                </p>
              </div>
              <span
                className={`px-2 py-1 rounded-md text-xs font-medium border ${getStatusColor(
                  transaction.status
                )}`}
              >
                {transaction.status}
              </span>
            </div>
            <p className="text-xs text-carbon-500 mt-2">
              {format(transaction.dataTransacao, "dd 'de' MMM, yyyy", { locale: ptBR })}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

