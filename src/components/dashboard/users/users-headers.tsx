import { Plus, Users } from "lucide-react";

export default function UsersHeader() {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <div className="mb-2 flex items-center gap-2 text-sm text-slate-400">
          <Users size={16} />
          <span>Управление системой</span>
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-[#102a43]">
          Пользователи
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Управление учетными записями и правами доступа
        </p>
      </div>

      <button
        type="button"
        className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#102a43] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#183b5c]"
      >
        <Plus size={18} />
        Добавить пользователя
      </button>
    </div>
  );
}
