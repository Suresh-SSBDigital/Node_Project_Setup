import { useTdr } from '../context/useTdr'
import type { UserRole } from '../types/tdr'
import { FiMenu } from 'react-icons/fi'

interface NavbarProps {
  onMenuClick: () => void
  isSidebarOpen: boolean
}

export default function Navbar({ onMenuClick, isSidebarOpen }: NavbarProps) {
  const { role, setRole, globalSearch, setGlobalSearch } = useTdr()

  return (
    <header className="flex h-16 items-center gap-3 border-b border-slate-200 bg-white px-4 dark:border-slate-800 dark:bg-slate-950 lg:px-6">
      <div className="flex items-center gap-2">
        <button
          onClick={onMenuClick}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-300 text-slate-700 dark:border-slate-700 dark:text-slate-200"
          aria-label={isSidebarOpen ? 'Hide sidebar' : 'Show sidebar'}
        >
          <FiMenu className="text-base" />
        </button>
        <h1 className="hidden text-sm font-semibold text-slate-700 dark:text-slate-300 md:block">TDR Dashboard</h1>
      </div>
      <div className="ml-auto flex flex-1 items-center justify-end gap-2">
        <input
          value={globalSearch}
          onChange={(event) => setGlobalSearch(event.target.value)}
          placeholder="Search DRC ID, owner, tx hash..."
          className="hidden w-full max-w-sm rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 md:block"
        />
        <div className="flex items-center gap-2">
          <span className="hidden rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 sm:inline-flex">
            Logged in as <span className="font-semibold">{role}</span>
          </span>
          <span className="hidden rounded-lg bg-slate-100 px-3 py-1 text-sm dark:bg-slate-800 lg:inline-flex">Notifications (3)</span>
          <select
            value={role}
            onChange={(event) => setRole(event.target.value as UserRole)}
            className="rounded-lg border border-slate-300 px-2 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-800"
          >
            <option>Admin</option>
            <option>Officer</option>
            <option>Developer</option>
          </select>
        </div>
      </div>
    </header>
  )
}
