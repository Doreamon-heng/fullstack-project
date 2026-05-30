import { useState } from 'react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

const initialForm = {
  username: '',
  email: '',
  password: '',
};

export function AuthPanel({ isAuthenticated, token, loading, onLogin, onRegister, onLogout }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState(initialForm);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (mode === 'login') {
      await onLogin({
        email: form.email.trim(),
        password: form.password,
      });
      return;
    }

    const registered = await onRegister({
      username: form.username.trim(),
      email: form.email.trim(),
      password: form.password,
    });

    if (registered) {
      setMode('login');
    }
  };

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-950">Access</h2>
          <p className="text-sm text-slate-500">Login token for protected API routes.</p>
        </div>
        {isAuthenticated && (
          <Button icon="bi-box-arrow-right" onClick={onLogout}>
            ចាកចេញ
          </Button>
        )}
      </div>

      {!isAuthenticated ? (
        <form className="grid gap-4" onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 rounded-md border border-slate-200 bg-slate-100 p-1">
            <button
              type="button"
              className={`rounded px-3 py-2 text-sm font-semibold ${mode === 'login' ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-500'}`}
              onClick={() => setMode('login')}
            >
              ចូលប្រើប្រាស់
            </button>
            <button
              type="button"
              className={`rounded px-3 py-2 text-sm font-semibold ${mode === 'register' ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-500'}`}
              onClick={() => setMode('register')}
            >
              ចុះឈ្មោះ
            </button>
          </div>

          {mode === 'register' && (
            <Input
              label="Username"
              name="username"
              value={form.username}
              onChange={updateField}
              autoComplete="username"
              required
            />
          )}

          <Input
            label={mode === 'login' ? 'Email or Username' : 'Email'}
            name="email"
            type={mode === 'login' ? 'text' : 'email'}
            value={form.email}
            onChange={updateField}
            autoComplete={mode === 'login' ? 'username' : 'email'}
            required
          />

          <Input
            label="Password"
            name="password"
            type="password"
            value={form.password}
            onChange={updateField}
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            required
          />

          <Button type="submit" variant="primary" icon={mode === 'login' ? 'bi-door-open' : 'bi-person-plus'} disabled={loading}>
            {loading ? 'Working...' : mode === 'login' ? 'Login' : 'Create Account'}
          </Button>
        </form>
      ) : (
        <div className="rounded-md bg-slate-50 p-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-emerald-700">
            <i className="bi bi-shield-check" aria-hidden="true" />
            <span>បានផ្ទៀងផ្ទាត់</span>
          </div>
          <p className="break-all font-mono text-xs text-slate-600">{token.slice(0, 48)}...</p>
        </div>
      )}
    </section>
  );
}
