import React, { useState } from "react";
import { Control, Controller, FieldValues, Path } from "react-hook-form";
import { Eye, EyeOff } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "../ui/input-group";

interface FormInputProps<T extends FieldValues> {
  label?: string;
  name: Path<T>;
  control: Control<T>;
  required?: boolean;
  type?: React.HTMLInputTypeAttribute;
  placeholder?: string;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
}

const FormInput = <T extends FieldValues>({
  control,
  label,
  name,
  required,
  type = "text",
  placeholder,
  startIcon,
  endIcon,
}: FormInputProps<T>) => {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";
  const resolvedType = isPassword ? (showPassword ? "text" : "password") : type;

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={name}
          className="flex items-center gap-1 text-sm font-medium text-white"
        >
          <span>{label}</span>
          {required && <span className="text-red-500">*</span>}
        </label>
      )}

      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <InputGroup className="border-white/20 bg-white/5 text-white focus-within:border-[#c9a45c] focus-within:ring-1 focus-within:ring-[#c9a45c]/30">
            <InputGroupInput
              {...field}
              id={name}
              type={resolvedType}
              placeholder={placeholder}
              value={field.value ?? ""}
            />

            {startIcon && (
              <InputGroupAddon align="inline-start">
                {startIcon}
              </InputGroupAddon>
            )}

            {isPassword ? (
              <InputGroupAddon align="inline-end">
                <InputGroupButton
                  type="button"
                  size="icon-xs"
                  variant="ghost"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={
                    showPassword ? "Скрыть пароль" : "Показать пароль"
                  }
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 text-white" />
                  ) : (
                    <Eye className="h-4 w-4 text-white" />
                  )}
                </InputGroupButton>
              </InputGroupAddon>
            ) : (
              endIcon && (
                <InputGroupAddon align="inline-end">{endIcon}</InputGroupAddon>
              )
            )}
          </InputGroup>
        )}
      />
    </div>
  );
};

export default FormInput;
