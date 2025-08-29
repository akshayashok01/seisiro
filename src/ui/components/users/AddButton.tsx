import React from 'react';

type Props = {
  onAdd?: () => void;
};

export default function AddButton({ onAdd }: Props) {
  return (
    <button className="btn btn-primary" onClick={onAdd}>
      Add +
    </button>
  );
}
