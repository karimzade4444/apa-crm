"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

import { useMutation } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { motion } from "framer-motion";
import { ArrowRight, LockKeyhole, UserRound, LoaderCircle } from "lucide-react";

import { login } from "@/api/auth/login";
import { loginSchema, type LoginSchema } from "@/schemas/auth.schema";
import FormInput from "../form/fromInput";
import { saveToken } from "@/helpers/cookies";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

export default function LoginForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState("");

  const form = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      login: "",
      password: "",
    },
  });

  const { mutate, isPending } = useMutation({
    mutationFn: login,

    onSuccess: (res) => {
      saveToken(res.data.accessToken);
      toast.success("Вход выполнен успешно!", {
        description: "Добро пожаловать в систему Академии.",
      });
      router.push("/");
      router.refresh();
    },

    onError: (error) => {
      if (isAxiosError(error)) {
        toast.error("Ошибка авторизации", {
          description: "Неверный логин или пароль.",
        });
      } else {
        toast.error("Произошла ошибка", {
          description: "Попробуйте ещё раз.",
        });
      }
    },
  });

  const onSubmit = (data: LoginSchema) => {
    setServerError("");
    mutate(data);
  };

  return (
    <div>
      <div className="mb-9">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#c9a45c]">
          Административная система
        </p>

        <h2 className="font-serif text-3xl font-bold text-white">
          Авторизация
        </h2>

        <p className="mt-3 text-sm leading-6 text-white/50">
          Войдите в систему, используя свои учётные данные.
        </p>
      </div>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormInput<LoginSchema>
          name="login"
          control={form.control}
          label="Логин"
          placeholder="Введите ваш логин"
          type="text"
          startIcon={
            <UserRound
              size={18}
              className="text-white border-white placeholder:text-white"
            />
          }
        />

        <FormInput<LoginSchema>
          name="password"
          control={form.control}
          label="Пароль"
          placeholder="Введите пароль"
          type="password"
          startIcon={
            <LockKeyhole
              size={18}
              className="text-white placeholder:text-white"
            />
          }
        />

        {/* Server error */}
        {serverError && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-lg border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-300"
          >
            {serverError}
          </motion.div>
        )}

        {/* Submit button */}
        <motion.button
          whileHover={{ scale: isPending ? 1 : 1.015 }}
          whileTap={{ scale: isPending ? 1 : 0.98 }}
          disabled={isPending}
          type="submit"
          className="group flex w-full items-center justify-center gap-3 rounded-lg bg-linear-to-r from-[#c9a45c] to-[#e0bd76] px-5 py-4 font-semibold text-[#061d35] shadow-[0_5px_25px_rgba(201,164,92,0.15)] transition-all hover:shadow-[0_5px_30px_rgba(201,164,92,0.3)] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? (
            <>
              <LoaderCircle size={19} className="animate-spin" />
              <span>Выполняется вход...</span>
            </>
          ) : (
            <>
              <span>Войти в систему</span>
              <ArrowRight
                size={19}
                className="transition-transform group-hover:translate-x-1"
              />
            </>
          )}
        </motion.button>
      </form>

      {/* Footer */}
      <div className="mt-9 border-t border-white/10 pt-6 text-center">
        <p className="text-xs leading-5 text-white/35">
          Доступ разрешён только авторизованным сотрудникам Академии.
        </p>
      </div>
    </div>
  );
}
