import { PageHeader, VerifyPanel } from '../components'

export default function VerificationPage() {
  return (
    <div className="space-y-3">
      <PageHeader title="Verification" subtitle="Validate DRC or transaction hash against simulated blockchain ledger." />
      <VerifyPanel />
    </div>
  )
}
