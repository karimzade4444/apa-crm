"use client";

import { useSyncExternalStore } from "react";
import { CalendarDays } from "lucide-react";

const subscribe = () => () => {};

const getDate = () =>
  new Intl.DateTimeFormat("ru-RU", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

const getServerDate = () => "";

export default function WelcomeHeader() {
  const date = useSyncExternalStore(subscribe, getDate, getServerDate);

  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <h1 className="text-2xl font-semibold text-[#071d33]">
          Добро пожаловать!
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Панель управления сайтом Академии
        </p>
      </div>

      <div className="flex items-center gap-3">
        <CalendarDays className="size-5 text-[#c9a45c]" />

        <div>
          <p className="text-xs text-slate-400">Сегодня</p>
          <p className="text-sm font-medium capitalize text-[#071d33]">
            {date || "Загрузка даты..."}
          </p>
        </div>
      </div>
    </div>
  );
}
