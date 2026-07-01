import React from "react";

interface typeInputProps {
  label: string;
  type: string;
  name: string;
  placeholder?: string;
  customClass?: string;
}

export default function InputComponent({
  label,
  type,
  name,
  placeholder,
  customClass,
}: typeInputProps) {
  return (
    <div className="mb-4">
      <label htmlFor={name} className="text-sm font-semibold mb-2 block">
        {label}
      </label>
      <input
        type={type}
        name={name}
        id={name}
        className={`${customClass} w-full py-2 px-3 rounded-md bg-white border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-600 placeholder:font-light`}
        placeholder={placeholder}
      />
    </div>
  );
}
