import Link from "next/link";
import { ArrowUpRight, Globe2, Landmark } from "lucide-react";

const SITE_URL = "https://apa-beige.vercel.app/";

export default function VisitSite() {
  return (
    <section className="relative flex min-h-62.5 flex-col justify-between overflow-hidden rounded-2xl bg-[#071d33] p-6 text-white shadow-sm">
      <div className="pointer-events-none absolute -right-12 -top-16 size-56 rounded-full border border-[#c9a45c]/20" />
      <div className="pointer-events-none absolute -right-5 -top-8 size-40 rounded-full border border-[#c9a45c]/20" />

      <div className="relative z-10">
        <div className="flex size-11 items-center justify-center rounded-xl border border-[#c9a45c]/30 bg-[#c9a45c]/10 text-[#d4af62]">
          <Landmark size={22} />
        </div>

        <h2 className="mt-5 text-xl font-semibold">Сайт Академии</h2>

        <p className="mt-2 max-w-sm text-sm leading-6 text-slate-300">
          Перейдите на официальный сайт Академии государственного управления при
          Президенте Республики Таджикистан.
        </p>
      </div>

      <div className="relative z-10 mt-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Globe2 size={15} />
          <span>Публичная версия сайта</span>
        </div>

        <Link
          href={SITE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-xl bg-[#c9a45c] px-4 py-3 text-xs font-bold text-[#071d33] transition hover:bg-[#dfbd79]"
        >
          Перейти на сайт
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  );
}
