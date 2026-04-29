import type { TdrRecord } from '../../../types/tdr'

export function downloadTdrCsv(records: TdrRecord[]) {
  const header = 'DRC ID,Owner,Area,FSI,Status,Tx Hash,Verified'
  const rows = records.map(
    (item) => `${item.drcId},${item.owner},${item.area},${item.fsi},${item.status},${item.txHash},${item.verified}`,
  )
  const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'tdr-certificates.csv'
  link.click()
  URL.revokeObjectURL(url)
}
