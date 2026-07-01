import React from "react";

interface typeButtonAuthProps {
  name: string;
  customClass?: string;
  type: "submit" | "reset" | "button";
}

export default function ButtonAuthComponent({
  name,
  customClass,
  type,
}: typeButtonAuthProps) {
  return (
    <div className="mb-4">
      <button
        type={type}
        className={`${customClass} bg-blue-800 hover:bg-blue-900 font-semibold text-white py-2 px-4 rounded-md w-full hover:cursor-pointer`}
      >
        {name}
      </button>
    </div>
  );
}
