"use client";

import { useState } from "react";

import { DataTable, type DataTableSortStatus } from "mantine-datatable";

import { Eye, Pencil, Ban, CalendarDays } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { User, UserSortBy } from "@/types/users.types";

interface UsersTableProps {
  users: User[];
  sortBy: UserSortBy;
  sortDesc: boolean;
  onSort: (field: UserSortBy) => void;
  isLoading: boolean;
}

const API_URL = process.env.NEXT_PUBLIC_BACKEND_API;

const roleStyles: Record<string, string> = {
  SuperAdmin: "bg-violet-50 text-violet-700",
  Admin: "bg-blue-50 text-blue-700",
  Editor: "bg-amber-50 text-amber-700",
};

function getInitials(user: User) {
  return (
    `${user.firstName?.[0] ?? ""}${user.lastName?.[0] ?? ""}`.toUpperCase() ||
    "U"
  );
}

function getAvatarUrl(photoUrl: string | null) {
  if (!photoUrl) return undefined;

  if (photoUrl.startsWith("http")) {
    return photoUrl;
  }

  if (!API_URL) return photoUrl;

  return `${API_URL.replace(/\/$/, "")}/${photoUrl.replace(/^\//, "")}`;
}

function formatDate(date: string) {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  return new Intl.DateTimeFormat("ru-RU", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parsedDate);
}

export default function UsersTable({
  users,
  sortBy,
  sortDesc,
  onSort,
  isLoading,
}: UsersTableProps) {
  const sortStatus: DataTableSortStatus<User> = {
    columnAccessor: sortBy,
    direction: sortDesc ? "desc" : "asc",
  };

  const handleSort = (status: DataTableSortStatus<User>) => {
    const field = status.columnAccessor as UserSortBy;

    if (field !== sortBy) {
      onSort(field);
      return;
    }

    if ((status.direction === "desc") !== sortDesc) {
      onSort(field);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
        <div>
          <h2 className="font-semibold text-[#102a43]">Список пользователей</h2>
          <p className="mt-1 text-xs text-slate-400">
            Учетные записи и права доступа
          </p>
        </div>

        <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
          {users.length} записей
        </span>
      </div>

      <DataTable<User>
        records={users}
        idAccessor="id"
        fetching={isLoading}
        minHeight={250}
        verticalSpacing="md"
        horizontalSpacing="lg"
        withTableBorder={false}
        withColumnBorders={false}
        highlightOnHover
        borderRadius={0}
        sortStatus={sortStatus}
        onSortStatusChange={handleSort}
        noRecordsText="Пользователи не найдены"
        columns={[
          {
            accessor: "firstName",
            title: "Пользователь",
            sortable: true,
            width: 250,
            render: (user) => (
              <div className="flex items-center gap-3">
                <UserAvatar user={user} />

                <div className="min-w-0">
                  <p className="whitespace-nowrap text-sm font-semibold text-slate-800">
                    {user.fullName}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    ID: {user.id.slice(0, 8)}
                  </p>
                </div>
              </div>
            ),
          },
          {
            accessor: "userName",
            title: "Логин",
            sortable: true,
            render: ({ userName }) => (
              <span className="text-sm text-slate-600">@{userName}</span>
            ),
          },
          {
            accessor: "email",
            title: "Email",
            sortable: true,
            render: ({ email }) => (
              <span className="text-sm text-slate-500">
                {email || "Не указан"}
              </span>
            ),
          },
          {
            accessor: "role",
            title: "Роль",
            sortable: true,
            render: ({ role }) => (
              <span
                className={`whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[11px] font-semibold ${
                  roleStyles[role] ?? "bg-slate-100 text-slate-600"
                }`}
              >
                {role}
              </span>
            ),
          },
          {
            accessor: "createdAt",
            title: "Дата создания",
            sortable: true,
            render: ({ createdAt }) => (
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <CalendarDays size={14} className="text-slate-400" />
                {formatDate(createdAt)}
              </div>
            ),
          },
          {
            accessor: "isBlocked",
            title: "Статус",
            sortable: true,
            render: ({ isBlocked }) => (
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-semibold ${
                  isBlocked
                    ? "bg-rose-50 text-rose-600"
                    : "bg-emerald-50 text-emerald-700"
                }`}
              >
                <span
                  className={`size-1.5 rounded-full ${
                    isBlocked ? "bg-rose-500" : "bg-emerald-500"
                  }`}
                />
                {isBlocked ? "Заблокирован" : "Активен"}
              </span>
            ),
          },
          {
            accessor: "actions",
            title: "Действия",
            textAlign: "right",
            width: 130,
            render: (user) => (
              <div className="flex items-center justify-end gap-1">
                <button
                  type="button"
                  title="Просмотреть"
                  aria-label={`Просмотреть ${user.fullName}`}
                  className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-blue-600"
                >
                  <Eye size={17} />
                </button>

                <button
                  type="button"
                  title="Редактировать"
                  aria-label={`Редактировать ${user.fullName}`}
                  className="rounded-lg p-2 text-slate-400 transition hover:bg-amber-50 hover:text-amber-600"
                >
                  <Pencil size={17} />
                </button>

                <button
                  type="button"
                  title="Заблокировать"
                  aria-label={`Заблокировать ${user.fullName}`}
                  className="rounded-lg p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                >
                  <Ban size={17} />
                </button>
              </div>
            ),
          },
        ]}
      />
    </div>
  );
}

function UserAvatar({ user }: { user: User }) {
  const [imageError, setImageError] = useState(false);

  const avatarUrl = getAvatarUrl(user.photoUrl);

  return (
    <Avatar className="size-10.5 shrink-0">
      {!imageError && avatarUrl && (
        <AvatarImage
          src={avatarUrl}
          alt={user.fullName || "Пользователь"}
          className="object-cover"
          onError={() => setImageError(true)}
        />
      )}

      <AvatarFallback className="bg-[#102a43]/10 text-xs font-bold text-[#102a43]">
        {getInitials(user)}
      </AvatarFallback>
    </Avatar>
  );
}
