import React from "react";
import { FcGoogle } from "react-icons/fc";

interface typeButtonGoogleAuthProps {
  type: "submit" | "reset" | "button";
  customClass?: string;
}

export default function ButtonGoolgeAuthComponent({
  type,
  customClass = "",
}: typeButtonGoogleAuthProps) {
  return (
    <div>
      <button
        type={type}
        className={`${customClass} flex items-center justify-center gap-2 text-center rounded-md font-medium hover:bg-gray-50 transition w-full py-2 px-4 shadow-md border border-gray-100 hover:cursor-pointer`}
      >
        <FcGoogle /> Login with Google
      </button>
    </div>
  );
}
