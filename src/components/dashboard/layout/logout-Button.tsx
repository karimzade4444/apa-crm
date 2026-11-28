"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { LogOut } from "lucide-react";



import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { deleteToken } from "@/helpers/cookies";

export default function LogoutButton() {
  const [open, setOpen] = useState(false);

  const router = useRouter();
  const queryClient = useQueryClient();

  const handleLogout = () => {
    deleteToken();
    queryClient.clear();
    setOpen(false);
    router.replace("/login");
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <Button
        type="button"
        variant="outline"
        size="icon"
        aria-label="Выйти из аккаунта"
        onClick={() => setOpen(true)}
        className="size-10 rounded-xl border-slate-200 text-slate-500 transition-all hover:border-red-200 hover:bg-red-50 hover:text-red-600"
      >
        <LogOut size={18} />
      </Button>

      <AlertDialogContent className="rounded-2xl border-slate-200 bg-black text-white">
        <AlertDialogHeader>
          <AlertDialogTitle>
            Выйти из аккаунта?
          </AlertDialogTitle>

          <AlertDialogDescription>
            Вы действительно хотите завершить текущий сеанс? Для повторного
            входа потребуется авторизация.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => setOpen(false)}
            className="rounded-xl"
          >
            Отмена
          </Button>

          <Button
            type="button"
            onClick={handleLogout}
            className="rounded-xl bg-red-600 text-white hover:bg-red-700"
          >
            <LogOut size={16} />
            Выйти
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
