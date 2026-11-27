"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Newspaper,
  Network,
  MessageSquareText,
  Settings,
  ShieldCheck,
  X,
  GraduationCap,
} from "lucide-react";

const navigation = [
  {
    title: "Главное",
    items: [{ name: "Обзор", href: "/", icon: LayoutDashboard }],
  },
  {
    title: "Управление",
    items: [
      { name: "Пользователи", href: "/users", icon: Users },
      { name: "Публикации", href: "/publications", icon: Newspaper },
      { name: "Структура сайта", href: "/structure", icon: Network },
      { name: "Обращения", href: "/appeals", icon: MessageSquareText },
    ],
  },
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {open && (
        <button
          aria-label="Закрыть меню"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-67.5 flex-col border-r border-white/10 bg-[#071a2d] text-white transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-20.5 items-center justify-between border-b border-white/10 px-6">
          <Link href="/" className="flex items-center gap-3" onClick={onClose}>
            <div className="flex size-11 items-center justify-center rounded-xl bg-[#c9a45c] text-[#071a2d]">
              <GraduationCap size={25} strokeWidth={2.2} />
            </div>

            <div>
              <p className="text-lg font-bold tracking-[0.15em]">APA</p>
              <p className="text-[10px] tracking-wide text-white/50">
                ADMINISTRATION
              </p>
            </div>
          </Link>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-white/60 hover:bg-white/10 lg:hidden"
            aria-label="Закрыть меню"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-8 overflow-y-auto px-4 py-7">
          {navigation.map((group) => (
            <div key={group.title}>
              <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/35">
                {group.title}
              </p>

              <div className="space-y-1">
                {group.items.map((item) => {
                  const active =
                    pathname === item.href ||
                    (item.href !== "/" && pathname.startsWith(item.href));

                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      className={`group relative flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-medium transition-all ${
                        active
                          ? "bg-[#c9a45c]/15 text-[#e2bd78]"
                          : "text-white/65 hover:bg-white/6 hover:text-white"
                      }`}
                    >
                      {active && (
                        <span className="absolute bottom-2 left-0 top-2 w-0.75 rounded-r-full bg-[#c9a45c]" />
                      )}

                      <Icon
                        size={19}
                        strokeWidth={1.8}
                        className={
                          active
                            ? "text-[#d4af62]"
                            : "text-white/45 transition-colors group-hover:text-white"
                        }
                      />

                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Bottom */}
        <div className="border-t border-white/10 p-4">
          <Link
            href="/settings"
            onClick={onClose}
            className={`flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-medium transition-colors ${
              pathname.startsWith("/settings")
                ? "bg-[#c9a45c]/15 text-[#e2bd78]"
                : "text-white/60 hover:bg-white/6 hover:text-white"
            }`}
          >
            <Settings size={19} />
            Настройки
          </Link>

          <div className="mt-4 flex items-center gap-3 rounded-xl border border-white/8 bg-white/4 p-3">
            <div className="flex size-9 items-center justify-center rounded-full bg-[#c9a45c] text-sm font-bold text-[#071a2d]">
              A
            </div>

            <div className="min-w-0">
              <p className="truncate text-xs font-semibold">Администратор</p>
              <p className="mt-1 text-[10px] text-white/40">
                Панель управления
              </p>
            </div>

            <ShieldCheck
              size={17}
              className="ml-auto shrink-0 text-[#c9a45c]"
            />
          </div>
        </div>
      </aside>
    </>
  );
}
