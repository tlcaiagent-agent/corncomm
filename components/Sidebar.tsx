"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  { href: "/", label: "Dashboard", icon: "📊" },
  { href: "/map", label: "Map View", icon: "🗺️" },
  { href: "/trends", label: "Trends", icon: "📈" },
  { href: "/forecast", label: "Forecast", icon: "🌽" },
  { href: "/model", label: "Model Info", icon: "🧠" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile hamburger */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed top-4 left-4 z-[60] md:hidden bg-soil-900 border border-stone-700 rounded-lg p-2 text-stone-300"
        aria-label="Toggle menu"
      >
        {open ? "✕" : "☰"}
      </button>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/60 z-40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-64 bg-soil-900 border-r border-stone-800 flex flex-col z-50 transition-transform duration-200 ${
          open ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-stone-800">
          <h1 className="text-xl font-bold">
            <span className="text-corn-400">Corn</span>
            <span className="text-field-400">Comm</span>
          </h1>
          <p className="text-xs text-stone-500 mt-1">Yield Forecasting Platform</p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? "bg-corn-500/10 text-corn-400 border border-corn-500/20"
                    : "text-stone-400 hover:text-stone-200 hover:bg-stone-800/50"
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-stone-800">
          <div className="flex items-center gap-2 text-xs text-stone-600">
            <div className="w-2 h-2 rounded-full bg-field-500 animate-pulse" />
            Model v2.4 — Last trained Dec 15
          </div>
        </div>
      </aside>
    </>
  );
}
