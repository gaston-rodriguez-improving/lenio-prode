'use client'
import { Table } from '@/components/common/Table'

type Row = { userId: string; name: string; email: string; total: number }

export function NotifyTable({ rows }: { rows: Row[] }) {
  return (
    <Table
      data={rows}
      columns={[
        { header: 'User', accesor: (row) => row.name },
        { header: 'Email', accesor: (row) => row.email },
        { header: 'Total', align: 'RIGHT', accesor: (row) => row.total },
      ]}
    />
  )
}
