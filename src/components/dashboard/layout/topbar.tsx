"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import {
  Menu,
  Bell,
  ChevronRight,
  Mail,
  UserRound,
  ShieldCheck,
  AtSign,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";

import { useCurrentUser } from "@/hooks/auth/useCurrentUser";
import LogoutButton from "./logout-Button";
import Image from "next/image";

const pageTitles: Record<string, string> = {
  "/": "Обзор",
  "/users": "Пользователи",
  "/publications": "Публикации",
  "/structure": "Структура сайта",
  "/appeals": "Обращения",
  "/settings": "Настройки",
};

export default function Topbar() {
  const pathname = usePathname();

  const { data: user, isLoading, isError } = useCurrentUser();

  const [imageError, setImageError] = useState(false);

  const pageTitle = pageTitles[pathname] || "Панель управления";

  const fullName = user?.fullName || "Пользователь";
  const userName = user?.userName || "Не указан";
  const email = user?.email || "Email не указан";
  const role = user?.role || "Не указана";
  const photo = user?.photoUrl;

  // Убираем /api из адреса, если он присутствует в переменной окружения.
  const backendOrigin = process.env.NEXT_PUBLIC_BACKEND_API?.replace(
    /\/api\/?$/,
    "",
  ).replace(/\/$/, "");

  // Поддерживаем как относительный путь, так и полный URL.
  const photoSrc = photo
    ? photo.startsWith("http")
      ? photo
      : `${backendOrigin}${photo.startsWith("/") ? "" : "/"}${photo}`
    : undefined;

  const initials = fullName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  const renderAvatar = (size: "small" | "large" = "small") => {
    const sizeClass = size === "large" ? "size-10 text-sm" : "size-9 text-xs";

    if (photoSrc && !imageError) {
      return (
        <Image
          key={photoSrc}
          src={photoSrc}
          alt={fullName}
          onError={() => setImageError(true)}
          className={`${sizeClass} shrink-0 rounded-full object-cover`}
        />
      );
    }

    return (
      <div
        className={`flex ${sizeClass} shrink-0 items-center justify-center rounded-full bg-[#102a43] font-bold text-[#d4af62]`}
      >
        {initials || "U"}
      </div>
    );
  };

  return (
    <header className="sticky top-0 z-30 flex h-19 items-center justify-between border-b border-slate-200/80 bg-white/90 px-5 backdrop-blur-xl md:px-8">
      {/* Left side */}
      <div className="flex min-w-0 items-center gap-3">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Открыть меню"
          className="size-9 shrink-0 rounded-xl text-slate-500 hover:bg-slate-100 lg:hidden"
        >
          <Menu size={20} />
        </Button>

        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span>Панель управления</span>
            <ChevronRight size={13} />
            <span className="truncate text-slate-500">{pageTitle}</span>
          </div>

          <h1 className="mt-1 truncate text-lg font-semibold tracking-tight text-[#102a43]">
            {pageTitle}
          </h1>
        </div>
      </div>

      {/* Right side */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Уведомления"
          className="relative size-9 rounded-xl text-slate-500 hover:bg-slate-100"
        >
          <Bell size={19} />
          <span className="absolute right-2 top-2 size-2 rounded-full bg-[#c9a45c] ring-2 ring-white" />
        </Button>

        <div className="mx-1 h-8 w-px bg-slate-200" />

        {/* User profile */}
        <HoverCard>
          <HoverCardTrigger>
            <button
              type="button"
              aria-label="Профиль пользователя"
              className="flex items-center gap-2 rounded-xl p-1.5 text-left transition-colors hover:bg-slate-100"
            >
              {renderAvatar()}

              <div className="hidden max-w-35 sm:block">
                <p className="truncate text-sm font-semibold text-[#102a43]">
                  {fullName}
                </p>
                <p className="truncate text-xs text-slate-400">{role}</p>
              </div>
            </button>
          </HoverCardTrigger>

          <HoverCardContent
            align="end"
            side="bottom"
            sideOffset={10}
            className="w-72 overflow-hidden rounded-xl border border-slate-200 bg-white p-0 shadow-xl"
          >
            {/* Header */}
            <div className="flex items-center gap-3 bg-[#102a43] p-4">
              {renderAvatar("large")}

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-white">
                  {isLoading ? "Загрузка..." : fullName}
                </p>

                <p className="mt-0.5 truncate text-xs text-slate-300">{role}</p>
              </div>

              <ShieldCheck size={17} className="shrink-0 text-[#d4af62]" />
            </div>

            {/* User information */}
            <div className="space-y-3 p-4">
              {isLoading ? (
                <div className="flex items-center justify-center gap-2 py-4 text-sm text-slate-400">
                  <LoaderCircle size={16} className="animate-spin" />
                  Загрузка профиля...
                </div>
              ) : isError ? (
                <div className="flex items-center gap-2 rounded-lg bg-red-50 p-3 text-xs text-red-600">
                  <AlertCircle size={16} className="shrink-0" />
                  Не удалось загрузить профиль
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
                      <UserRound size={15} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] text-slate-400">Полное имя</p>
                      <p className="truncate text-xs font-medium text-slate-700">
                        {fullName}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
                      <AtSign size={15} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] text-slate-400">Логин</p>
                      <p className="truncate text-xs font-medium text-slate-700">
                        {userName}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
                      <Mail size={15} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] text-slate-400">
                        Электронная почта
                      </p>
                      <p className="truncate text-xs font-medium text-slate-700">
                        {email}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
                      <ShieldCheck size={15} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] text-slate-400">Роль</p>
                      <p className="truncate text-xs font-medium text-slate-700">
                        {role}
                      </p>
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="border-t border-slate-100 px-4 py-2.5">
              <span className="text-[11px] text-slate-400">
                Аккаунт Академии
              </span>
            </div>
          </HoverCardContent>
        </HoverCard>

        {/* Logout after user profile */}
        <LogoutButton />
      </div>
    </header>
  );
}
