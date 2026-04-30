export interface CertificateRecord {
  sno: number
  name: string
  city: string
  issuedArea: number
  balanceArea: number
  marketValue: number
  issueDate: string
  certificateNo: string
  issueTransactionNo: string
}

export interface LedgerTransaction {
  sno: number
  transactionNo: string
  transactionDate: string
  holderName: string
  issuedArea: number
  balanceArea: number
  creditDebit: 'Cr.' | 'Dr.'
}

export interface LedgerData {
  summary: CertificateRecord
  issuedDetails: LedgerTransaction[]
  saleTransferDetails: LedgerTransaction[]
  utilizationDetails: LedgerTransaction[]
  blockchainVerified: boolean
  blockchainTxHash: string
  blockNumber: number
  historyTree: BlockchainHistoryNode[]
}

export interface BlockchainHistoryNode {
  id: string
  label: string
  timestamp: string
  createdAt: string
  editedAt?: string
  deletedAt?: string
  txHash: string
  blockNumber: number
  status: 'VALID' | 'TRANSFERRED' | 'UTILIZED' | 'EDITED' | 'DELETED'
  actor: string
  actionType: 'CREATE' | 'UPDATE' | 'TRANSFER' | 'UTILIZATION' | 'DELETE'
  dataSnapshot: Record<string, string | number>
  notes?: string
  children?: BlockchainHistoryNode[]
}

export const TOTAL_CERTIFICATES = 52

export const certificateRecords: CertificateRecord[] = [
  { sno: 1, name: 'रामनारायण पिता मांगीलाल देवडा ,,', city: 'INDORE', issuedArea: 23.28, balanceArea: 23.28, marketValue: 30000, issueDate: '29-11-2025', certificateNo: 'DRC/2025/00016/Indore', issueTransactionNo: '249' },
  { sno: 2, name: 'Mohammad Rafique Multani', city: 'INDORE', issuedArea: 107.16, balanceArea: 107.16, marketValue: 30000, issueDate: '01-12-2025', certificateNo: 'DRC/2025/00017/Indore', issueTransactionNo: '250' },
  { sno: 3, name: 'Vasu Jhawar', city: 'INDORE', issuedArea: 84, balanceArea: 0, marketValue: 45000, issueDate: '05-12-2025', certificateNo: 'DRC/2025/00018/Indore', issueTransactionNo: '251' },
  { sno: 4, name: 'श्री गजेन्द्र कसेरा/ममता कसेरा', city: 'INDORE', issuedArea: 78.08, balanceArea: 78.08, marketValue: 26500, issueDate: '10-12-2025', certificateNo: 'DRC/2025/00019/Indore', issueTransactionNo: '252' },
  { sno: 5, name: 'बी.के. सालगर पिता खण्डेराव सालगर', city: 'INDORE', issuedArea: 56.28, balanceArea: 56.28, marketValue: 60000, issueDate: '12-12-2025', certificateNo: 'DRC/2025/00020/Indore', issueTransactionNo: '253' },
  { sno: 6, name: 'सुमनलता तिवारी', city: 'INDORE', issuedArea: 25.416, balanceArea: 25.416, marketValue: 26500, issueDate: '14-12-2025', certificateNo: 'DRC/2025/00021/Indore', issueTransactionNo: '254' },
  { sno: 7, name: 'विजय पिता दुर्लभ दास', city: 'INDORE', issuedArea: 42.78, balanceArea: 0, marketValue: 50000, issueDate: '18-12-2025', certificateNo: 'DRC/2025/00022/Indore', issueTransactionNo: '255' },
  { sno: 8, name: 'Tushar Kumawat', city: 'INDORE', issuedArea: 35, balanceArea: 35, marketValue: 30000, issueDate: '20-12-2025', certificateNo: 'DRC/2025/00023/Indore', issueTransactionNo: '256' },
  { sno: 9, name: 'पुष्पा वर्मा', city: 'INDORE', issuedArea: 28, balanceArea: 28, marketValue: 23000, issueDate: '23-12-2025', certificateNo: 'DRC/2025/00024/Indore', issueTransactionNo: '257' },
  { sno: 10, name: 'Manu Bai', city: 'INDORE', issuedArea: 25.12, balanceArea: 25.12, marketValue: 30000, issueDate: '24-12-2025', certificateNo: 'DRC/2025/00025/Indore', issueTransactionNo: '258' },
  { sno: 11, name: 'मो. जाकीर पिता मों. इस्माईल राजा आयरन टेडस', city: 'INDORE', issuedArea: 34.56, balanceArea: 34.56, marketValue: 30000, issueDate: '27-12-2025', certificateNo: 'DRC/2025/00026/Indore', issueTransactionNo: '259' },
  { sno: 12, name: 'राजकुमारी पति महेश कुमार', city: 'INDORE', issuedArea: 37.82, balanceArea: 37.82, marketValue: 25000, issueDate: '29-12-2025', certificateNo: 'DRC/2025/00027/Indore', issueTransactionNo: '260' },
  { sno: 13, name: 'विजय षंकर षुक्ला', city: 'INDORE', issuedArea: 64.02, balanceArea: 64.02, marketValue: 30000, issueDate: '31-12-2025', certificateNo: 'DRC/2025/00028/Indore', issueTransactionNo: '261' },
  { sno: 14, name: 'सत्यनारायण खण्डेवाल', city: 'INDORE', issuedArea: 118.8, balanceArea: 118.8, marketValue: 50000, issueDate: '02-01-2026', certificateNo: 'DRC/2026/00029/Indore', issueTransactionNo: '262' },
  { sno: 15, name: 'Anshul Jain', city: 'INDORE', issuedArea: 61.88, balanceArea: 61.88, marketValue: 50000, issueDate: '04-01-2026', certificateNo: 'DRC/2026/00030/Indore', issueTransactionNo: '263' },
  { sno: 16, name: 'Ridhima Ojha', city: 'INDORE', issuedArea: 53.28, balanceArea: 53.28, marketValue: 60000, issueDate: '06-01-2026', certificateNo: 'DRC/2026/00031/Indore', issueTransactionNo: '264' },
  { sno: 17, name: 'Vasudha Jhawar', city: 'INDORE', issuedArea: 42.78, balanceArea: 42.78, marketValue: 50000, issueDate: '08-01-2026', certificateNo: 'DRC/2026/00032/Indore', issueTransactionNo: '265' },
  { sno: 18, name: 'Hindraj Rajoriya', city: 'INDORE', issuedArea: 21.4, balanceArea: 21.4, marketValue: 50000, issueDate: '10-01-2026', certificateNo: 'DRC/2026/00033/Indore', issueTransactionNo: '266' },
  { sno: 19, name: 'Vasu Jhawar', city: 'INDORE', issuedArea: 21.96, balanceArea: 0, marketValue: 45000, issueDate: '12-01-2026', certificateNo: 'DRC/2026/00034/Indore', issueTransactionNo: '267' },
]

export const buildLedgerData = (record: CertificateRecord): LedgerData => {
  const issuedDetails: LedgerTransaction[] = [
    {
      sno: 1,
      transactionNo: record.issueTransactionNo,
      transactionDate: record.issueDate,
      holderName: record.name,
      issuedArea: record.issuedArea,
      balanceArea: record.issuedArea,
      creditDebit: 'Cr.',
    },
  ]

  const utilized = Math.max(record.issuedArea - record.balanceArea, 0)
  const saleTransferDetails: LedgerTransaction[] =
    utilized > 0
      ? [
          {
            sno: 1,
            transactionNo: `${Number(record.issueTransactionNo) + 1000}`,
            transactionDate: '20-03-2026',
            holderName: record.name,
            issuedArea: utilized,
            balanceArea: record.balanceArea,
            creditDebit: 'Dr.',
          },
        ]
      : []

  const historyTree: BlockchainHistoryNode[] = [
    {
      id: `${record.sno}-root`,
      label: `Certificate Issued (${record.certificateNo})`,
      timestamp: record.issueDate,
      createdAt: record.issueDate,
      txHash: `0xISSUED${record.sno.toString().padStart(4, '0')}`,
      blockNumber: 10000 + record.sno,
      status: 'VALID',
      actor: 'Town Planning Officer',
      actionType: 'CREATE',
      dataSnapshot: {
        certificateNo: record.certificateNo,
        holderName: record.name,
        city: record.city,
        issuedAreaSqMt: record.issuedArea,
        balanceAreaSqMt: record.balanceArea,
        marketValuePerSqMt: record.marketValue,
      },
      notes: 'Initial DRC certificate creation and blockchain anchoring.',
      children: [
        {
          id: `${record.sno}-update-1`,
          label: 'Record Edited',
          timestamp: '15-02-2026 11:20',
          createdAt: record.issueDate,
          editedAt: '15-02-2026 11:20',
          txHash: `0xEDIT${record.sno.toString().padStart(4, '0')}`,
          blockNumber: 10500 + record.sno,
          status: 'EDITED',
          actor: 'Data Entry Clerk',
          actionType: 'UPDATE',
          dataSnapshot: {
            certificateNo: record.certificateNo,
            holderName: record.name,
            city: record.city,
            updatedMarketValuePerSqMt: record.marketValue,
            updatedBalanceAreaSqMt: record.balanceArea,
          },
          notes: 'Market value and balance fields were revalidated.',
          children: saleTransferDetails.length
            ? [
                {
                  id: `${record.sno}-transfer-1`,
                  label: 'Sale/Transfer Entry',
                  timestamp: saleTransferDetails[0].transactionDate,
                  createdAt: saleTransferDetails[0].transactionDate,
                  editedAt: '22-03-2026 09:10',
                  txHash: `0xTRAN${record.sno.toString().padStart(4, '0')}`,
                  blockNumber: 11000 + record.sno,
                  status: 'TRANSFERRED',
                  actor: 'Transfer Officer',
                  actionType: 'TRANSFER',
                  dataSnapshot: {
                    transactionNo: saleTransferDetails[0].transactionNo,
                    transferAreaSqMt: saleTransferDetails[0].issuedArea,
                    balanceAfterTransferSqMt: saleTransferDetails[0].balanceArea,
                    creditDebit: saleTransferDetails[0].creditDebit,
                  },
                  notes: 'Transfer executed and confirmed on blockchain.',
                  children: [
                    {
                      id: `${record.sno}-delete-log-1`,
                      label: 'Legacy Draft Entry Deleted',
                      timestamp: '24-03-2026 18:30',
                      createdAt: '23-03-2026 08:55',
                      deletedAt: '24-03-2026 18:30',
                      txHash: `0xDEL${record.sno.toString().padStart(4, '0')}`,
                      blockNumber: 11200 + record.sno,
                      status: 'DELETED',
                      actor: 'System Auditor',
                      actionType: 'DELETE',
                      dataSnapshot: {
                        deletedRecordType: 'Draft Transfer Ledger',
                        reason: 'Duplicate draft transaction removed',
                      },
                      notes: 'Deleted record retained in immutable blockchain history.',
                    },
                  ],
                },
              ]
            : [],
        },
      ],
    },
  ]

  return {
    summary: record,
    issuedDetails,
    saleTransferDetails,
    utilizationDetails: [],
    blockchainVerified: true,
    blockchainTxHash: `0xISSUED${record.sno.toString().padStart(4, '0')}`,
    blockNumber: 10000 + record.sno,
    historyTree,
  }
}

export const getCertificateBySno = (sno: number) =>
  certificateRecords.find((record) => record.sno === sno) ?? null
