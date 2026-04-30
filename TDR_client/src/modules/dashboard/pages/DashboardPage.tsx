import { Charts, DashboardCards, TDRTable, VerifyPanel } from '../components'

export default function DashboardPage() {
  return (
    <div className="space-y-4">
      <DashboardCards />
      <Charts />
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <TDRTable />
        </div>
        <VerifyPanel />
      </div>
    </div>
  )
}
