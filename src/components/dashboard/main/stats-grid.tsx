import {
  Users,
  Newspaper,
  MessageSquare,
  GraduationCap,
  Building2,
  ArrowUpRight,
} from "lucide-react";

const stats = [
  {
    title: "Всего пользователей",
    value: "1 248",
    description: "Учетные записи системы",
    icon: Users,
    color: "blue",
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    title: "Всего публикаций",
    value: "86",
    description: "Новости, статьи и объявления",
    icon: Newspaper,
    color: "amber",
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
  },
  {
    title: "Всего обращений",
    value: "134",
    description: "Все поступившие обращения",
    icon: MessageSquare,
    color: "violet",
    iconBg: "bg-violet-50",
    iconColor: "text-violet-600",
  },
  {
    title: "Факультеты",
    value: "5",
    description: "Структурные подразделения",
    icon: GraduationCap,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
  {
    title: "Кафедры",
    value: "12",
    description: "Действующие кафедры",
    icon: Building2,
    iconBg: "bg-orange-50",
    iconColor: "text-orange-600",
  },
];

export default function StatsGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
          >
            <div className="flex items-start justify-between">
              <div
                className={`flex size-11 items-center justify-center rounded-xl ${item.iconBg} ${item.iconColor}`}
              >
                <Icon size={21} />
              </div>

              <ArrowUpRight
                size={17}
                className="text-slate-300 transition group-hover:text-[#b18a43]"
              />
            </div>

            <p className="mt-5 text-sm font-medium text-slate-500">
              {item.title}
            </p>

            <p className="mt-1 text-3xl font-bold tracking-tight text-[#102a43]">
              {item.value}
            </p>

            <p className="mt-2 text-xs text-slate-400">{item.description}</p>
          </div>
        );
      })}
    </div>
  );
}
