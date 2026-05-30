export function ProfileSummary({ user }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5">
      <div className="mb-5">
        <h2 className="text-lg font-bold text-slate-950">អ្នកប្រើប្រាស់បច្ចុប្បន្ន</h2>
      </div>

      {user ? (
        <dl className="grid gap-4">
          <ProfileField label="ID" value={user._id} mono />
          <ProfileField label="Username" value={user.username} />
          <ProfileField label="Email" value={user.email} />
          <ProfileField label="Role" value={user.role || 'user'} />
        </dl>
      ) : (
        <div className="flex items-center gap-3 rounded-md bg-slate-50 p-4 text-sm text-slate-500">
          <i className="bi bi-person-dash" aria-hidden="true" />
          <span>មិនមានគណនី</span>
        </div>
      )}
    </section>
  );
}

function ProfileField({ label, value, mono = false }) {
  return (
    <div className="grid gap-1">
      <dt className="text-xs font-bold uppercase tracking-wide text-slate-500">{label}</dt>
      <dd className={`m-0 break-all text-sm text-slate-900 ${mono ? 'font-mono' : ''}`}>
        {value || '-'}
      </dd>
    </div>
  );
}
