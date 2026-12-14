import type { Variation } from '@useyampi/store-components/lib/types'
import { RichText } from '@useyampi/store-components/rich-text'
import { lines, type Settings } from './shared'

const ID = 'guia-de-tamanhos'

const plain = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim()

const cells = (row: string) => row.split(/\s*[|;]\s*/).map((cell) => cell.trim())

function tablesFor(settings: Settings, variations: Variation[]) {
  const names = variations.map((variation) => plain(variation.name))
  return ['size_table', 'size_table_2'].flatMap((key) => {
    const rows = lines(settings[key]).map(cells)
    const wanted = (settings[`${key}_for`] ?? '').split(',').map(plain).filter(Boolean)
    const fits = names.length > 0 && (!wanted.length || names.some((name) => wanted.includes(name)))
    return fits && rows.length > 1 ? [{ key, title: settings[`${key}_title`] as string | null, head: rows[0], body: rows.slice(1) }] : []
  })
}

export function SizeGuide({ settings, variations }: { settings: Settings; variations: Variation[] }) {
  const tables = settings.size_guide === false ? [] : tablesFor(settings, variations)
  if (!tables.length) return null
  const title = settings.size_guide_title || 'Guia de tamanhos'

  return (
    <div className="size-guide">
      <button type="button" className="size-guide-open" commandfor={ID} command="show-modal">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2.5 8.5h19v7h-19z" />
          <path d="M6 8.5v3M9.5 8.5v4M13 8.5v3M16.5 8.5v4" />
        </svg>
        {settings.size_guide_label || title}
      </button>
      <dialog id={ID} className="sheet" aria-labelledby={`${ID}-titulo`} closedby="any">
        <header className="sheet-head">
          <h2 id={`${ID}-titulo`}>{title}</h2>
          <button type="button" className="icon-button" commandfor={ID} command="close" aria-label="Fechar o guia de tamanhos">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </header>
        {Array.isArray(settings.size_guide_text) && settings.size_guide_text.length > 0 && <RichText value={settings.size_guide_text} />}
        {tables.map((table) => (
          <figure key={table.key} className="size-table">
            {table.title && <figcaption>{table.title}</figcaption>}
            <div className="table-scroll" role="region" aria-label={table.title || title} tabIndex={0}>
              <table>
                <thead>
                  <tr>
                    {table.head.map((cell, index) => (
                      <th key={index} scope="col">
                        {cell}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {table.body.map((row, index) => (
                    <tr key={index}>
                      {table.head.map((_, column) =>
                        column === 0 ? (
                          <th key={column} scope="row">
                            {row[column] ?? ''}
                          </th>
                        ) : (
                          <td key={column}>{row[column] ?? ''}</td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </figure>
        ))}
      </dialog>
    </div>
  )
}
