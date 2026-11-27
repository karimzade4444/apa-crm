"use client";

import { usePathname } from "next/navigation";
import { Menu, Search, Bell, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TopbarProps {
  onMenuClick: () => void;
}

const pageTitles: Record<string, string> = {
  "/": "Обзор",
  "/users": "Пользователи",
  "/publications": "Публикации",
  "/structure": "Структура сайта",
  "/appeals": "Обращения",
  "/settings": "Настройки",
};

export default function Topbar({ onMenuClick }: TopbarProps) {
  const pathname = usePathname();

  const title =
    pageTitles[pathname] ??
    Object.entries(pageTitles).find(
      ([path]) => path !== "/" && pathname.startsWith(path),
    )?.[1] ??
    "Панель управления";

  return (
    <header className="sticky top-0 z-30 flex h-19 items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          onClick={onMenuClick}
          aria-label="Открыть меню"
          className="rounded-xl border border-slate-200 p-2 text-slate-600 transition-colors hover:bg-slate-100 lg:hidden"
        >
          <Menu size={20} />
        </button>

        <div className="min-w-0">
          <div className="mb-1 hidden items-center gap-2 text-[10px] font-medium uppercase tracking-wider text-slate-400 sm:flex">
            <span>APA</span>
            <ChevronRight size={12} />
            <span>Администрирование</span>
          </div>

          <h1 className="truncate text-lg font-bold text-[#102a43]">{title}</h1>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        {/* Search */}
        <div className="hidden h-10 w-60 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 transition-all focus-within:border-[#c9a45c] focus-within:bg-white md:flex">
          <Search size={17} className="shrink-0 text-slate-400" />
          <input
            type="text"
            placeholder="Поиск..."
            className="w-full bg-transparent text-xs text-slate-700 outline-none placeholder:text-slate-400"
          />
          <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[9px] text-slate-400">
            /
          </kbd>
        </div>

        {/* Notifications */}
        <Button
          aria-label="Уведомления"
          className="relative flex size-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition-colors hover:border-[#c9a45c]/40 hover:bg-[#c9a45c]/5 hover:text-[#a98542]"
        >
          <Bell size={18} />
          <span className="absolute right-2 top-2 size-2 rounded-full border-2 border-white bg-[#c9a45c]" />
        </Button>

        <div className="hidden h-9 w-px bg-slate-200 sm:block" />

        {/* Profile */}
        <button className="flex items-center gap-2.5 rounded-xl p-1.5 transition-colors hover:bg-slate-100">
          <div className="flex size-9 items-center justify-center rounded-full bg-[#102a43] text-xs font-bold text-[#d4af62]">
            A
          </div>

          <div className="hidden text-left sm:block">
            <p className="text-xs font-semibold text-slate-800">
              Администратор
            </p>
            <p className="mt-0.5 text-[10px] text-slate-400">Super Admin</p>
          </div>
        </button>
      </div>
    </header>
  );
}
