import React from 'react';

type Props = {
  value: string | null;
  onChange: (v: string | null) => void;
  roles?: string[];
};

export default function FilterDropdown({ value, onChange, roles = ['user', 'admin'] }: Props) {
  return (
    <select
      className="form-select"
      value={value ?? ''}
      onChange={(e) => onChange(e.target.value || null)}
    >
      <option value="">All</option>
      {roles.map(r => <option key={r} value={r}>{r}</option>)}
    </select>
  );
}
