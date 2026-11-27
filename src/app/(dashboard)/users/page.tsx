"use client";

import { useEffect, useState } from "react";


import UsersStats from "@/components/dashboard/users/users-stats";
import UsersFilters from "@/components/dashboard/users/users-filters";
import UsersTable from "@/components/dashboard/users/users-table";
import UsersPagination from "@/components/dashboard/users/users-pagination";

import { useUsers } from "@/hooks/users/use-users";
import type { UserSortBy } from "@/types/users.types";
import UsersHeader from "@/components/dashboard/users/users-headers";

export default function UsersPage() {
  // Search
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // Filters
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");

  // Pagination
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  // Sorting
  const [sortBy, setSortBy] = useState<UserSortBy>("createdAt");
  const [sortDesc, setSortDesc] = useState(true);

  // Debounce search
  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 400);

    return () => clearTimeout(timeout);
  }, [search]);

  // Search handler
  const handleSearch = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  // Role filter
  const handleRoleChange = (value: string) => {
    setRole(value);
    setPage(1);
  };

  // Status filter
  const handleStatusChange = (value: string) => {
    setStatus(value);
    setPage(1);
  };

  // Page size
  const handlePageSizeChange = (size: number) => {
    setPageSize(size);
    setPage(1);
  };

  // Sorting
  const handleSort = (field: UserSortBy) => {
    if (sortBy === field) {
      setSortDesc((prev) => !prev);
    } else {
      setSortBy(field);
      setSortDesc(false);
    }

    setPage(1);
  };

  // API request
  const { data, isLoading, isError, refetch } = useUsers({
    page,
    pageSize,
    search: debouncedSearch || undefined,
    role: role || undefined,
    isBlocked: status === "" ? undefined : status === "true",
    sortBy,
    sortDesc,
    lang: "ru",
  });

  return (
    <div className="space-y-7">
      {/* Header */}
      <UsersHeader />

      {/* Statistics */}
      <UsersStats />

      {/* Search and filters */}
      <UsersFilters
        search={search}
        onSearchChange={handleSearch}
        role={role}
        onRoleChange={handleRoleChange}
        status={status}
        onStatusChange={handleStatusChange}
        roles={[]}
      />

      {/* Error */}
      {isError ? (
        <div className="rounded-2xl border border-rose-200 bg-white p-8 text-center">
          <p className="font-semibold text-rose-600">
            Не удалось загрузить пользователей
          </p>

          <p className="mt-2 text-sm text-slate-500">
            Проверьте подключение к серверу и авторизацию.
          </p>

          <button
            type="button"
            onClick={() => refetch()}
            className="mt-4 rounded-xl bg-[#102a43] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#183b5c]"
          >
            Повторить
          </button>
        </div>
      ) : (
        <>
          {/* Users table */}
          <UsersTable
            users={data?.items ?? []}
            sortBy={sortBy}
            sortDesc={sortDesc}
            onSort={handleSort}
            isLoading={isLoading}
          />

          {/* Pagination */}
          <UsersPagination
            page={page}
            pageSize={pageSize}
            total={data?.total ?? 0}
            onPageChange={setPage}
            onPageSizeChange={handlePageSizeChange}
          />
        </>
      )}
    </div>
  );
}
