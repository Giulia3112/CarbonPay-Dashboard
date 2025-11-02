'use client'

import { useState, useMemo } from 'react'
import { Search, Filter, Download, Eye, Calendar, Building2 } from 'lucide-react'
import { mockTransactions } from '@/lib/mockData'
import { format } from 'date-fns'
import ptBR from 'date-fns/locale/pt-BR'
import type { Transaction } from '@/lib/mockData'

export default function TransactionsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [dateFilter, setDateFilter] = useState<string>('all')
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null)

  const filteredTransactions = useMemo(() => {
    return mockTransactions.filter((transaction) => {
      const matchesSearch =
        transaction.empresaCompradora.toLowerCase().includes(searchTerm.toLowerCase()) ||
        transaction.fazendaEmissora.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesStatus = statusFilter === 'all' || transaction.status === statusFilter
      // Date filter logic would go here
      return matchesSearch && matchesStatus
    })
  }, [searchTerm, statusFilter, dateFilter])

  const exportToCSV = () => {
    const headers = ['Empresa', 'Fazenda', 'Quantidade (tCO₂e)', 'Valor (R$)', 'Data', 'Status']
    const rows = filteredTransactions.map((t) => [
      t.empresaCompradora,
      t.fazendaEmissora,
      t.quantidade,
      t.valorTotal,
      format(t.dataTransacao, 'dd/MM/yyyy'),
      t.status,
    ])

    const csvContent = [headers, ...rows].map((row) => row.join(',')).join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = `transacoes_${new Date().toISOString().split('T')[0]}.csv`
    link.click()
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Transações</h1>
          <p className="text-carbon-400">Gerencie todas as transações de créditos de carbono</p>
        </div>
        <button
          onClick={exportToCSV}
          className="flex items-center gap-2 px-4 py-2 bg-neon-green/10 border border-neon-green/30 
                     text-neon-green rounded-lg hover:bg-neon-green/20 transition-colors"
        >
          <Download className="w-4 h-4" />
          Exportar CSV
        </button>
      </div>

      {/* Filters */}
      <div className="glass-effect rounded-xl p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-carbon-500" />
            <input
              type="text"
              placeholder="Buscar transação..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-dark-card border border-dark-border rounded-lg
                       text-white placeholder-carbon-500 focus:outline-none 
                       focus:border-neon-green focus:ring-1 focus:ring-neon-green w-full"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 bg-dark-card border border-dark-border rounded-lg
                     text-white focus:outline-none focus:border-neon-green focus:ring-1 focus:ring-neon-green"
          >
            <option value="all">Todos os Status</option>
            <option value="Concluída">Concluída</option>
            <option value="Pendente">Pendente</option>
            <option value="Cancelada">Cancelada</option>
          </select>

          <select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="px-4 py-2 bg-dark-card border border-dark-border rounded-lg
                     text-white focus:outline-none focus:border-neon-green focus:ring-1 focus:ring-neon-green"
          >
            <option value="all">Todo o Período</option>
            <option value="today">Hoje</option>
            <option value="week">Esta Semana</option>
            <option value="month">Este Mês</option>
            <option value="year">Este Ano</option>
          </select>

          <button className="flex items-center justify-center gap-2 px-4 py-2 bg-dark-card border border-dark-border 
                           rounded-lg text-white hover:border-neon-green/30 transition-colors">
            <Filter className="w-4 h-4" />
            Mais Filtros
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="glass-effect rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-dark-surface border-b border-dark-border">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-carbon-400 uppercase tracking-wider">
                  Empresa Compradora
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-carbon-400 uppercase tracking-wider">
                  Fazenda Emissora
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-carbon-400 uppercase tracking-wider">
                  Quantidade (tCO₂e)
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-carbon-400 uppercase tracking-wider">
                  Valor Total (R$)
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-carbon-400 uppercase tracking-wider">
                  Data
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-carbon-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-carbon-400 uppercase tracking-wider">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-border">
              {filteredTransactions.map((transaction) => (
                <tr
                  key={transaction.id}
                  className="hover:bg-dark-card/50 transition-colors cursor-pointer"
                  onClick={() => setSelectedTransaction(transaction)}
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-carbon-500" />
                      <span className="text-white font-medium">{transaction.empresaCompradora}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-carbon-300">
                    {transaction.fazendaEmissora}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-white font-medium">
                    {transaction.quantidade.toLocaleString('pt-BR')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-white font-semibold">
                    R$ {transaction.valorTotal.toLocaleString('pt-BR')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-carbon-400">
                    {format(transaction.dataTransacao, "dd/MM/yyyy", { locale: ptBR })}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        transaction.status === 'Concluída'
                          ? 'bg-neon-green/10 text-neon-green border border-neon-green/30'
                          : transaction.status === 'Pendente'
                          ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/30'
                          : 'bg-red-500/10 text-red-400 border border-red-500/30'
                      }`}
                    >
                      {transaction.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        setSelectedTransaction(transaction)
                      }}
                      className="p-2 text-carbon-400 hover:text-neon-green transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Transaction Detail Modal */}
      {selectedTransaction && (
        <TransactionDetailModal
          transaction={selectedTransaction}
          onClose={() => setSelectedTransaction(null)}
        />
      )}
    </div>
  )
}

function TransactionDetailModal({
  transaction,
  onClose,
}: {
  transaction: Transaction
  onClose: () => void
}) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="glass-effect rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Detalhes da Transação</h2>
          <button
            onClick={onClose}
            className="text-carbon-400 hover:text-white transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-carbon-400">Empresa Compradora</label>
              <p className="text-white font-medium">{transaction.empresaCompradora}</p>
            </div>
            <div>
              <label className="text-sm text-carbon-400">Fazenda Emissora</label>
              <p className="text-white font-medium">{transaction.fazendaEmissora}</p>
            </div>
            <div>
              <label className="text-sm text-carbon-400">Quantidade</label>
              <p className="text-white font-medium">
                {transaction.quantidade.toLocaleString('pt-BR')} tCO₂e
              </p>
            </div>
            <div>
              <label className="text-sm text-carbon-400">Valor Total</label>
              <p className="text-white font-semibold text-lg">
                R$ {transaction.valorTotal.toLocaleString('pt-BR')}
              </p>
            </div>
            <div>
              <label className="text-sm text-carbon-400">Data da Transação</label>
              <p className="text-white font-medium">
                {format(transaction.dataTransacao, "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
              </p>
            </div>
            <div>
              <label className="text-sm text-carbon-400">Status</label>
              <p className="text-white font-medium">{transaction.status}</p>
            </div>
            <div>
              <label className="text-sm text-carbon-400">Tipo de Crédito</label>
              <p className="text-white font-medium">{transaction.tipoCredito}</p>
            </div>
            <div>
              <label className="text-sm text-carbon-400">Bioma</label>
              <p className="text-white font-medium">{transaction.bioma}</p>
            </div>
          </div>

          {transaction.tokenLastro && (
            <div className="mt-6 p-4 bg-dark-card rounded-lg border border-dark-border">
              <label className="text-sm text-carbon-400 mb-2 block">Token de Lastro (Blockchain)</label>
              <a
                href={`https://etherscan.io/token/${transaction.tokenLastro}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-neon-green hover:text-neon-green-dark break-all"
              >
                {transaction.tokenLastro}
              </a>
            </div>
          )}

          <div className="mt-6 flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-dark-card border border-dark-border rounded-lg 
                       text-white hover:border-neon-green/30 transition-colors"
            >
              Fechar
            </button>
            <button
              className="flex-1 px-4 py-2 bg-neon-green/10 border border-neon-green/30 rounded-lg 
                       text-neon-green hover:bg-neon-green/20 transition-colors"
            >
              Exportar Recibo
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

