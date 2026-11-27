"use client";

import { usersService } from "@/api/users/users.service";
import { useQuery } from "@tanstack/react-query";
import { Users, ShieldCheck, UserCheck, UserX } from "lucide-react";

const getCount = async (
  params: Parameters<typeof usersService.getUsers>[0],
) => {
  const response = await usersService.getUsers({
    ...params,
    page: 1,
    pageSize: 1,
  });

  return response.total;
};

export default function UsersStats() {
  const { data: total } = useQuery({
    queryKey: ["users-count", "all"],
    queryFn: () => getCount({}),
  });

  const { data: admins } = useQuery({
    queryKey: ["users-count", "admins"],
    queryFn: () => getCount({ role: "Admin" }),
  });

  const { data: active } = useQuery({
    queryKey: ["users-count", "active"],
    queryFn: () => getCount({ isBlocked: false }),
  });

  const { data: blocked } = useQuery({
    queryKey: ["users-count", "blocked"],
    queryFn: () => getCount({ isBlocked: true }),
  });

  const stats = [
    {
      title: "Всего пользователей",
      value: total,
      icon: Users,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Администраторы",
      value: admins,
      icon: ShieldCheck,
      color: "bg-violet-50 text-violet-600",
    },
    {
      title: "Активные",
      value: active,
      icon: UserCheck,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Заблокированные",
      value: blocked,
      icon: UserX,
      color: "bg-rose-50 text-rose-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">{stat.title}</p>

              <div
                className={`flex size-10 items-center justify-center rounded-xl ${stat.color}`}
              >
                <Icon size={20} />
              </div>
            </div>

            <p className="mt-4 text-3xl font-bold tracking-tight text-[#102a43]">
              {stat.value ?? "—"}
            </p>
          </div>
        );
      })}
    </div>
  );
}
