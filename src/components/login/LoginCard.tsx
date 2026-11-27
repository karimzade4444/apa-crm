"use client";

import { motion } from "framer-motion";
import { Landmark, ShieldCheck, GraduationCap } from "lucide-react";
import LoginForm from "./LoginForm";
import Image from "next/image";

export default function LoginCard() {
  return (
    <div className="relative isolate grid w-full overflow-hidden rounded-3xl border border-white/15 bg-[#091f36]/95 shadow-[0_30px_100px_rgba(0,0,0,0.5)] backdrop-blur-2xl md:grid-cols-[1.05fr_0.95fr]">
      {/* Branding */}
      <motion.section
        initial={{ opacity: 0, x: -25 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
        className="relative flex min-h-145 flex-col justify-between overflow-hidden border-b border-white/10 bg-linear-to-br from-[#123653] via-[#0b2945] to-[#06182c] p-8 md:border-b-0 md:border-r md:p-12"
      >
        {/* Background decoration */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-[#d4af62]/10" />

        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-[#d4af62]/10" />

        <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-[#c9a45c]/5 blur-3xl" />

        <Landmark
          className="pointer-events-none absolute -bottom-10 -right-8 -rotate-12 text-white/[0.035]"
          size={310}
          strokeWidth={0.7}
        />

        {/* Branding content */}
        <div className="relative z-10">
          <div className="mb-12 flex items-center gap-4">
            <div className="flex h-25 w-25 items-center justify-center rounded-full border border-[#d4af62]/40 bg-[#d4af62]/10 shadow-[0_0_35px_rgba(201,164,92,0.12)]">
              <Image
                src="/login/logo.png"
                alt="Логотип Академии"
                width={100}
                height={100}
                className="h-23 w-23 rounded-full object-contain"
                priority
              />
            </div>

           
          </div>

          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-[#d4af62]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d4af62]">
              Государственное управление
            </span>
          </div>

          <h1 className="max-w-[15ch] text-3xl font-semibold leading-[1.3] tracking-tight text-white md:text-[2.65rem]">
            Академия государственного управления
          </h1>

          <p className="mt-5 max-w-sm text-sm leading-7 text-white/55">
            при Президенте Республики Таджикистан
          </p>

          <div className="my-9 h-px w-full max-w-55 bg-linear-to-r from-[#d4af62]/70 to-transparent" />

          <blockquote className="max-w-sm text-base font-medium leading-8 text-[#d4af62]/90">
            «Знание — основа развития сильного государства»
          </blockquote>
        </div>

        {/* Footer */}
        <div className="relative z-10 flex items-center justify-between gap-3 border-t border-white/10 pt-6">
          <div className="flex items-center gap-3">
            <ShieldCheck size={19} className="text-[#d4af62]" />
            <span className="text-xs text-white/50">
              Защищённая административная система
            </span>
          </div>

          <GraduationCap size={21} className="text-white/30" />
        </div>
      </motion.section>

      {/* Login */}
      <section className="relative flex items-center justify-center bg-[#0a2036]/80 p-8 md:p-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="w-full max-w-95"
        >
          <LoginForm />
        </motion.div>
      </section>
    </div>
  );
}
