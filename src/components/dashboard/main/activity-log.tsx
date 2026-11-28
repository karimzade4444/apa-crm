import {
  Activity,
  UserPlus,
  FilePlus2,
  Pencil,
  ShieldCheck,
} from "lucide-react";

const activities = [
  {
    id: 1,
    name: "Администратор",
    action: "добавил нового пользователя",
    target: "Фаридун Саидов",
    time: "10:42",
    icon: UserPlus,
    color: "bg-blue-50 text-blue-600",
  },
  {
    id: 2,
    name: "Редактор",
    action: "опубликовал новость",
    target: "Итоги заседания Учёного совета",
    time: "09:35",
    icon: FilePlus2,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    id: 3,
    name: "Администратор",
    action: "изменил данные пользователя",
    target: "Мадина Раҳимова",
    time: "Вчера",
    icon: Pencil,
    color: "bg-amber-50 text-amber-600",
  },
  {
    id: 4,
    name: "Суперадминистратор",
    action: "изменил настройки доступа",
    target: "Роли пользователей",
    time: "Вчера",
    icon: ShieldCheck,
    color: "bg-violet-50 text-violet-600",
  },
];

export default function ActivityLog() {
  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-xl bg-[#102a43]/5 text-[#b18a43]">
          <Activity size={19} />
        </div>

        <div>
          <h2 className="font-semibold text-[#102a43]">Журнал действий</h2>
          <p className="mt-0.5 text-xs text-slate-400">
            Последняя активность пользователей панели
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-5">
        {activities.map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.id} className="flex gap-3">
              <div
                className={`flex size-9 shrink-0 items-center justify-center rounded-xl ${item.color}`}
              >
                <Icon size={17} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm leading-5 text-slate-600">
                  <span className="font-semibold text-[#102a43]">
                    {item.name}
                  </span>{" "}
                  {item.action}
                </p>

                <p className="mt-1 truncate text-xs font-medium text-slate-500">
                  {item.target}
                </p>
              </div>

              <span className="shrink-0 text-[11px] text-slate-400">
                {item.time}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
