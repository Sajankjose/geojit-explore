import React from "react";
import type { Module } from "./curriculum";
export const asset = (name: string) =>
  (window as Window & { explorerAssets?: Record<string, string> })
    .explorerAssets?.[name] ??
  "./" + name + (name.startsWith("art/") ? "?v=2" : "");
export const art = (m: Module) => asset("art/module-" + m.day + ".webp");
export const badge = (m: Module) => asset("art/badge" + m.day + ".svg");
const paths: Record<string, React.ReactNode> = {
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m16.5 7.5-3 6-6 3 3-6z" />
    </>
  ),
  book: (
    <>
      <path d="M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1zM12 6v14" />
    </>
  ),
  trail: (
    <>
      <circle cx="5" cy="18" r="2" />
      <circle cx="19" cy="5" r="2" />
      <path d="M7 18h7a3 3 0 0 0 0-6h-4a3 3 0 1 1 0-6h5" />
    </>
  ),
  award: (
    <>
      <circle cx="12" cy="8" r="5" />
      <path d="m8.5 12-2 9 5.5-3 5.5 3-2-9" />
    </>
  ),
  bolt: <path d="M13 2 5 14h6l-1 8 9-13h-7z" />,
  user: (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10" width="14" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 1 1 8 0v3" />
    </>
  ),
  check: <path d="m4 12 5 5L20 6" />,
  right: <path d="m9 5 7 7-7 7" />,
  pin: (
    <>
      <path d="M19 9c0 5-7 12-7 12S5 14 5 9a7 7 0 1 1 14 0Z" />
      <circle cx="12" cy="9" r="2" />
    </>
  ),
  layers: (
    <>
      <path d="m2 8 10-5 10 5-10 5zM3 13l9 5 9-5M3 17l9 5 9-5" />
    </>
  ),
};
export function Icon({ name, size = 18 }: { name: string; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}
export function Link({
  to,
  children,
  style = "",
}: {
  to: string;
  children: React.ReactNode;
  style?: string;
}) {
  return (
    <a href={"#/" + to} className={style}>
      {children}
    </a>
  );
}
export function Label({ children }: { children: React.ReactNode }) {
  return <div className="eyebrow">{children}</div>;
}
