'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  LayoutDashboard, 
  Receipt, 
  Building2, 
  FileText, 
  Settings,
  Leaf
} from 'lucide-react'
import clsx from 'clsx'

interface SidebarProps {
  isOpen: boolean
  onToggle: () => void
}

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Transações', href: '/transactions', icon: Receipt },
  { name: 'Empresas', href: '/companies', icon: Building2 },
  { name: 'Relatórios', href: '/reports', icon: FileText },
  { name: 'Configurações', href: '/settings', icon: Settings },
]

export default function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const pathname = usePathname()

  return (
    <>
      {/* Overlay para mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}

      <aside
        className={clsx(
          'fixed lg:static inset-y-0 left-0 z-50',
          'bg-dark-surface border-r border-dark-border',
          'transition-all duration-300 ease-in-out',
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
          'w-64'
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center gap-3 p-6 border-b border-dark-border">
            <div className="p-2 bg-green-glow rounded-lg neon-glow-sm">
              <Leaf className="w-6 h-6 text-neon-green" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">CarbonPay</h1>
              <p className="text-xs text-carbon-400">Dashboard Admin</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {navigation.map((item) => {
              const isActive = pathname === item.href
              const Icon = item.icon

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={clsx(
                    'flex items-center gap-3 px-4 py-3 rounded-lg',
                    'transition-all duration-200',
                    'hover:bg-dark-card hover:neon-glow-sm',
                    isActive
                      ? 'bg-dark-card neon-glow-sm text-neon-green'
                      : 'text-carbon-300 hover:text-white'
                  )}
                >
                  <Icon className={clsx('w-5 h-5', isActive && 'text-neon-green')} />
                  <span className="font-medium">{item.name}</span>
                </Link>
              )
            })}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-dark-border">
            <div className="glass-effect rounded-lg p-4">
              <p className="text-xs text-carbon-400 mb-2">Versão 1.0.0</p>
              <p className="text-xs text-carbon-500">© 2024 CarbonPay</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}

