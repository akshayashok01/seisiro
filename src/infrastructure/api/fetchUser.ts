import { UserResponse } from "../../application/dto/userResponse";
import { User } from "../../shared/types/user";
// import users json
import allUsers from "../../mocks/users.json";

export enum SortBy {
  LAST_MODIFIED = "lastModified",
  FIRST_MODIFIED = "firstModified",
}

export async function fetchUsers(
  page: number = 1,
  pageSize: number = 6,
  query: string = "",
  filterRole: string | null = null,
  sort: SortBy = SortBy.LAST_MODIFIED
): Promise<UserResponse> {
  let processedUsers: User[] = allUsers;

  // Apply search query
  if (query) {
    processedUsers = processedUsers.filter((u) =>
      u.name.toLowerCase().includes(query.toLowerCase())
    );
  }

  // Apply role filter
  if (filterRole) {
    processedUsers = processedUsers.filter((u) => u.roleType === filterRole);
  }

  // Apply sorting
  if (sort === SortBy.LAST_MODIFIED) {
    processedUsers = [...processedUsers].sort(
      (a, b) =>
        new Date(b.lastModified ?? "").getTime() -
        new Date(a.lastModified ?? "").getTime()
    );
  } else if (sort === SortBy.FIRST_MODIFIED) {
    processedUsers = [...processedUsers].sort(
      (a, b) =>
        new Date(a.lastModified ?? "").getTime() -
        new Date(b.lastModified ?? "").getTime()
    );
  }

  const totalRecords = processedUsers.length;
  const totalPages = Math.ceil(totalRecords / pageSize);

  const start = (page - 1) * pageSize;
  const end = Math.min(start + pageSize, totalRecords);

  const data = processedUsers.slice(start, end);

  return Promise.resolve({
    currentPage: page,
    totalPages,
    pageSize,
    totalRecords,
    data,
  });
}
