import React from "react";
import {
  FieldError,
  UseFormRegister,
  FieldValues,
  Path,
} from "react-hook-form";

interface InputFieldProps<T extends FieldValues> {
  label?: string;
  name: Path<T>;
  type?: string;
  register: UseFormRegister<T>;
  error?: FieldError;
  textarea?: boolean;
  placeholder?: string;
  min?: string;
  max?: string;
  step?: number;
  autoComplete?: string;
}

const InputField = <T extends FieldValues>({
  label,
  name,
  type = "text",
  register,
  error,
  textarea = false,
  placeholder,
  min,
  max,
  step,
  autoComplete = "off",
}: InputFieldProps<T>) => {
  return (
    <div className="flex flex-col gap-2">
      {label && (
        <label
          htmlFor={name}
          className="block text-sm text-[#f0d784] font-medium"
        >
          {label}{" "}
          <span className="text-lg" aria-hidden="true">
            *
          </span>
        </label>
      )}

      {textarea ? (
        <textarea
          id={name}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${name}-error` : undefined}
          aria-required="true"
          {...register(name)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          rows={5}
          className="
            w-full px-4 py-3
            bg-[#0d0d0d]
            border-2 border-[#333]
            rounded-xl
            text-white
            focus:border-[#f0d784]
            focus:outline-none
            resize-none
            transition-colors duration-300
          "
        />
      ) : (
        <input
          id={name}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${name}-error` : undefined}
          aria-required="true"
          type={type}
          {...register(name)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          disabled={type === "time" && (!min || !max)}
          min={min}
          max={max}
          step={step}
          className="
            w-full px-4 py-3
            bg-[#0d0d0d]
            border-2 border-[#333]
            rounded-xl
            text-white
            focus:border-[#f0d784]
            focus:outline-none
            transition-colors duration-300
          "
        />
      )}

      {error && (
        <p
          id={`${name}-error`}
          role="alert"
          className="text-red-500 text-sm mt-1"
        >
          {error.message}
        </p>
      )}
    </div>
  );
};

export default InputField;
