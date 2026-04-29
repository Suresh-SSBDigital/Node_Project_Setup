import { useTdr } from '../../../context/useTdr'
import { CertificateLedgerExplorer, PageHeader } from '../components'
import { downloadTdrCsv } from '../helpers'

export default function CertificatesPage() {
  const { tdrData } = useTdr()

  return (
    <div className="space-y-3">
      <PageHeader
        title="My DRC Certificates"
        subtitle="Manage certificates and export complete registry data."
        action={
          <button onClick={() => downloadTdrCsv(tdrData)} className="rounded-lg bg-emerald-600 px-3 py-2 text-sm text-white hover:bg-emerald-500">
            Export CSV
          </button>
        }
      />
      <CertificateLedgerExplorer />
    </div>
  )
}
