"use client";

import { Search, X } from "lucide-react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";

interface UsersFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  role: string;
  onRoleChange: (value: string) => void;
  status: string;
  onStatusChange: (value: string) => void;
  roles: string[];
}

const DEFAULT_ROLES = ["SuperAdmin", "Admin", "Editor"];

export default function UsersFilters({
  search,
  onSearchChange,
  role,
  onRoleChange,
  status,
  onStatusChange,
  roles,
}: UsersFiltersProps) {
  const availableRoles = roles.length > 0 ? roles : DEFAULT_ROLES;

  return (
    <div className="relative z-20 flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm lg:flex-row">
      {/* Search */}

      <div className="min-w-0 flex-1">
        <InputGroup className="h-11 rounded-xl border border-slate-200 bg-slate-50 shadow-none transition focus-within:border-[#c9a45c] focus-within:ring-2 focus-within:ring-[#c9a45c]/10">
          <InputGroupAddon align="inline-start">
            <Search className="size-4.5 text-slate-400" />
          </InputGroupAddon>

          <InputGroupInput
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Поиск по имени, логину или email..."
            className="text-sm placeholder:text-slate-400"
          />

          {search && (
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                type="button"
                size="icon-xs"
                variant="ghost"
                onClick={() => onSearchChange("")}
                aria-label="Очистить поиск"
              >
                <X className="size-4 text-slate-400 hover:text-slate-700" />
              </InputGroupButton>
            </InputGroupAddon>
          )}
        </InputGroup>
      </div>

      {/* Role */}
      <div className="relative z-20 w-full lg:w-45">
        <Select
          value={role || "Все роли"}
          onValueChange={(value) =>
            onRoleChange(value === "all" ? "" : (value ?? ""))
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Все роли" />
          </SelectTrigger>

          <SelectContent side="bottom" align="start">
            <SelectItem value="all">Все роли</SelectItem>

            {availableRoles.map((item) => (
              <SelectItem key={item} value={item}>
                {item}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Status */}
      <div className="relative z-20 w-full lg:w-47.5">
        <div className="relative z-20 w-full lg:w-47.5">
          <Select
            value={status || "all"}
            onValueChange={(value) =>
              onStatusChange(value === "all" ? "" : (value ?? ""))
            }
          >
            <SelectTrigger>
              <SelectValue>
                {status === "true"
                  ? "Заблокированные"
                  : status === "false"
                    ? "Активные"
                    : "Все статусы"}
              </SelectValue>
            </SelectTrigger>

            <SelectContent side="bottom" align="start">
              <SelectItem value="all">Все статусы</SelectItem>
              <SelectItem value="false">Активные</SelectItem>
              <SelectItem value="true">Заблокированные</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
