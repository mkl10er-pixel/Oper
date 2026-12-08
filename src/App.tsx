
import { useState } from 'react'
import {
  Home, BookOpen, Search, StickyNote,
  CalendarDays, FolderOpen, Settings, Shield
} from 'lucide-react'
import './styles/tokens.css'

const menu = [
  { id: 'home', title: 'Главная', icon: Home },
  { id: 'law', title: 'Правовая база', icon: BookOpen },
  { id: 'search', title: 'Поиск', icon: Search },
  { id: 'notes', title: 'Заметки', icon: StickyNote },
  { id: 'tasks', title: 'Задачи', icon: CalendarDays },
  { id: 'documents', title: 'Документы', icon: FolderOpen },
  { id: 'settings', title: 'Настройки', icon: Settings }
]

export default function App() {
  const [active, setActive] = useState('home')

  const current = menu.find(item => item.id === active)!

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <Shield size={25} />
          <span>ОПЕР</span>
        </div>

        <div className="menu">
          {menu.map(item => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                className={active === item.id ? 'nav-item active' : 'nav-item'}
                onClick={() => setActive(item.id)}
              >
                <Icon size={19} />
                <span>{item.title}</span>
              </button>
            )
          })}
        </div>

        <div className="sidebar-footer">
          Персональный помощник
          <br />
          Версия 0.1.0
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <span>ОПЕР / {current.title}</span>
          <span className="status">Локальный режим</span>
        </header>

        <section className="content">
          <div className="welcome">
            <div className="eyebrow">РАБОЧЕЕ ПРОСТРАНСТВО</div>
            <h1>{active === 'home' ? 'Добро пожаловать' : current.title}</h1>
            <p>
              {active === 'home'
                ? 'Ваш персональный рабочий помощник.'
                : 'Раздел находится в разработке.'}
            </p>
          </div>

          {active === 'home' && (
            <div className="dashboard">
              {menu.slice(1).map(item => {
                const Icon = item.icon
                return (
                  <button
                    className="dashboard-card"
                    key={item.id}
                    onClick={() => setActive(item.id)}
                  >
                    <Icon size={25} />
                    <strong>{item.title}</strong>
                    <span>Открыть раздел →</span>
                  </button>
                )
              })}
            </div>
          )}

          <div className="version">
            ОПЕР · 0.1.0 · Первый прототип
          </div>
        </section>
      </main>

      <nav className="mobile-nav">
        {menu.slice(0, 5).map(item => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              className={active === item.id ? 'mobile-item active' : 'mobile-item'}
              onClick={() => setActive(item.id)}
            >
              <Icon size={20} />
              <span>{item.title}</span>
            </button>
          )
        })}
      </nav>
    </div>
  )
}
