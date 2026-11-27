"use client";

import Image from "next/image";
import {
  ArrowUpDown,
  MoreHorizontal,
  ShieldCheck,
  CalendarDays,
} from "lucide-react";

import { User, UserSortBy } from "@/types/users.types";

interface UsersTableProps {
  users: User[];
  sortBy: UserSortBy;
  sortDesc: boolean;
  onSort: (field: UserSortBy) => void;
  isLoading: boolean;
}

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

function formatDate(date: string) {
  return new Intl.DateTimeFormat("ru-RU", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

export default function UsersTable({
  users,
  sortBy,
  sortDesc,
  onSort,
  isLoading,
}: UsersTableProps) {
  const columns: { label: string; field: UserSortBy }[] = [
    { label: "Пользователь", field: "firstName" },
    { label: "Логин", field: "userName" },
    { label: "Email", field: "email" },
    { label: "Роль", field: "role" },
    { label: "Дата создания", field: "createdAt" },
    { label: "Статус", field: "isBlocked" },
  ];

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

      <div className="overflow-x-auto">
        <table className="w-full min-w-[1050px] border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/80">
              {columns.map((column) => (
                <th
                  key={column.field}
                  className="px-5 py-4 text-[11px] font-semibold uppercase tracking-wider text-slate-400"
                >
                  <button
                    type="button"
                    onClick={() => onSort(column.field)}
                    className="inline-flex items-center gap-1.5 transition hover:text-[#102a43]"
                  >
                    {column.label}
                    <ArrowUpDown size={13} />
                    {sortBy === column.field && (
                      <span className="text-[#c9a45c]">
                        {sortDesc ? "↓" : "↑"}
                      </span>
                    )}
                  </button>
                </th>
              ))}

              <th className="px-5 py-4 text-right text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Действия
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {isLoading ? (
              Array.from({ length: 5 }).map((_, index) => (
                <tr key={index}>
                  {Array.from({ length: 7 }).map((_, cell) => (
                    <td key={cell} className="px-5 py-5">
                      <div className="h-4 animate-pulse rounded-md bg-slate-100" />
                    </td>
                  ))}
                </tr>
              ))
            ) : users.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-5 py-16 text-center">
                  <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                    <ShieldCheck size={23} />
                  </div>
                  <p className="font-semibold text-slate-700">
                    Пользователи не найдены
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Попробуйте изменить параметры поиска
                  </p>
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr
                  key={user.id}
                  className="transition-colors hover:bg-slate-50/80"
                >
                  {/* Full name and avatar */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      {user.photoUrl ? (
                        <Image
                          src={user.photoUrl}
                          alt={user.fullName}
                          width={42}
                          height={42}
                          unoptimized
                          className="size-[42px] rounded-full object-cover"
                        />
                      ) : (
                        <div className="flex size-[42px] shrink-0 items-center justify-center rounded-full bg-[#102a43]/10 text-xs font-bold text-[#102a43]">
                          {getInitials(user)}
                        </div>
                      )}

                      <div className="min-w-0">
                        <p className="whitespace-nowrap text-sm font-semibold text-slate-800">
                          {user.fullName}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-400">
                          ID: {user.id.slice(0, 8)}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Username */}
                  <td className="px-5 py-4 text-sm text-slate-600">
                    @{user.userName}
                  </td>

                  {/* Email */}
                  <td className="px-5 py-4 text-sm text-slate-500">
                    {user.email ?? "Не указан"}
                  </td>

                  {/* Role */}
                  <td className="px-5 py-4">
                    <span
                      className={`whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[11px] font-semibold ${
                        roleStyles[user.role] ?? "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>

                  {/* Created */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <CalendarDays size={14} className="text-slate-400" />
                      {formatDate(user.createdAt)}
                    </div>
                  </td>

                  {/* Status */}
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-semibold ${
                        user.isBlocked
                          ? "bg-rose-50 text-rose-600"
                          : "bg-emerald-50 text-emerald-700"
                      }`}
                    >
                      <span
                        className={`size-1.5 rounded-full ${
                          user.isBlocked ? "bg-rose-500" : "bg-emerald-500"
                        }`}
                      />
                      {user.isBlocked ? "Заблокирован" : "Активен"}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="px-5 py-4 text-right">
                    <button
                      type="button"
                      aria-label={`Действия для ${user.fullName}`}
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                    >
                      <MoreHorizontal size={19} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
