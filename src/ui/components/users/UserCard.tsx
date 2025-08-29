import React, { useState } from "react";
import { User } from "../../../shared/types/user";
import ConfirmDialog from "../common/ConfirmDialog";

type Props = {
  user: User;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
};

export default function UserCard({ user, onEdit, onDelete }: Props) {
  const [isActive, setIsActive] = useState(user.isActive);
  const [showConfirm, setShowConfirm] = useState(false);

  const toggleActive = () => setIsActive((prev) => !prev);

  const handleDelete = () => setShowConfirm(true);

  const confirmDelete = () => {
    onDelete?.(user.id);
    setShowConfirm(false);
  };

  return (
    <>
      <div className="card h-100 shadow-sm">
        <div className="card-body d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start">
            <h5 className="card-title mb-1">{user.name}</h5>

            {/* Toggle + Status */}
            <div className="text-center">
              <label className="switch">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={toggleActive}
                />
                <span className="slider round"></span>
              </label>
              <div
                style={{
                  fontSize: "12px",
                  marginTop: "4px",
                  color: isActive ? "#28a745" : "#6c757d",
                  fontWeight: 500,
                }}
              >
                {isActive ? "Active" : "Inactive"}
              </div>
            </div>
          </div>

          <p className="mb-1">
            <small className="text-muted">Email:</small> {user.email}
          </p>
          <p className="mb-1">
            <small className="text-muted">Phone:</small> {user.phoneNumber}
          </p>
          <p className="mb-3">
            <small className="text-muted">Role:</small> {user.roleType}
          </p>

          <div className="mt-auto d-flex gap-2">
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => onEdit?.(user.id)}
            >
              Edit
            </button>
            <button
              className="btn btn-danger btn-sm"
              onClick={handleDelete}
            >
              Delete
            </button>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      <ConfirmDialog
        show={showConfirm}
        title="Delete User"
        message={`Are you sure you want to delete "${user.name}"?`}
        onConfirm={confirmDelete}
        onCancel={() => setShowConfirm(false)}
      />
    </>
  );
}
