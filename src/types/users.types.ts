export interface User {
  id: string;
  userName: string;
  email: string | null;
  firstName: string;
  lastName: string | null;
  middleName: string | null;
  fullName: string;
  role: string;
  photoUrl: string | null;
  isBlocked: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UsersResponse {
  items: User[];
  total: number;
  page: number;
  pageSize: number;
}

export type UserSortBy =
  | "userName"
  | "email"
  | "firstName"
  | "lastName"
  | "role"
  | "isBlocked"
  | "createdAt";

export interface UsersParams {
  page?: number;
  pageSize?: number;
  search?: string;
  role?: string;
  isBlocked?: boolean;
  sortBy?: UserSortBy;
  sortDesc?: boolean;
  lang?: "ru" | "en" | "tg";
}
