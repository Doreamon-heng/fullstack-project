import { Button } from '../../components/ui/Button';

export function UserTable({ users, loading, disabled, onRefresh, onSelect }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-950">Users</h2>
          <p className="text-sm text-slate-500">Data from `/api/users`.</p>
        </div>
        <Button icon="bi-arrow-clockwise" onClick={onRefresh} disabled={disabled || loading}>
          Refresh
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-[760px] w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wide text-slate-500">
              <th className="py-3 pr-4">អ្នកប្រើប្រាស់</th>
              <th className="py-3 pr-4">Email</th>
              <th className="py-3 pr-4">តួនាទី</th>
              <th className="py-3 pr-4">ID</th>
              <th className="py-3 text-right">ការងារ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm text-slate-800">
            {users.map((user) => (
              <tr key={user._id}>
                <td className="py-3 pr-4 font-semibold">{user.username}</td>
                <td className="py-3 pr-4">{user.email}</td>
                <td className="py-3 pr-4">
                  <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                    {user.role || 'user'}
                  </span>
                </td>
                <td className="py-3 pr-4 font-mono text-xs text-slate-500">{user._id}</td>
                <td className="py-3 text-right">
                  <Button className="min-h-8 px-3" icon="bi-pencil-square" onClick={() => onSelect(user)}>
                    Edit
                  </Button>
                </td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr>
                <td className="py-8 text-center text-slate-500" colSpan="5">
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
