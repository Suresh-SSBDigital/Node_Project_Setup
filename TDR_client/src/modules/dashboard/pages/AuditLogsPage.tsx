import { AuditLogs, PageHeader } from '../components'

export default function AuditLogsPage() {
  return (
    <div className="space-y-3">
      <PageHeader title="Audit Logs" subtitle="Track every action with actor, timestamp, and transaction hash." />
      <AuditLogs />
    </div>
  )
}
