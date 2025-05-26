"use client"
import type React from "react";

interface CheckboxProps {
  label?: string;
  name: string;
  className?: string;
  id?: string;
  disabled?: boolean;
  value: boolean;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  error?: string | false;
}

const Checkbox: React.FC<CheckboxProps> = ({
  label,
  name,
  id,
  className = "",
  disabled = false,
  value,
  onChange,
  onBlur,
  error,
}) => {
  return (
    <label
      className={`flex items-center space-x-3 group cursor-pointer ${
        disabled ? "cursor-not-allowed opacity-60" : ""
      }`}
    >
      <div className="relative w-5 h-5">
        <input
           id={id}
           name={name}
           type="checkbox"
           className={`w-5 h-5 appearance-none cursor-pointer dark:border-gray-700 border border-gray-300 checked:border-transparent rounded-md checked:bg-brand-500 disabled:opacity-60 ${className}`}
           checked={value}
           onChange={onChange}
           onBlur={onBlur}
           disabled={disabled}
        />
         {error && (
        <p className="text-xs text-error-500 w-[500px] mt-1.5">{error}</p>
      )}
      </div>
      {label && (
        <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
          {label}
        </span>
      )}
    </label>
  );
};

export default Checkbox;
