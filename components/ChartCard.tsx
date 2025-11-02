'use client'

import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import {
  monthlyVolumeData,
  biomaDistributionData,
  marginByContractData,
} from '@/lib/mockData'

const COLORS = ['#00ff88', '#22c55e', '#16a34a', '#15803d', '#86efac']

interface ChartCardProps {
  title: string
  type: 'area' | 'bar' | 'line' | 'pie'
  dataKey: string
  xAxisKey: string
}

export default function ChartCard({ title, type, dataKey, xAxisKey }: ChartCardProps) {
  const getData = () => {
    if (title.includes('Volume')) return monthlyVolumeData
    if (title.includes('Bioma')) return biomaDistributionData
    if (title.includes('Margem')) return marginByContractData
    return []
  }

  const data = getData()

  const renderChart = () => {
    switch (type) {
      case 'area':
        return (
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00ff88" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#00ff88" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1a2a26" />
            <XAxis dataKey={xAxisKey} stroke="#6b7280" fontSize={12} />
            <YAxis stroke="#6b7280" fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#15201e',
                border: '1px solid #1a2a26',
                borderRadius: '8px',
                color: '#fff',
              }}
            />
            <Area
              type="monotone"
              dataKey={dataKey}
              stroke="#00ff88"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorVolume)"
            />
          </AreaChart>
        )

      case 'line':
        return (
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1a2a26" />
            <XAxis dataKey={xAxisKey} stroke="#6b7280" fontSize={12} />
            <YAxis stroke="#6b7280" fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#15201e',
                border: '1px solid #1a2a26',
                borderRadius: '8px',
                color: '#fff',
              }}
            />
            <Line
              type="monotone"
              dataKey={dataKey}
              stroke="#00ff88"
              strokeWidth={3}
              dot={{ fill: '#00ff88', r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        )

      case 'pie':
        return (
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              outerRadius={100}
              fill="#8884d8"
              dataKey={dataKey}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#15201e',
                border: '1px solid #1a2a26',
                borderRadius: '8px',
                color: '#fff',
              }}
            />
            <Legend />
          </PieChart>
        )

      default:
        return null
    }
  }

  return (
    <div className="glass-effect rounded-xl p-6 hover:neon-glow-sm transition-all duration-300">
      <h3 className="text-lg font-semibold text-white mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        {renderChart()}
      </ResponsiveContainer>
    </div>
  )
}

