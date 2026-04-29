import { Outlet } from 'react-router-dom'
import { useState } from 'react'
import { Navbar, Sidebar } from '../components'
import { useTdr } from '../../../context/useTdr'

export default function DashboardLayout() {
  const { theme, toasts, dismissToast } = useTdr()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <aside className="fixed left-0 top-0 z-30 hidden h-screen w-72 lg:block">
          <Sidebar />
        </aside>

        {mobileOpen ? (
          <div className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={() => setMobileOpen(false)}>
            <aside className="h-full w-72 bg-white dark:bg-slate-950" onClick={(event) => event.stopPropagation()}>
              <Sidebar />
            </aside>
          </div>
        ) : null}

        <div className="lg:pl-72">
          <div className="fixed left-0 right-0 top-0 z-20 lg:left-72">
            <Navbar onMenuClick={() => setMobileOpen(true)} />
          </div>
          <div className="px-4 pb-6 pt-20 lg:px-6">
            <main className="mx-auto max-w-[1400px]">
              <Outlet />
            </main>
          </div>
        </div>

        <div className="fixed bottom-4 right-4 z-30 space-y-2">
          {toasts.map((toast) => (
            <button
              key={toast.id}
              onClick={() => dismissToast(toast.id)}
              className="block rounded-lg bg-slate-900 px-4 py-2 text-sm text-white shadow hover:bg-slate-700"
            >
              {toast.message}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
