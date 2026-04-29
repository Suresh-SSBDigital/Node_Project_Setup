import { NavLink, useNavigate } from 'react-router-dom'
import { useTdr } from '../context/useTdr'
import type { UserRole } from '../types/tdr'
import {
  FiActivity,
  FiBriefcase,
  FiCheckCircle,
  FiFileText,
  FiHome,
  FiRepeat,
  FiShoppingCart,
  FiTool,
} from 'react-icons/fi'
import type { IconType } from 'react-icons'

const links: { to: string; label: string; roles: UserRole[] }[] = [
  { to: '/dashboard', label: 'Dashboard', roles: ['Admin', 'Officer', 'Developer'] },
  // { to: '/dashboard/apply', label: 'Apply TDR', roles: ['Admin', 'Officer'] },
  { to: '/dashboard/certificates', label: 'DRC Certificates', roles: ['Admin', 'Officer', 'Developer'] },
  { to: '/dashboard/purchase-notifications', label: 'Purchase Notification', roles: ['Admin', 'Officer', 'Developer'] },
  { to: '/dashboard/sale-notifications', label: 'Sale Notification', roles: ['Admin', 'Officer', 'Developer'] },
  { to: '/dashboard/transfer', label: 'Transfer TDR', roles: ['Admin', 'Officer'] },
  { to: '/dashboard/utilization', label: 'Utilization', roles: ['Admin', 'Officer', 'Developer'] },

  { to: '/dashboard/verification', label: 'Verification', roles: ['Admin', 'Officer', 'Developer'] },
  { to: '/dashboard/audit-logs', label: 'Audit Logs', roles: ['Admin', 'Officer', 'Developer'] },
]

export default function Sidebar() {
  const navigate = useNavigate()
  const { role } = useTdr()

  const iconMap: Record<string, IconType> = {
    Dashboard: FiHome,
    'DRC Certificates': FiFileText,
    'Purchase Notification': FiShoppingCart,
    'Sale Notification': FiBriefcase,
    'Transfer TDR': FiRepeat,
    Utilization: FiTool,
    Verification: FiCheckCircle,
    'Audit Logs': FiActivity,
  }

  return (
    <aside className="flex h-full w-full flex-col border-r border-slate-200 bg-white px-4 py-6 dark:border-slate-800 dark:bg-slate-950">
      <div className="mb-6">
        <img
          src="https://janparichay.meripehchaan.gov.in/v1/pehchaan/images/pehchaan-logo-blue.png"
          alt="Meri Pehchaan logo"
          className="mb-3 mx-auto h-9 w-auto"
          loading="eager"
        />
        <p className="text-xs font-medium uppercase tracking-wider text-indigo-600">TDR Platform</p>
        <h2 className="mt-1 text-xl font-semibold text-slate-900 dark:text-white">Lifecycle Console</h2>
      </div>

      <div className="mb-3 rounded-xl bg-slate-100 px-3 py-2 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
        Logged in as <span className="font-semibold">{role}</span>
      </div>

      <nav className="flex-1 space-y-2 overflow-y-auto pr-1">
        {links
          .filter((item) => item.roles.includes(role))
          .map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/dashboard'}
              className={({ isActive }) =>
                `group flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition ${isActive
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                }`
              }
            >
              {(() => {
                const Icon = iconMap[item.label] ?? FiActivity
                return <Icon className="text-base" />
              })()}
              <span>{item.label}</span>
            </NavLink>
          ))}
      </nav>

      <div className="mt-4 border-t border-slate-200 pt-4 dark:border-slate-800">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="w-full rounded-xl bg-rose-600 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-500"
        >
          Logout
        </button>
      </div>
    </aside>
  )
}
