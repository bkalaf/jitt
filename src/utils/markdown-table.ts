// src/utils/markdown-table.ts

export function toMarkdownTable(data: Record<string, any>[]): string {
  if (!data.length) return ''

  const headers = Object.keys(data[0])
  
  // Calculate maximum width for each column
  const colWidths = headers.map(header => {
    return Math.max(
      header.length,
      ...data.map(row => String(row[header] ?? '').length)
    )
  })

  // Helper to format a row with padding
  const formatRow = (values: string[]) => 
    '| ' + values.map((val, i) => val.padEnd(colWidths[i])).join(' | ') + ' |'

  const headerRow = formatRow(headers)
  const separatorRow = '| ' + colWidths.map(w => '-'.repeat(w)).join(' | ') + ' |'
  const bodyRows = data.map(row => 
    formatRow(headers.map(h => String(row[h] ?? '')))
  )

  return [headerRow, separatorRow, ...bodyRows].join('\n')
}