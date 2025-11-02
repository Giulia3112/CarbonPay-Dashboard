'use client'

import { useState } from 'react'
import { Search, Building2, Calendar, DollarSign, Leaf, Award, Eye } from 'lucide-react'
import { mockCompanies } from '@/lib/mockData'
import { format } from 'date-fns'
import ptBR from 'date-fns/locale/pt-BR'

export default function CompaniesPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSector, setSelectedSector] = useState<string>('all')

  const sectors = ['all', ...Array.from(new Set(mockCompanies.map((c) => c.setor)))]

  const filteredCompanies = mockCompanies.filter((company) => {
    const matchesSearch = company.nome.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSector = selectedSector === 'all' || company.setor === selectedSector
    return matchesSearch && matchesSector
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Empresas Compradoras</h1>
        <p className="text-carbon-400">Gestão de empresas clientes da CarbonPay</p>
      </div>

      {/* Filters */}
      <div className="glass-effect rounded-xl p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-carbon-500" />
            <input
              type="text"
              placeholder="Buscar empresa..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-dark-card border border-dark-border rounded-lg
                       text-white placeholder-carbon-500 focus:outline-none 
                       focus:border-neon-green focus:ring-1 focus:ring-neon-green w-full"
            />
          </div>

          <select
            value={selectedSector}
            onChange={(e) => setSelectedSector(e.target.value)}
            className="px-4 py-2 bg-dark-card border border-dark-border rounded-lg
                     text-white focus:outline-none focus:border-neon-green focus:ring-1 focus:ring-neon-green"
          >
            {sectors.map((sector) => (
              <option key={sector} value={sector}>
                {sector === 'all' ? 'Todos os Setores' : sector}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Companies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCompanies.map((company) => (
          <div
            key={company.id}
            className="glass-effect rounded-xl p-6 hover:neon-glow-sm transition-all duration-300"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-dark-surface rounded-lg">
                  <Building2 className="w-6 h-6 text-neon-green" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{company.nome}</h3>
                  <p className="text-sm text-carbon-400">{company.setor}</p>
                </div>
              </div>
              {company.seloAtivo && (
                <div className="p-2 bg-neon-green/10 rounded-lg border border-neon-green/30">
                  <Award className="w-5 h-5 text-neon-green" />
                </div>
              )}
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center gap-2">
                <Leaf className="w-4 h-4 text-carbon-400" />
                <span className="text-sm text-carbon-400">Total de Créditos:</span>
                <span className="text-sm font-semibold text-white ml-auto">
                  {company.totalCreditos.toLocaleString('pt-BR')} tCO₂e
                </span>
              </div>
              <div className="flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-carbon-400" />
                <span className="text-sm text-carbon-400">Valor Gasto:</span>
                <span className="text-sm font-semibold text-white ml-auto">
                  R$ {company.valorGasto.toLocaleString('pt-BR')}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-carbon-400" />
                <span className="text-sm text-carbon-400">Última Compra:</span>
                <span className="text-sm font-medium text-white ml-auto">
                  {format(company.ultimaCompra, 'dd/MM/yyyy', { locale: ptBR })}
                </span>
              </div>
            </div>

            <button className="w-full mt-4 px-4 py-2 bg-neon-green/10 border border-neon-green/30 
                             rounded-lg text-neon-green hover:bg-neon-green/20 transition-colors
                             flex items-center justify-center gap-2">
              <Eye className="w-4 h-4" />
              Ver Histórico Completo
            </button>
          </div>
        ))}
      </div>

      {filteredCompanies.length === 0 && (
        <div className="text-center py-12">
          <p className="text-carbon-400">Nenhuma empresa encontrada</p>
        </div>
      )}
    </div>
  )
}

