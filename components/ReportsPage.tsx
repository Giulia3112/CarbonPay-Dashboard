'use client'

import { useState } from 'react'
import { FileText, Download, Calendar, TrendingUp, FileSpreadsheet } from 'lucide-react'

export default function ReportsPage() {
  const [selectedReport, setSelectedReport] = useState<string | null>(null)

  const reports = [
    {
      id: 'monthly',
      title: 'Relatório Mensal',
      description: 'Visão geral de todas as transações do mês',
      icon: Calendar,
      type: 'monthly',
    },
    {
      id: 'financial',
      title: 'Relatório Financeiro',
      description: 'Análise detalhada de receitas e despesas',
      icon: TrendingUp,
      type: 'financial',
    },
    {
      id: 'esg',
      title: 'Relatório ESG',
      description: 'Relatório de impacto ambiental e social',
      icon: FileText,
      type: 'esg',
    },
    {
      id: 'transactions',
      title: 'Exportação de Transações',
      description: 'Exportar todas as transações em CSV ou PDF',
      icon: FileSpreadsheet,
      type: 'export',
    },
  ]

  const handleExport = (reportId: string, format: 'csv' | 'pdf') => {
    // Implementação de exportação
    console.log(`Exportando ${reportId} como ${format}`)
    // Aqui você implementaria a lógica real de exportação
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Relatórios</h1>
        <p className="text-carbon-400">Gere e exporte relatórios detalhados</p>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reports.map((report) => {
          const Icon = report.icon
          return (
            <div
              key={report.id}
              className="glass-effect rounded-xl p-6 hover:neon-glow-sm transition-all duration-300"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 bg-neon-green/10 rounded-lg border border-neon-green/30">
                  <Icon className="w-6 h-6 text-neon-green" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white mb-1">{report.title}</h3>
                  <p className="text-sm text-carbon-400">{report.description}</p>
                </div>
              </div>

              {report.type === 'esg' ? (
                <div className="space-y-2">
                  <button
                    onClick={() => handleExport(report.id, 'pdf')}
                    className="w-full px-4 py-2 bg-neon-green/10 border border-neon-green/30 
                               rounded-lg text-neon-green hover:bg-neon-green/20 transition-colors
                               flex items-center justify-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Gerar Relatório ESG (PDF)
                  </button>
                  <p className="text-xs text-carbon-500 text-center">
                    Template pronto para investidores
                  </p>
                </div>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={() => handleExport(report.id, 'csv')}
                    className="flex-1 px-4 py-2 bg-dark-card border border-dark-border 
                             rounded-lg text-white hover:border-neon-green/30 transition-colors
                             flex items-center justify-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    CSV
                  </button>
                  <button
                    onClick={() => handleExport(report.id, 'pdf')}
                    className="flex-1 px-4 py-2 bg-neon-green/10 border border-neon-green/30 
                             rounded-lg text-neon-green hover:bg-neon-green/20 transition-colors
                             flex items-center justify-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    PDF
                  </button>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Quick Stats */}
      <div className="glass-effect rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Estatísticas Rápidas</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-sm text-carbon-400 mb-1">Relatórios Gerados</p>
            <p className="text-2xl font-bold text-white">47</p>
          </div>
          <div>
            <p className="text-sm text-carbon-400 mb-1">Exportações este Mês</p>
            <p className="text-2xl font-bold text-white">12</p>
          </div>
          <div>
            <p className="text-sm text-carbon-400 mb-1">Próximo Relatório</p>
            <p className="text-lg font-semibold text-white">01/06/2024</p>
          </div>
          <div>
            <p className="text-sm text-carbon-400 mb-1">Status</p>
            <p className="text-lg font-semibold text-neon-green">Ativo</p>
          </div>
        </div>
      </div>
    </div>
  )
}

