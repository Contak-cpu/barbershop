"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Scissors, Menu, X, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/servicios", label: "Servicios" },
  { href: "/barberos", label: "Barberos" },
  { href: "/reservar", label: "Reservar" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-[#0a0a0a]/95 backdrop-blur-md border-b border-white/10 shadow-xl"
            : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-[#c9a84c] rounded-lg flex items-center justify-center group-hover:bg-[#e8c96a] transition-colors">
                <Scissors className="w-4 h-4 text-black" strokeWidth={2.5} />
              </div>
              <span className="text-lg font-bold text-[#f5f0e8]">
                Barber<span className="text-[#c9a84c]">App</span>
              </span>
            </Link>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-[#c9a84c]",
                    pathname === link.href ? "text-[#c9a84c]" : "text-[#a09880]"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-3">
              <Link href="/mis-turnos">
                <Button variant="ghost" size="sm" className="text-[#a09880] hover:text-[#f5f0e8]">
                  Mis Turnos
                </Button>
              </Link>
              <Link href="/reservar">
                <Button variant="gold" size="sm" className="gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  Reservar
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-[#f5f0e8] hover:text-[#c9a84c] transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-16 z-40 bg-[#0a0a0a]/98 backdrop-blur-md border-b border-white/10 md:hidden"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "text-base font-medium py-2 transition-colors",
                    pathname === link.href ? "text-[#c9a84c]" : "text-[#a09880]"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <div className="border-t border-white/10 pt-4 flex flex-col gap-3">
                <Link href="/mis-turnos" onClick={() => setMobileOpen(false)}>
                  <Button variant="outline" className="w-full">Mis Turnos</Button>
                </Link>
                <Link href="/reservar" onClick={() => setMobileOpen(false)}>
                  <Button variant="gold" className="w-full gap-2">
                    <Calendar className="w-4 h-4" />
                    Reservar Turno
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
