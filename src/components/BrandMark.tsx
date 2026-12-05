import React from "react";

export function BrandLogo({
  dark = false,
  className = "",
}: {
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        width="38"
        height="38"
        viewBox="0 0 38 38"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="38"
          height="38"
          rx="11"
          fill={dark ? "#16263E" : "#0B192C"}
        />
        <path
          d="M10 19.2L19 11L28 19.2"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15.4 26.8C15.4 24.1 17.8 22 17.8 19.5C19.3 20.6 20.3 22.3 19.9 24.1C20.7 23.4 21.2 22.4 21.2 21.3C22.5 22.6 22.9 24.8 21.8 26.8C20.9 28.4 19.2 29.1 17.6 28.9C16.2 28.7 15.4 27.8 15.4 26.8Z"
          fill="#E05A2B"
        />
        <path
          d="M25.6 13.8L23.5 17.4H26L24 21"
          stroke="#38BDF8"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={`font-heading text-[13px] leading-tight sm:text-base font-bold tracking-tight sm:whitespace-nowrap ${
          dark ? "text-white" : "text-[#0B192C]"
        }`}
      >
        Construction and Heating Company Ltd
      </span>
    </div>
  );
}
