import { User } from "../../shared/types/user";

export type UserResponse = {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalRecords: number;
  data: User[];
};
