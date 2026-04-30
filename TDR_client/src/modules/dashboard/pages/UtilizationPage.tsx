import { PageHeader, UtilizationForm } from '../components'

export default function UtilizationPage() {
  return (
    <div className="space-y-3">
      <PageHeader title="Utilization" subtitle="Map DRC usage with project and update lifecycle status." />
      <UtilizationForm />
    </div>
  )
}
