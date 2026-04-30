import { NavLink, useNavigate } from 'react-router-dom'
import { useTdr } from '../context/useTdr'
import type { UserRole } from '../types/tdr'
import {
  FiActivity,
  FiBriefcase,
  FiCheckCircle,
  FiFileText,
  FiHome,
  FiSettings,
  FiUser,
  FiRepeat,
  FiLogOut,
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
  { to: '/dashboard/profile', label: 'Profile', roles: ['Admin', 'Officer', 'Developer'] },
  { to: '/dashboard/site-settings', label: 'Site Settings', roles: ['Admin', 'Officer', 'Developer'] },
]

interface SidebarProps {
  collapsed?: boolean
}

export default function Sidebar({ collapsed = false }: SidebarProps) {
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
    Profile: FiUser,
    'Site Settings': FiSettings,
  }

  return (
    <aside
      className={`flex h-full w-full flex-col border-r border-slate-200 bg-white py-4 dark:border-slate-800 dark:bg-slate-950 ${collapsed ? 'px-2' : 'px-3'}`}
    >
      <div className={`mb-4 border-b border-slate-200 pb-4 dark:border-slate-800 ${collapsed ? 'text-center' : ''}`}>
        <img
          src="https://janparichay.meripehchaan.gov.in/v1/pehchaan/images/pehchaan-logo-blue.png"
          alt="Meri Pehchaan logo"
          className={`mb-3 h-9 w-auto ${collapsed ? 'mx-auto' : ''}`}
          loading="eager"
        />
        {!collapsed ? <p className="text-xl font-medium uppercase tracking-wider text-indigo-600">TDR Platform</p> : null}
      </div>

      <nav className="no-scrollbar flex-1 space-y-1.5 overflow-y-auto pr-0.5">
        {links
          .filter((item) => item.roles.includes(role))
          .map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/dashboard'}
              title={collapsed ? item.label : undefined}
              className={({ isActive }) =>
                `group flex items-center rounded-xl px-2.5 py-2 text-sm font-medium transition ${collapsed ? 'justify-center' : 'gap-2'} ${isActive
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                }`
              }
            >
              {(() => {
                const Icon = iconMap[item.label] ?? FiActivity
                return <Icon className="text-base" />
              })()}
              {!collapsed ? <span>{item.label}</span> : null}
            </NavLink>
          ))}
      </nav>

      <div className="mt-3 border-t border-slate-200 pt-3 dark:border-slate-800">
        <button
          type="button"
          onClick={() => navigate('/')}
          title={collapsed ? 'Logout' : undefined}
          className={`flex w-full items-center justify-center rounded-xl border border-slate-300 px-2.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 ${collapsed ? '' : 'gap-2'}`}
        >
          <FiLogOut className="text-base" />
          {!collapsed ? <span>Logout</span> : null}
        </button>
      </div>
    </aside>
  )
}
