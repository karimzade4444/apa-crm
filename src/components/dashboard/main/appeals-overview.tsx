"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

import { MessageSquare, Clock3, CheckCircle2, CircleDot } from "lucide-react";

const appeals = [
  { name: "Новые", value: 24, color: "#d4af62" },
  { name: "В работе", value: 38, color: "#3b82f6" },
  { name: "Закрытые", value: 72, color: "#10b981" },
];

const total = appeals.reduce((sum, item) => sum + item.value, 0);

const icons = [CircleDot, Clock3, CheckCircle2];

export default function AppealsOverview() {
  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-xl bg-[#102a43]/5 text-[#b18a43]">
          <MessageSquare size={19} />
        </div>

        <div>
          <h2 className="font-semibold text-[#102a43]">Обращения граждан</h2>
          <p className="mt-0.5 text-xs text-slate-400">
            Статистика обработки обращений
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-col items-center gap-5 sm:flex-row">
        <div className="relative h-55 w-full sm:w-1/2">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={appeals}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={66}
                outerRadius={91}
                paddingAngle={4}
                stroke="none"
              >
                {appeals.map((item) => (
                  <Cell key={item.name} fill={item.color} />
                ))}
              </Pie>

              <Tooltip formatter={(value, name) => [value, name]} />
            </PieChart>
          </ResponsiveContainer>

          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xs text-slate-400">Всего</span>
            <span className="mt-1 text-3xl font-bold text-[#102a43]">
              {total}
            </span>
            <span className="text-[11px] text-slate-400">обращений</span>
          </div>
        </div>

        <div className="w-full space-y-4 sm:flex-1">
          {appeals.map((item, index) => {
            const Icon = icons[index];

            return (
              <div key={item.name}>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="flex size-8 items-center justify-center rounded-lg"
                      style={{
                        backgroundColor: `${item.color}15`,
                        color: item.color,
                      }}
                    >
                      <Icon size={16} />
                    </span>

                    <span className="text-sm text-slate-600">{item.name}</span>
                  </div>

                  <span className="text-sm font-bold text-[#102a43]">
                    {item.value}
                  </span>
                </div>

                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${(item.value / total) * 100}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
