'use client'

import { Bell, Search, Menu, User, Moon, Sun } from 'lucide-react'
import { useState, useEffect } from 'react'

interface HeaderProps {
  onMenuClick: () => void
}

export default function Header({ onMenuClick }: HeaderProps) {
  const [isDark, setIsDark] = useState(true)
  const [notifications, setNotifications] = useState(3)

  useEffect(() => {
    // Persistir tema
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme) {
      setIsDark(savedTheme === 'dark')
    }
  }, [])

  const toggleTheme = () => {
    setIsDark(!isDark)
    localStorage.setItem('theme', !isDark ? 'dark' : 'light')
    document.documentElement.classList.toggle('light', !isDark)
  }

  return (
    <header className="glass-effect border-b border-dark-border px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Left: Menu e Search */}
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="p-2 rounded-lg hover:bg-dark-card transition-colors lg:hidden"
          >
            <Menu className="w-5 h-5 text-carbon-400" />
          </button>

          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-carbon-500" />
            <input
              type="text"
              placeholder="Buscar transações, empresas..."
              className="pl-10 pr-4 py-2 bg-dark-card border border-dark-border rounded-lg
                       text-white placeholder-carbon-500 focus:outline-none 
                       focus:border-neon-green focus:ring-1 focus:ring-neon-green
                       w-64 lg:w-80 transition-all"
            />
          </div>
        </div>

        {/* Right: Actions e User */}
        <div className="flex items-center gap-3">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-dark-card transition-colors"
            title={isDark ? 'Modo claro' : 'Modo escuro'}
          >
            {isDark ? (
              <Sun className="w-5 h-5 text-carbon-400" />
            ) : (
              <Moon className="w-5 h-5 text-carbon-400" />
            )}
          </button>

          {/* Notifications */}
          <button
            className="relative p-2 rounded-lg hover:bg-dark-card transition-colors"
            title="Notificações"
          >
            <Bell className="w-5 h-5 text-carbon-400" />
            {notifications > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-neon-green rounded-full 
                             shadow-neon-green-sm animate-pulse"></span>
            )}
          </button>

          {/* User Menu */}
          <div className="flex items-center gap-3 pl-3 border-l border-dark-border">
            <div className="hidden md:block text-right">
              <p className="text-sm font-medium text-white">Admin CarbonPay</p>
              <p className="text-xs text-carbon-400">admin@carbonpay.com</p>
            </div>
            <div className="p-2 bg-dark-card rounded-full border border-neon-green/30">
              <User className="w-5 h-5 text-neon-green" />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

