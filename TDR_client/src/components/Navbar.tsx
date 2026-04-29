import { useTdr } from '../context/useTdr'
import type { UserRole } from '../types/tdr'

interface NavbarProps {
  onMenuClick: () => void
}

export default function Navbar({ onMenuClick }: NavbarProps) {
  const { role, setRole, theme, setTheme, globalSearch, setGlobalSearch } = useTdr()

  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 dark:border-slate-800 dark:bg-slate-950 lg:px-6">
      <div className="mr-3 flex items-center gap-2">
        <button
          onClick={onMenuClick}
          className="rounded-md border border-slate-300 px-2.5 py-1.5 text-sm dark:border-slate-700 lg:hidden"
          aria-label="Open sidebar"
        >
          Menu
        </button>
        <h1 className="hidden text-sm font-semibold text-slate-700 dark:text-slate-300 md:block">TDR Dashboard</h1>
      </div>
      <div className="flex w-full max-w-4xl flex-col gap-3 lg:flex-row lg:items-center lg:justify-end">
        <input
          value={globalSearch}
          onChange={(event) => setGlobalSearch(event.target.value)}
          placeholder="Search DRC ID, owner, tx hash..."
          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 lg:max-w-sm"
        />
        <div className="flex flex-wrap items-center justify-end gap-2">
          <span className="rounded-lg bg-slate-100 px-3 py-1 text-sm dark:bg-slate-800">Notifications (3)</span>
          <select
            value={role}
            onChange={(event) => setRole(event.target.value as UserRole)}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-800"
          >
            <option>Admin</option>
            <option>Officer</option>
            <option>Developer</option>
          </select>
          <button
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            className="rounded-lg bg-indigo-600 px-3 py-1.5 text-sm text-white hover:bg-indigo-500"
          >
            {theme === 'light' ? 'Dark' : 'Light'} mode
          </button>
        </div>
      </div>
    </header>
  )
}
