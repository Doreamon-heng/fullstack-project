import { useMemo, useState } from 'react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

const buildInitialForm = (config, selectedItem) => {
  if (selectedItem && config.toForm) {
    return config.toForm(selectedItem);
  }

  const base = selectedItem ? { id: selectedItem._id || '' } : {};

  config.fields.forEach((field) => {
    base[field.name] = selectedItem?.[field.name] ?? '';
  });

  return base;
};

export function ResourceForm({ config, selectedItem, loading, disabled, onSave, onClear }) {
  const initialForm = useMemo(
    () => buildInitialForm(config, selectedItem),
    [config, selectedItem],
  );
  const [form, setForm] = useState(initialForm);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const payload = Object.fromEntries(
      Object.entries(form).filter(([, value]) => String(value).trim() !== ''),
    );
    const saved = await onSave(payload);

    if (saved && !selectedItem) {
      setForm(buildInitialForm(config, null));
    }
  };

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-950">
            {selectedItem ? `Edit ${config.label}` : `New ${config.label}`}
          </h2>
          <p className="text-sm text-slate-500">វាយបញ្ចូលទិន្នន័យនៅខាងក្រោមនេះ</p>
        </div>
        {selectedItem && (
          <Button icon="bi-plus-lg" onClick={onClear}>
            New
          </Button>
        )}
      </div>

      <form className="grid gap-4" onSubmit={handleSubmit}>
        {selectedItem && (
          <Input label="ID" name="id" value={form.id || selectedItem._id || ''} onChange={updateField} />
        )}

        {config.fields.map((field) => (
          <Input
            key={field.name}
            label={field.label}
            name={field.name}
            type={field.type || 'text'}
            value={form[field.name] || ''}
            onChange={updateField}
            required={field.required}
          />
        ))}

        <Button type="submit" variant="primary" icon="bi-save" disabled={disabled || loading}>
          {loading ? 'Saving...' : 'Save'}
        </Button>
      </form>
    </section>
  );
}
