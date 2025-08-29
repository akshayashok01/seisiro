import React from 'react';
import { User } from '../../../shared/types/user';
import UserCard from './UserCard';

type Props = {
  users: User[];
  page: number;
  pageSize?: number;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
};

export default function UsersGrid({ users, onEdit, onDelete }: Props) {
  return (
    <div className="container">
      <div className="row g-3">
        {users.map((u) => (
          <div key={u.id} className="col-12 col-md-6 col-lg-4">
            <UserCard user={u} onEdit={onEdit} onDelete={onDelete} />
          </div>
        ))}
      </div>
    </div>
  );
}

