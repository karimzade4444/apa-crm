"use client";

import { CalendarDays, Sun } from "lucide-react";

export default function WelcomeHeader() {
const date = new Intl.DateTimeFormat("ru-RU", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
}).format(new Date());

  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <div className="mb-2 flex items-center gap-2 text-sm font-medium text-[#b18a43]">
          <Sun size={17} />
          Панель администратора
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-[#102a43] sm:text-3xl">
          Добро пожаловать, Администратор!
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Панель управления сайтом Академии
        </p>
      </div>

      <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
        <div className="flex size-10 items-center justify-center rounded-xl bg-[#102a43]/5 text-[#b18a43]">
          <CalendarDays size={20} />
        </div>

        <div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
            Сегодня
          </p>
          <p className="mt-0.5 text-sm font-semibold capitalize text-[#102a43]">
            {date || "Загрузка даты..."}
          </p>
        </div>
      </div>
    </div>
  );
}
