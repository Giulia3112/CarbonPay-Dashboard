'use client'

import { Bell, Moon, Sun, Shield, Database, Key } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function SettingsPage() {
  const [isDark, setIsDark] = useState(true)
  const [notifications, setNotifications] = useState(true)
  const [emailReports, setEmailReports] = useState(true)

  useEffect(() => {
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

  const settingsSections = [
    {
      title: 'Aparência',
      icon: isDark ? Moon : Sun,
      items: [
        {
          label: 'Modo Escuro',
          description: 'Tema escuro com acentos verdes',
          action: toggleTheme,
          value: isDark,
        },
      ],
    },
    {
      title: 'Notificações',
      icon: Bell,
      items: [
        {
          label: 'Notificações em Tempo Real',
          description: 'Receba alertas de novas transações',
          action: () => setNotifications(!notifications),
          value: notifications,
        },
        {
          label: 'Relatórios por Email',
          description: 'Envie relatórios mensais automaticamente',
          action: () => setEmailReports(!emailReports),
          value: emailReports,
        },
      ],
    },
    {
      title: 'Segurança',
      icon: Shield,
      items: [
        {
          label: 'Autenticação de Dois Fatores',
          description: 'Adicione uma camada extra de segurança',
          action: () => {},
          value: false,
        },
      ],
    },
    {
      title: 'Integrações',
      icon: Database,
      items: [
        {
          label: 'API Blockchain',
          description: 'Conectar com blockchain para auditoria',
          action: () => {},
          value: true,
        },
      ],
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Configurações</h1>
        <p className="text-carbon-400">Personalize suas preferências do dashboard</p>
      </div>

      {/* Settings Sections */}
      <div className="space-y-6">
        {settingsSections.map((section) => {
          const Icon = section.icon
          return (
            <div key={section.title} className="glass-effect rounded-xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-neon-green/10 rounded-lg border border-neon-green/30">
                  <Icon className="w-5 h-5 text-neon-green" />
                </div>
                <h2 className="text-xl font-semibold text-white">{section.title}</h2>
              </div>

              <div className="space-y-4">
                {section.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-dark-card/50 rounded-lg border border-dark-border"
                  >
                    <div className="flex-1">
                      <p className="text-white font-medium mb-1">{item.label}</p>
                      <p className="text-sm text-carbon-400">{item.description}</p>
                    </div>
                    <button
                      onClick={item.action}
                      className={`relative w-12 h-6 rounded-full transition-colors ${
                        item.value ? 'bg-neon-green' : 'bg-carbon-700'
                      }`}
                    >
                      <span
                        className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                          item.value ? 'translate-x-6' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      {/* API Keys Section */}
      <div className="glass-effect rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-neon-green/10 rounded-lg border border-neon-green/30">
            <Key className="w-5 h-5 text-neon-green" />
          </div>
          <h2 className="text-xl font-semibold text-white">Chaves de API</h2>
        </div>

        <div className="space-y-4">
          <div className="p-4 bg-dark-card/50 rounded-lg border border-dark-border">
            <p className="text-white font-medium mb-2">API Key Principal</p>
            <div className="flex items-center gap-2">
              <input
                type="password"
                value="cp_live_••••••••••••••••"
                readOnly
                className="flex-1 px-3 py-2 bg-dark-surface border border-dark-border rounded-lg text-white"
              />
              <button className="px-4 py-2 bg-neon-green/10 border border-neon-green/30 
                               rounded-lg text-neon-green hover:bg-neon-green/20 transition-colors">
                Copiar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

