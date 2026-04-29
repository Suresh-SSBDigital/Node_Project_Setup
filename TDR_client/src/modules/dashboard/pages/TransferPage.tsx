import { PageHeader, TransferForm } from '../components'

export default function TransferPage() {
  return (
    <div className="space-y-3">
      <PageHeader title="Transfer TDR" subtitle="Transfer ownership and issue new blockchain transaction hash." />
      <TransferForm />
    </div>
  )
}
