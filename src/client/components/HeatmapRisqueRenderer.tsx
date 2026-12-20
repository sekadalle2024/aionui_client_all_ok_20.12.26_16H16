import React, { useMemo, useState } from 'react';
import type { N8nDesignBlock, TableHeaderCell } from '../types/tableDesign';
import { applyDesignBlocksToTable, parseDesignObjectToBlocks } from '../utils/n8nDesignModeling';

interface HeatmapRisqueRendererProps {
  data: unknown;
  isDark?: boolean;
}

const isDesignKey = (key: string) => {
  const lower = key.toLowerCase().trim();
  return lower.includes('modélisation design') || lower.includes('modelisation design');
};

const HeatmapRisqueRenderer: React.FC<HeatmapRisqueRendererProps> = ({ data, isDark = false }) => {
  const [openSection, setOpenSection] = useState<'matrix' | 'table' | 'all'>('all');

  const parsed = useMemo(() => {
    const arr = Array.isArray(data) ? data : [data];
    const first = arr[0] as Record<string, unknown> | undefined;
    const dataObj = (first?.data && typeof first.data === 'object' ? first.data : first) as Record<string, unknown> | undefined;
    if (!dataObj) {
      return {
        header: null as Record<string, unknown> | null,
        risks: [] as Record<string, unknown>[],
        designBlocks: [] as N8nDesignBlock[],
      };
    }

    const cartoKey = Object.keys(dataObj).find((k) => k.toLowerCase().includes('etape') && k.toLowerCase().includes('cartographie')) || Object.keys(dataObj)[0];
    const tables = Array.isArray(dataObj[cartoKey]) ? (dataObj[cartoKey] as Record<string, unknown>[]) : [];
    let header: Record<string, unknown> | null = null;
    let risks: Record<string, unknown>[] = [];
    const designBlocks: N8nDesignBlock[] = [];

    for (const t of tables) {
      if (!t || typeof t !== 'object') continue;
      for (const [entryKey, val] of Object.entries(t)) {
        if (isDesignKey(entryKey)) {
          if (val && typeof val === 'object' && !Array.isArray(val)) {
            designBlocks.push(...parseDesignObjectToBlocks(val as Record<string, unknown>));
          }
          continue;
        }
        if (Array.isArray(val)) {
          if (risks.length === 0) {
            risks = val as Record<string, unknown>[];
          }
        } else if (val && typeof val === 'object') {
          if (!header) {
            header = val as Record<string, unknown>;
          }
        }
      }
    }

    return { header, risks, designBlocks };
  }, [data]);

  const getBadgeClass = (val: string) => {
    const low = val.toLowerCase();
    if (low.includes('critique') || low.includes('élevé') || low.includes('eleve') || low.includes('fort')) {
      return 'bg-red-600 text-white';
    }
    if (low.includes('moyen') || low.includes('modér') || low.includes('moder')) {
      return 'bg-yellow-400 text-gray-900';
    }
    if (low.includes('faible') || low.includes('mineur')) {
      return 'bg-green-600 text-white';
    }
    return isDark ? 'bg-gray-700 text-gray-200' : 'bg-gray-100 text-gray-800';
  };

  const { columns, headerRows, rows } = useMemo(() => {
    if (parsed.risks.length === 0) {
      return {
        columns: [] as string[],
        headerRows: null as TableHeaderCell[][] | null,
        rows: [] as string[][],
      };
    }

    const orderedCols: string[] = [];
    const seen = new Set<string>();
    parsed.risks.forEach((r) => {
      if (!r || typeof r !== 'object') return;
      Object.keys(r).forEach((k) => {
        if (!seen.has(k)) {
          seen.add(k);
          orderedCols.push(k);
        }
      });
    });

    const matrix = parsed.risks.map((r) =>
      orderedCols.map((col) => {
        const val = r?.[col];
        return val === null || val === undefined ? '-' : String(val);
      })
    );

    if (parsed.designBlocks.length > 0 && orderedCols.length >= 3) {
      const designed = applyDesignBlocksToTable(
        {
          id: 'heatmap-risks-tbl',
          title: 'Cartographie des risques',
          headers: orderedCols,
          rows: matrix,
        },
        parsed.designBlocks,
        1
      );
      if (Array.isArray(designed.headerRows) && designed.headerRows.length > 1) {
        return {
          columns: designed.headers,
          headerRows: designed.headerRows,
          rows: designed.rows,
        };
      }
    }

    return {
      columns: orderedCols,
      headerRows: null as TableHeaderCell[][] | null,
      rows: matrix,
    };
  }, [parsed.designBlocks, parsed.risks]);

  return (
    <div className='my-3 space-y-4'>
      {parsed.header && (
        <div data-eaudit-table='true' className='overflow-x-auto rounded-none border border-gray-200 dark:border-gray-700'>
          <table className='min-w-full'>
            <thead>
              <tr>
                <th>Rubrique</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(parsed.header).map(([k, v]) => (
                <tr key={k}>
                  <td className='font-semibold'>{k}</td>
                  <td>{typeof v === 'object' && v !== null ? JSON.stringify(v) : String(v ?? '-')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className='flex gap-2 flex-wrap'>
        <button type='button' onClick={() => setOpenSection('all')} style={openSection === 'all' ? { background: 'var(--eaudit-accordion-cover-bg, #6b1102)', color: '#ffffff' } : undefined} className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${openSection === 'all' ? '' : 'bg-white/85 dark:bg-black/25 text-gray-800 dark:text-gray-100 border border-gray-300/70 dark:border-white/15'}`}>
          Vue complète ({parsed.risks.length} risques)
        </button>
        <button type='button' onClick={() => setOpenSection('matrix')} style={openSection === 'matrix' ? { background: 'var(--eaudit-accordion-cover-bg, #6b1102)', color: '#ffffff' } : undefined} className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${openSection === 'matrix' ? '' : 'bg-white/85 dark:bg-black/25 text-gray-800 dark:text-gray-100 border border-gray-300/70 dark:border-white/15'}`}>
          Matrice Heatmap
        </button>
        <button type='button' onClick={() => setOpenSection('table')} style={openSection === 'table' ? { background: 'var(--eaudit-accordion-cover-bg, #6b1102)', color: '#ffffff' } : undefined} className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${openSection === 'table' ? '' : 'bg-white/85 dark:bg-black/25 text-gray-800 dark:text-gray-100 border border-gray-300/70 dark:border-white/15'}`}>
          Tableau détaillé
        </button>
      </div>

      {(openSection === 'all' || openSection === 'matrix') && parsed.risks.length > 0 && (
        <div className='p-4 rounded-lg border border-gray-200 dark:border-white/15 bg-white dark:bg-black/20'>
          <div className='text-sm font-bold text-[#6b1102] dark:text-[#ff6b5b] mb-3'>Cartographie synthétique des risques</div>
          <div className='grid grid-cols-1 sm:grid-cols-3 gap-3'>
            {[
              { label: 'Risques Critiques / Élevés', color: 'border-red-500 bg-red-50 dark:bg-red-950/30', match: (s: string) => /critique|élev|elev|fort/i.test(s) },
              { label: 'Risques Moyens / Modérés', color: 'border-yellow-500 bg-yellow-50 dark:bg-yellow-950/30', match: (s: string) => /moyen|modér|moder/i.test(s) },
              { label: 'Risques Faibles', color: 'border-green-500 bg-green-50 dark:bg-green-950/30', match: (s: string) => /faible|mineur/i.test(s) },
            ].map((bucket) => {
              const items = parsed.risks.filter((r) => {
                const crit = String(r['Criticité nette'] ?? r['Criticité brute'] ?? r['Criticité'] ?? r['Priorité'] ?? '');
                return bucket.match(crit);
              });
              return (
                <div key={bucket.label} className={`p-3 rounded-lg border-l-4 ${bucket.color}`}>
                  <div className='text-xs font-bold uppercase tracking-wide text-gray-700 dark:text-gray-200 mb-2'>
                    {bucket.label} ({items.length})
                  </div>
                  <ul className='space-y-1 text-xs text-gray-700 dark:text-gray-300'>
                    {items.slice(0, 6).map((item, idx) => (
                      <li key={idx} className='truncate'>
                        • {String(item['Risque identifié'] || item['Risque'] || item['Tâche clé'] || item['Processus'] || `Risque ${idx + 1}`)}
                      </li>
                    ))}
                    {items.length === 0 && <li className='italic text-gray-400'>Aucun</li>}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {(openSection === 'all' || openSection === 'table') && parsed.risks.length > 0 && (
        <div data-eaudit-table='true' className='overflow-x-auto rounded-none border border-gray-200 dark:border-gray-700'>
          <table className={`min-w-full${headerRows ? ' eaudit-design-table' : ''}`} data-design-table={headerRows ? 'true' : undefined}>
            <thead>
              {headerRows ? (
                headerRows.map((hRow, hrIdx) => (
                  <tr key={hrIdx}>
                    {hRow.map((cell, cIdx) => (
                      <th
                        key={`${hrIdx}-${cell.colIndex}-${cIdx}`}
                        colSpan={cell.colSpan && cell.colSpan > 1 ? cell.colSpan : undefined}
                        rowSpan={cell.rowSpan && cell.rowSpan > 1 ? cell.rowSpan : undefined}
                        style={{ textAlign: 'center' }}
                      >
                        {cell.label}
                      </th>
                    ))}
                  </tr>
                ))
              ) : (
                <tr>
                  {columns.map((col) => (
                    <th key={col}>{col}</th>
                  ))}
                </tr>
              )}
            </thead>
            <tbody>
              {rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {columns.map((col, cIdx) => {
                    const val = String(row[cIdx] ?? '-');
                    const isRiskCol = /critic|probab|impact|priorit/i.test(col);
                    return <td key={`${rIdx}-${col}`}>{isRiskCol ? <span className={`inline-block px-2 py-0.5 rounded text-xs font-semibold ${getBadgeClass(val)}`}>{val}</span> : val}</td>;
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default HeatmapRisqueRenderer;
