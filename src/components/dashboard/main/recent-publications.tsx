import Link from "next/link";
import { ArrowRight, Newspaper } from "lucide-react";

const publications = [
  {
    id: 1,
    title: "Итоги заседания Учёного совета Академии",
    type: "Новость",
    date: "28 ноября 2026",
    color: "bg-blue-50 text-blue-700",
  },
  {
    id: 2,
    title: "Современные подходы к государственному управлению",
    type: "Статья",
    date: "27 ноября 2026",
    color: "bg-violet-50 text-violet-700",
  },
  {
    id: 3,
    title: "Объявление о проведении научной конференции",
    type: "Объявление",
    date: "26 ноября 2026",
    color: "bg-amber-50 text-amber-700",
  },
];

export default function RecentPublications() {
  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-[#102a43]/5 text-[#b18a43]">
            <Newspaper size={19} />
          </div>

          <div>
            <h2 className="font-semibold text-[#102a43]">
              Последние публикации
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              Недавно добавленные материалы
            </p>
          </div>
        </div>

        <Link
          href="/publications"
          className="hidden items-center gap-1 text-xs font-semibold text-[#b18a43] transition hover:text-[#102a43] sm:flex"
        >
          Все публикации
          <ArrowRight size={14} />
        </Link>
      </div>

      <div className="mt-5 divide-y divide-slate-100">
        {publications.map((item) => (
          <div key={item.id} className="py-4 first:pt-0 last:pb-0">
            <div className="flex items-center justify-between gap-3">
              <span
                className={`rounded-md px-2 py-1 text-[10px] font-semibold ${item.color}`}
              >
                {item.type}
              </span>

              <span className="text-[11px] text-slate-400">{item.date}</span>
            </div>

            <p className="mt-2 text-sm font-medium leading-5 text-slate-700 transition hover:text-[#b18a43]">
              {item.title}
            </p>
          </div>
        ))}
      </div>

      <Link
        href="/publications"
        className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-2.5 text-xs font-semibold text-slate-600 transition hover:border-[#c9a45c] hover:text-[#102a43] sm:hidden"
      >
        Все публикации
        <ArrowRight size={14} />
      </Link>
    </section>
  );
}
