export function AppLayout({
  children,
  navigation = [],
  activePage,
  onNavigate,
  user,
  onLogout,
  onLogin,
}) {
  return (
    <main className='min-h-screen bg-slate-100 lg:grid lg:grid-cols-[280px_minmax(0,1fr)]'>
      <aside className='border-b border-slate-200 bg-slate-950 text-white lg:min-h-screen lg:border-b-0 lg:border-r lg:border-slate-800'>
        <div className='flex items-center gap-3 px-5 py-5'>
          <div className='grid h-10 w-10 place-items-center rounded-lg bg-white text-slate-950'>
            <i className='bi bi-building' aria-hidden='true' />
          </div>
          <div>
            <p className='text-sm font-bold'>Guesthouse</p>
            <p className='text-xs text-slate-400'>Admin Dashboard</p>
          </div>
        </div>

        <nav className='flex gap-2 overflow-x-auto px-4 pb-4 lg:grid lg:overflow-visible'>
          {navigation.map((item) => (
            <button
              key={item.key}
              type='button'
              onClick={() => onNavigate(item.key)}
              className={`flex min-h-11 shrink-0 items-center gap-3 rounded-md px-3 text-left text-sm font-semibold transition lg:w-full ${
                activePage === item.key
                  ? 'bg-white text-slate-950'
                  : 'text-slate-300 hover:bg-slate-900 hover:text-white'
              }`}>
              <i className={`bi ${item.icon}`} aria-hidden='true' />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      <section className='min-w-0'>
        <header className='border-b border-slate-200 bg-white'>
          <div className='flex flex-col gap-4 px-4 py-4 sm:px-6 xl:flex-row xl:items-center xl:justify-between'>
            <div className='flex items-center justify-between gap-3 xl:justify-end'>
              <div className='min-w-0 text-right'>
                <p className='truncate text-sm font-bold text-slate-950'>
                  {user?.username || 'Admin'}
                </p>
                <p className='truncate text-xs text-slate-500'>
                  {user?.email || 'Not signed in'}
                </p>
              </div>
              <div>
                {user
                  ? onLogout && (
                      <button
                        type='button'
                        onClick={onLogout}
                        className='inline-flex min-h-10 items-center gap-2 rounded-md border border-slate-300 px-3 text-sm font-semibold text-slate-700 hover:bg-slate-50'>
                        <i
                          className='bi bi-box-arrow-right'
                          aria-hidden='true'
                        />
                        <span>ចាកចេញ</span>
                      </button>
                    )
                  : onLogin && (
                      <button
                        type='button'
                        onClick={onLogin}
                        className='inline-flex min-h-10 items-center gap-2 rounded-md border border-slate-300 px-3 text-sm font-semibold text-slate-700 hover:bg-slate-50'>
                        <i
                          className='bi bi-box-arrow-in-right'
                          aria-hidden='true'
                        />
                        <span>ចូលគណនី</span>
                      </button>
                    )}
              </div>
            </div>
          </div>
        </header>

        <div className='px-4 py-6 sm:px-6'>{children}</div>
      </section>
    </main>
  );
}
