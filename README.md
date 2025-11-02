# CarbonPay Dashboard

Dashboard administrativo moderno para a CarbonPay, uma plataforma B2B que gerencia a compra e venda de créditos de carbono como serviço.

🎨 Design

O dashboard utiliza um tema dark green futurista com:
- Tons escuros de verde e preto
- Acentos em verde neon brilhante (#00ff88)
- Efeitos de blur verde nos painéis principais
- Animações suaves em hover e load
- Layout totalmente responsivo

## ✨ Funcionalidades

### Dashboard Home
- **Cards de Métricas**: Receita total, créditos vendidos, empresas ativas, fazendas contribuintes, etc.
- **Gráficos Analíticos**:
  - Volume de créditos vendidos por mês
  - Origem dos créditos por bioma
  - Margem de lucro por tipo de contrato
- **Transações Recentes**: Lista das últimas transações
- **Widget de Impacto**: Hectares financiados, famílias beneficiadas, CO₂ compensado

### Transações
- Tabela completa de todas as transações
- Filtros por período, empresa e status
- Busca por nome de empresa ou fazenda
- Modal de detalhes com informações completas e link para auditoria blockchain
- Exportação para CSV

### Empresas Compradoras
- Listagem de todas as empresas clientes
- Informações: setor, total de créditos, valor gasto, última compra
- Indicador de selo CarbonPay ativo
- Filtros por setor e busca

### Relatórios
- Relatório Mensal (CSV/PDF)
- Relatório Financeiro (CSV/PDF)
- Relatório ESG (PDF) - Template pronto para investidores
- Exportação de Transações (CSV/PDF)

### Configurações
- Modo claro/escuro com persistência local
- Configurações de notificações
- Segurança (2FA)
- Gerenciamento de chaves de API

## 🚀 Tecnologias

- **Next.js 14** - Framework React com App Router
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização utilitária
- **Recharts** - Gráficos e visualizações
- **Lucide React** - Ícones modernos
- **date-fns** - Manipulação de datas

## 📦 Instalação

```bash
# Instalar dependências
npm install

# Executar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Executar produção
npm start
```

Acesse [http://localhost:3000](http://localhost:3000) no navegador.

## 📁 Estrutura do Projeto

```
├── app/                 # App Router do Next.js
│   ├── layout.tsx      # Layout raiz
│   ├── page.tsx        # Dashboard home
│   ├── transactions/   # Página de transações
│   ├── companies/      # Página de empresas
│   ├── reports/        # Página de relatórios
│   └── settings/       # Página de configurações
├── components/         # Componentes React
│   ├── Layout.tsx      # Layout com sidebar e header
│   ├── Sidebar.tsx     # Barra lateral de navegação
│   ├── Header.tsx      # Cabeçalho
│   ├── Dashboard.tsx   # Página principal do dashboard
│   └── ...            # Outros componentes
├── lib/               # Utilitários e dados mockados
│   └── mockData.ts    # Dados de exemplo
└── public/            # Arquivos estáticos
```

## 🎯 Métricas Disponíveis

### Financeiras
- Receita total (mês/acumulado)
- Receita líquida
- Ticket médio por empresa
- Lucro por transação
- Taxa média por crédito

### Operacionais
- Total de créditos tokenizados
- Créditos vendidos vs disponíveis
- Tempo médio entre certificação e venda
- Nº de transações por mês e status
- Empresas e fazendas ativas

### Ambientais
- Toneladas de CO₂ compensadas
- Distribuição por bioma/estado
- % de créditos por tipo
- Redução estimada de emissões

### Engajamento
- % de reinvestimento nas fazendas
- Empresas com selo ativo
- Índice de renovação de contratos

## 🎨 Personalização

As cores e temas podem ser ajustados em `tailwind.config.ts`. As principais variáveis são:

- `carbon-*`: Tons de verde carbono
- `neon-green`: Verde neon brilhante (#00ff88)
- `dark-*`: Tons escuros de fundo

## 📝 Licença

Este projeto é propriedade da CarbonPay.

