import { formatCell } from '../../utils/formatters';
import { Button } from '../ui/Button';

export function ResourceTable({ config, items, loading, disabled, onRefresh, onEdit, onDelete }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-950">{config.label}</h2>
          <p className="text-sm text-slate-500">{items.length} មិនមានទិន្នន័យណាមួយទេ។</p>
        </div>
        <Button icon="bi-arrow-clockwise" onClick={onRefresh} disabled={disabled || loading}>
          ម្ដងទៀត
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-[760px] w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wide text-slate-500">
              {config.columns.map((column) => (
                <th key={column.key} className="py-3 pr-4">
                  {column.label}
                </th>
              ))}
              <th className="py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm text-slate-800">
            {items.map((item) => (
              <tr key={item._id || item[config.idField]}>
                {config.columns.map((column) => (
                  <td key={column.key} className="py-3 pr-4">
                    {column.badge ? (
                      <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                        {formatCell(item[column.key], column.format)}
                      </span>
                    ) : (
                      <span>{formatCell(item[column.key], column.format)}</span>
                    )}
                  </td>
                ))}
                <td className="py-3">
                  <div className="flex justify-end gap-2">
                    <Button className="min-h-8 px-3" icon="bi-pencil-square" onClick={() => onEdit(item)}>
                      កែប្រែ
                    </Button>
                    <Button
                      className="min-h-8 px-3"
                      variant="danger"
                      icon="bi-trash"
                      onClick={() => onDelete(item)}
                      disabled={disabled || loading}
                    >
                      លុបចោល
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td className="py-8 text-center text-slate-500" colSpan={config.columns.length + 1}>
                  មិនមានទិន្នន័យណាមួយទេ។ សូមចុចប៊ូតុង "Refresh" ដើម្បីព្យាយាមម្តងទៀត។
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
