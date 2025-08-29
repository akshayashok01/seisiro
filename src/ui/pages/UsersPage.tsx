import { useState, useEffect } from "react";
import SearchBar from "../components/users/SearchBar";
import SortDropdown from "../components/users/SortDropdown";
import FilterDropdown from "../components/users/FilterDropdown";
import AddButton from "../components/users/AddButton";
import UsersGrid from "../components/users/UsersGrid";
import Pagination from "../components/users/Pagination";
import { useUsers } from "../hooks/useUsers";
import { SortBy } from "../../infrastructure/api/fetchUser";

export default function UsersPage() {
  const [page, setPage] = useState(1);
  const pageSize = 6;

  const [query, setQuery] = useState("");
  const [filterRole, setFilterRole] = useState<string | null>(null);
  const [sort, setSort] = useState<SortBy>(SortBy.LAST_MODIFIED);

  const { users, meta} = useUsers(page, pageSize, query, filterRole, sort);

  // Reset to first page if query/filter/sort changes
  useEffect(() => setPage(1), [query, filterRole, sort]);

  const totalPages = meta?.totalPages ?? 1;

  const handleEdit = (id: string) => console.log("edit", id);
  const handleDelete = (id: string) => console.log("delete", id);
  const handleAdd = () => console.log("open add user form");

  return (
    <div className="p-4">
      {/* Controls */}
      <div className="row g-3 align-items-center mb-4">
        <div className="ms-4 col-12 col-md-6 col-lg-3">
          <SearchBar value={query} onChange={setQuery} />
        </div>
        <div className="col-12 col-md-6 col-lg-3 d-flex align-items-center">
          <label className="ms-3 fw-semibold col-lg-3">Sort by:</label>
          <SortDropdown value={sort} onChange={setSort} />
        </div>

        <div className="col-12 col-md-6 col-lg-3 d-flex align-items-center">
            <label className="ms-3 fw-semibold col-lg-3">Filter by:</label>
            <FilterDropdown value={filterRole} onChange={setFilterRole} />
        </div>

        <div className="col-12 col-md-6 col-lg-2 text-end">
          <AddButton onAdd={handleAdd} />
        </div>
      </div>

      {/* Users Grid */}
      <UsersGrid
        users={users}
        page={page}
        pageSize={pageSize}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Pagination */}
      <div className="mt-4">
        <Pagination
          totalPages={totalPages}
          currentPage={page}
          onPageChange={(p) => setPage(Math.max(1, Math.min(totalPages, p)))}
        />
      </div>
    </div>
  );
}
