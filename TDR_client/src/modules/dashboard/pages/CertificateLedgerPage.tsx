import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { buildLedgerData, getCertificateBySno, type BlockchainHistoryNode, type LedgerTransaction } from '../data/certificateLedgerData'
import { PageHeader } from '../components'

const tableHeaderClass = 'px-2 py-2 text-left text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300'
const tableCellClass = 'px-2 py-2 text-sm'

function LedgerTable({ rows }: { rows: LedgerTransaction[] }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
      <table className="min-w-full">
        <thead className="bg-slate-100 dark:bg-slate-900/60">
          <tr>
            {['Sno.', 'Transaction No.', 'Transaction Date', 'TDR Holder Name', 'Issued Area (sq.mt.)', 'Balance Area (sq.mt.)', 'Credit/Debit'].map((item) => (
              <th key={item} className={tableHeaderClass}>
                {item}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={7} className="px-3 py-3 text-sm text-slate-500">
                No transaction records found.
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={`${row.transactionNo}-${row.sno}`} className="border-t border-slate-100 dark:border-slate-800">
                <td className={tableCellClass}>{row.sno}</td>
                <td className={tableCellClass}>{row.transactionNo}</td>
                <td className={tableCellClass}>{row.transactionDate}</td>
                <td className={tableCellClass}>{row.holderName}</td>
                <td className={tableCellClass}>{row.issuedArea}</td>
                <td className={tableCellClass}>{row.balanceArea}</td>
                <td className={tableCellClass}>
                  <span className={`rounded-full px-2 py-0.5 text-xs ${row.creditDebit === 'Cr.' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                    {row.creditDebit}
                  </span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

function flattenHistory(nodes: BlockchainHistoryNode[], level = 0, parent = 'ROOT'): Array<BlockchainHistoryNode & { level: number; path: string }> {
  return nodes.flatMap((node) => {
    const current = { ...node, level, path: `${parent} > ${node.label}` }
    const children = node.children ? flattenHistory(node.children, level + 1, current.path) : []
    return [current, ...children]
  })
}

export default function CertificateLedgerPage() {
  const [viewMode, setViewMode] = useState<'ledger' | 'history'>('ledger')
  const [historyPage, setHistoryPage] = useState(1)
  const params = useParams()
  const sno = Number(params.sno)
  const record = getCertificateBySno(Number.isNaN(sno) ? -1 : sno)
  const ledger = useMemo(() => (record ? buildLedgerData(record) : null), [record])
  const historyRows = useMemo(() => (ledger ? flattenHistory(ledger.historyTree) : []), [ledger])
  const historyPageSize = 4
  const historyTotalPages = Math.max(1, Math.ceil(historyRows.length / historyPageSize))
  const paginatedHistory = historyRows.slice((historyPage - 1) * historyPageSize, historyPage * historyPageSize)

  if (!ledger) {
    return (
      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <PageHeader title="Ledger Statement" subtitle="Certificate not found for the selected id." />
        <Link to="/dashboard/certificates" className="text-sm text-indigo-600 hover:underline">
          Back to DRC Certificates
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <PageHeader
        title="Town and Country Planning"
        subtitle="Ledger Statement"
        action={
          <Link to="/dashboard/certificates" className="rounded-lg border border-slate-300 px-3 py-2 text-sm hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800">
            Back
          </Link>
        }
      />

      <section className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
            Blockchain Verified
          </span>
          <span className="text-xs text-slate-600 dark:text-slate-300">
            Tx: {ledger.blockchainTxHash} | Block: {ledger.blockNumber}
          </span>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setViewMode('ledger')}
            className={`rounded-lg px-3 py-1.5 text-sm ${viewMode === 'ledger' ? 'bg-indigo-600 text-white' : 'border border-slate-300 dark:border-slate-700'}`}
          >
            Ledger View
          </button>
          <button
            type="button"
            onClick={() => { setViewMode('history'); setHistoryPage(1) }}
            className={`rounded-lg px-3 py-1.5 text-sm ${viewMode === 'history' ? 'bg-indigo-600 text-white' : 'border border-slate-300 dark:border-slate-700'}`}
          >
            All History
          </button>
        </div>

        {viewMode === 'ledger' ? (
          <>
        <div className="grid grid-cols-1 gap-2 text-sm md:grid-cols-2">
          <p>TDR Holder Name <strong>{ledger.summary.name}</strong></p>
          <p>Issue Date <strong>{ledger.summary.issueDate}</strong></p>
          <p>TDR Certificate No. <strong>{ledger.summary.certificateNo}</strong></p>
          <p>Balance at issue (sq.mt.) <strong>{ledger.summary.issuedArea}</strong></p>
          <p>Balance as on 2026-04-29 (sq.mt.) <strong>{ledger.summary.balanceArea}</strong></p>
          <p>Market value (sq.mt.) <strong>{ledger.summary.marketValue}</strong></p>
        </div>

        <div className="space-y-2">
          <h4 className="font-semibold">Issued Details</h4>
          <LedgerTable rows={ledger.issuedDetails} />
        </div>
        <div className="space-y-2">
          <h4 className="font-semibold">Sale/Transfer Details</h4>
          <LedgerTable rows={ledger.saleTransferDetails} />
        </div>
        <div className="space-y-2">
          <h4 className="font-semibold">Utilization Details</h4>
          <LedgerTable rows={ledger.utilizationDetails} />
        </div>
          </>
        ) : (
          <div className="space-y-2">
            <h4 className="font-semibold">Blockchain Change History (Tree Format Table)</h4>
            <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
              <table className="min-w-full">
                <thead className="bg-slate-100 dark:bg-slate-900/60">
                  <tr>
                    {['Tree Path', 'Status', 'Action', 'Actor', 'Timestamp', 'Created', 'Edited', 'Deleted', 'Tx Hash', 'Block', 'All Fields Snapshot'].map((h) => (
                      <th key={h} className={tableHeaderClass}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {paginatedHistory.map((node) => (
                    <tr key={node.id} className="border-t border-slate-100 dark:border-slate-800">
                      <td className={tableCellClass}>
                        <span style={{ marginLeft: node.level * 12 }} className="inline-flex items-center gap-1">
                          <span className="text-slate-400">└─</span> {node.label}
                        </span>
                      </td>
                      <td className={tableCellClass}>
                        <span className={`rounded-full px-2 py-0.5 text-xs ${
                          node.status === 'VALID' ? 'bg-emerald-100 text-emerald-700' :
                          node.status === 'TRANSFERRED' ? 'bg-blue-100 text-blue-700' :
                          node.status === 'EDITED' ? 'bg-amber-100 text-amber-700' :
                          node.status === 'DELETED' ? 'bg-rose-100 text-rose-700' : 'bg-violet-100 text-violet-700'
                        }`}>
                          {node.status}
                        </span>
                      </td>
                      <td className={tableCellClass}>
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs dark:bg-slate-800">{node.actionType}</span>
                      </td>
                      <td className={tableCellClass}>{node.actor}</td>
                      <td className={tableCellClass}>{node.timestamp}</td>
                      <td className={tableCellClass}>{node.createdAt}</td>
                      <td className={tableCellClass}>{node.editedAt ?? '-'}</td>
                      <td className={tableCellClass}>{node.deletedAt ?? '-'}</td>
                      <td className={tableCellClass}>{node.txHash}</td>
                      <td className={tableCellClass}>{node.blockNumber}</td>
                      <td className={tableCellClass}>
                        <div className="space-y-0.5 text-xs">
                          {Object.entries(node.dataSnapshot).map(([key, value]) => (
                            <p key={`${node.id}-${key}`}><span className="font-medium">{key}:</span> {String(value)}</p>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-end gap-2 text-xs">
              <button disabled={historyPage === 1} onClick={() => setHistoryPage((p) => p - 1)} className="rounded border px-2 py-1 disabled:opacity-40">Prev</button>
              <span>{historyPage}/{historyTotalPages}</span>
              <button disabled={historyPage === historyTotalPages} onClick={() => setHistoryPage((p) => p + 1)} className="rounded border px-2 py-1 disabled:opacity-40">Next</button>
            </div>
          </div>
        )}
      </section>
    </div>
  )
}
