import { useState } from 'react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

const emptyForm = {
  id: '',
  username: '',
  email: '',
  password: '',
};

const compactPayload = (form) => {
  return Object.fromEntries(
    Object.entries(form).filter(([, value]) => String(value).trim() !== ''),
  );
};

export function UserEditor({ selectedUser, loading, disabled, onSave, onUseCurrent }) {
  const [form, setForm] = useState(() => {
    if (selectedUser) {
      return {
        id: selectedUser._id || '',
        username: selectedUser.username || '',
        email: selectedUser.email || '',
        password: '',
      };
    }

    return emptyForm;
  });

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await onSave(compactPayload(form));
    setForm((current) => ({ ...current, password: '' }));
  };

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-950">កែប្រែអ្នកប្រើប្រាស់</h2>
          <p className="text-sm text-slate-500">កែប្រែឈ្មោះអ្នកប្រើប្រាស់ និងអ៊ីមែល</p>
        </div>
        <Button icon="bi-person-check" onClick={onUseCurrent} disabled={disabled || loading}>
          Me
        </Button>
      </div>

      <form className="grid gap-4" onSubmit={handleSubmit}>
        <Input
          label="User ID"
          name="id"
          value={form.id}
          onChange={updateField}
          placeholder="Mongo _id, username, or email"
        />
        <Input label="Username" name="username" value={form.username} onChange={updateField} />
        <Input label="Email" name="email" type="email" value={form.email} onChange={updateField} />
        <Input
          label="New Password"
          name="password"
          type="password"
          value={form.password}
          onChange={updateField}
          autoComplete="new-password"
        />

        <Button type="submit" variant="primary" icon="bi-save" disabled={disabled || loading}>
          Save Changes
        </Button>
      </form>
    </section>
  );
}
