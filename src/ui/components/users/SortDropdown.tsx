import React from 'react';
import { SortBy } from "../../../infrastructure/api/fetchUser";

type Props = {
  value: SortBy;
  onChange: (s: SortBy) => void;
};

export default function SortDropdown({ value, onChange }: Props) {
  return (
    <select className="form-select" value={value} onChange={(e) => onChange(e.target.value as SortBy)}>
      <option value="lastModifiedDesc">Last Modified(A→Z)</option>
      <option value="lastModifiedAsc">Last Modified(Z→A)</option>
      <option value="firstModifiedAsc">First Modified(A→Z)</option>
      <option value="firstModifiedDesc">First Modified(Z→A)</option>
    </select>
  );
}
