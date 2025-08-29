import { useState, useEffect } from "react";
import { fetchUsers, SortBy } from "../../infrastructure/api/fetchUser";
import { UserResponse } from "../../application/dto/userResponse";

export function useUsers(
  page: number,
  pageSize: number,
  query: string,
  filterRole: string | null,
  sort: SortBy
) {
  const [users, setUsers] = useState<UserResponse["data"]>([]);
  const [meta, setMeta] = useState<Omit<UserResponse, "data"> | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetchUsers(page, pageSize, query, filterRole, sort)
      .then((res) => {
        setUsers(res.data);
        setMeta({
          currentPage: res.currentPage,
          totalPages: res.totalPages,
          pageSize: res.pageSize,
          totalRecords: res.totalRecords,
        });
      })
      .finally(() => setLoading(false));
  }, [page, pageSize, query, filterRole, sort]);

  return { users, meta, loading };
}
