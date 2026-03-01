"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Scissors, LayoutDashboard, Calendar, History, LogOut, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/barbero/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/barbero/agenda", label: "Mi Agenda", icon: Calendar },
  { href: "/barbero/historial", label: "Historial", icon: History },
];

export function BarberSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-[#0f0f0f] border-r border-white/10 flex flex-col min-h-screen sticky top-0">
      {/* Logo */}
      <div className="p-6 border-b border-white/10">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#c9a84c] rounded-lg flex items-center justify-center">
            <Scissors className="w-4 h-4 text-black" />
          </div>
          <span className="text-base font-bold text-[#f5f0e8]">
            Barber<span className="text-[#c9a84c]">App</span>
          </span>
        </Link>
        <div className="mt-3 flex items-center gap-2 text-xs text-[#6b6b6b]">
          <Lock className="w-3 h-3 text-[#c9a84c]" />
          Panel de Barbero
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
              pathname === href
                ? "bg-[#c9a84c] text-black"
                : "text-[#a09880] hover:bg-white/5 hover:text-[#f5f0e8]"
            )}
          >
            <Icon className="w-4 h-4" />
            {label}
          </Link>
        ))}
      </nav>

      {/* User info */}
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3 px-2 py-2">
          <img
            src="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&h=100&fit=crop&crop=face"
            alt="Barbero"
            className="w-9 h-9 rounded-full border border-[#c9a84c]/30"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-[#f5f0e8] truncate">Marcos R.</p>
            <p className="text-xs text-[#6b6b6b]">Barbero</p>
          </div>
        </div>
        <Link
          href="/"
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs text-[#6b6b6b] hover:text-red-400 hover:bg-red-400/5 transition-all mt-1"
        >
          <LogOut className="w-3.5 h-3.5" />
          Cerrar sesión
        </Link>
      </div>
    </aside>
  );
}
