import { NavLink } from 'react-router-dom'
import { useTdr } from '../context/useTdr'
import type { UserRole } from '../types/tdr'

const links: { to: string; label: string; roles: UserRole[] }[] = [
  { to: '/dashboard', label: 'Dashboard', roles: ['Admin', 'Officer', 'Developer'] },
  { to: '/dashboard/apply', label: 'Apply TDR', roles: ['Admin', 'Officer'] },
  { to: '/dashboard/certificates', label: 'My DRC Certificates', roles: ['Admin', 'Officer', 'Developer'] },
  { to: '/dashboard/transfer', label: 'Transfer TDR', roles: ['Admin', 'Officer'] },
  { to: '/dashboard/utilization', label: 'Utilization', roles: ['Admin', 'Officer', 'Developer'] },
  { to: '/dashboard/verification', label: 'Verification', roles: ['Admin', 'Officer', 'Developer'] },
  { to: '/dashboard/audit-logs', label: 'Audit Logs', roles: ['Admin', 'Officer', 'Developer'] },
]

export default function Sidebar() {
  const { role } = useTdr()
  return (
    <aside className="h-full w-full border-r border-slate-200 bg-white px-4 py-6 dark:border-slate-800 dark:bg-slate-950">
      <div className="mb-6">
        <p className="text-xs font-medium uppercase tracking-wider text-indigo-600">TDR Platform</p>
        <h2 className="mt-1 text-xl font-semibold text-slate-900 dark:text-white">Lifecycle Console</h2>
      </div>
      <nav className="space-y-2">
        {links
          .filter((item) => item.roles.includes(role))
          .map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/dashboard'}
              className={({ isActive }) =>
                `group flex items-center rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
      </nav>
    </aside>
  )
}
