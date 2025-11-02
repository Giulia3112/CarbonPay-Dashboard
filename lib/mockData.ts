export interface Transaction {
  id: string
  empresaCompradora: string
  fazendaEmissora: string
  quantidade: number // tCO₂e
  valorTotal: number // R$
  dataTransacao: Date
  status: 'Pendente' | 'Concluída' | 'Cancelada'
  tipoCredito: 'Agricultura Regenerativa' | 'Florestal' | 'Energia Renovável'
  bioma: string
  tokenLastro?: string
}

export interface Empresa {
  id: string
  nome: string
  setor: string
  totalCreditos: number
  valorGasto: number
  ultimaCompra: Date
  seloAtivo: boolean
}

export interface MetricCard {
  title: string
  value: string | number
  change?: number
  icon: string
  trend?: 'up' | 'down'
}

// Dados mockados de transações
export const mockTransactions: Transaction[] = [
  {
    id: '1',
    empresaCompradora: 'TechGreen Solutions',
    fazendaEmissora: 'Fazenda Sustentável ABC',
    quantidade: 1250,
    valorTotal: 187500,
    dataTransacao: new Date('2024-05-15'),
    status: 'Concluída',
    tipoCredito: 'Agricultura Regenerativa',
    bioma: 'Cerrado',
    tokenLastro: '0x1234...abcd'
  },
  {
    id: '2',
    empresaCompradora: 'EcoEnergy Corp',
    fazendaEmissora: 'Floresta Verde XYZ',
    quantidade: 3500,
    valorTotal: 525000,
    dataTransacao: new Date('2024-05-14'),
    status: 'Concluída',
    tipoCredito: 'Florestal',
    bioma: 'Amazônia',
    tokenLastro: '0x5678...efgh'
  },
  {
    id: '3',
    empresaCompradora: 'CleanFood Industries',
    fazendaEmissora: 'Agro Regenerativo 123',
    quantidade: 850,
    valorTotal: 127500,
    dataTransacao: new Date('2024-05-13'),
    status: 'Pendente',
    tipoCredito: 'Agricultura Regenerativa',
    bioma: 'Mata Atlântica',
    tokenLastro: '0x9abc...ijkl'
  },
  {
    id: '4',
    empresaCompradora: 'GreenFinance Bank',
    fazendaEmissora: 'Bioenergia Solar',
    quantidade: 2100,
    valorTotal: 315000,
    dataTransacao: new Date('2024-05-12'),
    status: 'Concluída',
    tipoCredito: 'Energia Renovável',
    bioma: 'Caatinga',
    tokenLastro: '0xdef0...mnop'
  },
  {
    id: '5',
    empresaCompradora: 'Sustainable Logistics',
    fazendaEmissora: 'Fazenda Sustentável ABC',
    quantidade: 980,
    valorTotal: 147000,
    dataTransacao: new Date('2024-05-11'),
    status: 'Cancelada',
    tipoCredito: 'Agricultura Regenerativa',
    bioma: 'Cerrado'
  },
]

// Dados mockados de empresas
export const mockCompanies: Empresa[] = [
  {
    id: '1',
    nome: 'TechGreen Solutions',
    setor: 'Tecnologia',
    totalCreditos: 8500,
    valorGasto: 1275000,
    ultimaCompra: new Date('2024-05-15'),
    seloAtivo: true
  },
  {
    id: '2',
    nome: 'EcoEnergy Corp',
    setor: 'Energia',
    totalCreditos: 15200,
    valorGasto: 2280000,
    ultimaCompra: new Date('2024-05-14'),
    seloAtivo: true
  },
  {
    id: '3',
    nome: 'CleanFood Industries',
    setor: 'Alimentos',
    totalCreditos: 4200,
    valorGasto: 630000,
    ultimaCompra: new Date('2024-05-13'),
    seloAtivo: false
  },
  {
    id: '4',
    nome: 'GreenFinance Bank',
    setor: 'Financeiro',
    totalCreditos: 9800,
    valorGasto: 1470000,
    ultimaCompra: new Date('2024-05-12'),
    seloAtivo: true
  },
  {
    id: '5',
    nome: 'Sustainable Logistics',
    setor: 'Logística',
    totalCreditos: 3200,
    valorGasto: 480000,
    ultimaCompra: new Date('2024-05-11'),
    seloAtivo: false
  },
]

// Dados para gráficos
export const monthlyVolumeData = [
  { month: 'Jan', volume: 4500 },
  { month: 'Fev', volume: 5200 },
  { month: 'Mar', volume: 6800 },
  { month: 'Abr', volume: 7200 },
  { month: 'Mai', volume: 8650 },
]

export const biomaDistributionData = [
  { name: 'Amazônia', value: 35, creditos: 12250 },
  { name: 'Cerrado', value: 28, creditos: 9800 },
  { name: 'Mata Atlântica', value: 22, creditos: 7700 },
  { name: 'Caatinga', value: 10, creditos: 3500 },
  { name: 'Pampa', value: 5, creditos: 1750 },
]

export const marginByContractData = [
  { month: 'Jan', margem: 18.5 },
  { month: 'Fev', margem: 19.2 },
  { month: 'Mar', margem: 20.1 },
  { month: 'Abr', margem: 21.3 },
  { month: 'Mai', margem: 22.8 },
]

