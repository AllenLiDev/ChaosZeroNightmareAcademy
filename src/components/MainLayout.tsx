import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/guide', label: 'Guide' },
]

export function MainLayout() {
  const [open, setOpen] = useState(false)

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur-sm">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link className="text-sm font-semibold tracking-wide text-cyan-300" to="/">
            Chaos Zero Academy
          </Link>

          <button
            aria-label="Toggle navigation"
            className="rounded-md border border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-100 hover:bg-slate-800 sm:hidden"
            onClick={() => setOpen((value) => !value)}
            type="button"
          >
            {open ? 'Close' : 'Menu'}
          </button>

          <ul className="hidden items-center gap-6 text-sm sm:flex">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  className={({ isActive }) =>
                    isActive ? 'text-cyan-300' : 'text-slate-300 hover:text-cyan-200'
                  }
                  to={item.to}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {open && (
          <ul className="space-y-1 border-t border-slate-800 px-4 py-3 text-sm sm:hidden">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  className={({ isActive }) =>
                    isActive
                      ? 'block rounded-md bg-slate-800 px-3 py-2 text-cyan-300'
                      : 'block rounded-md px-3 py-2 text-slate-300 hover:bg-slate-800'
                  }
                  onClick={() => setOpen(false)}
                  to={item.to}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        )}
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <Outlet />
      </main>
    </div>
  )
}
