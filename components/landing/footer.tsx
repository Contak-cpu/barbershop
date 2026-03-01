import Link from "next/link";
import { Scissors, MapPin, Phone, Clock, Instagram, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#c9a84c] rounded-lg flex items-center justify-center">
                <Scissors className="w-4 h-4 text-black" />
              </div>
              <span className="text-lg font-bold text-[#f5f0e8]">
                Barber<span className="text-[#c9a84c]">App</span>
              </span>
            </div>
            <p className="text-sm text-[#6b6b6b] leading-relaxed">
              La barbería premium de Villa Carlos Paz. Donde el estilo se encuentra con la tradición.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-lg bg-[#1a1a1a] border border-white/10 flex items-center justify-center text-[#6b6b6b] hover:text-[#c9a84c] hover:border-[#c9a84c]/30 transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-[#1a1a1a] border border-white/10 flex items-center justify-center text-[#6b6b6b] hover:text-[#c9a84c] hover:border-[#c9a84c]/30 transition-all">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-[#c9a84c] uppercase tracking-wider">Navegación</h4>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Inicio" },
                { href: "/servicios", label: "Servicios" },
                { href: "/barberos", label: "Nuestro Equipo" },
                { href: "/reservar", label: "Reservar Turno" },
                { href: "/mis-turnos", label: "Mis Turnos" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-[#6b6b6b] hover:text-[#c9a84c] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Horarios */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-[#c9a84c] uppercase tracking-wider">Horarios</h4>
            <ul className="space-y-2 text-sm text-[#6b6b6b]">
              <li className="flex justify-between">
                <span>Lun - Vie</span>
                <span className="text-[#a09880]">09:00 - 19:00</span>
              </li>
              <li className="flex justify-between">
                <span>Sábados</span>
                <span className="text-[#a09880]">09:00 - 15:00</span>
              </li>
              <li className="flex justify-between">
                <span>Domingos</span>
                <span className="text-red-400">Cerrado</span>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-[#c9a84c] uppercase tracking-wider">Contacto</h4>
            <ul className="space-y-3">
              <li className="flex gap-3 text-sm text-[#6b6b6b]">
                <MapPin className="w-4 h-4 text-[#c9a84c] shrink-0 mt-0.5" />
                <span>Av. San Martín 1234, Villa Carlos Paz, Córdoba</span>
              </li>
              <li className="flex gap-3 text-sm text-[#6b6b6b]">
                <Phone className="w-4 h-4 text-[#c9a84c] shrink-0" />
                <span>+54 9 3541 000-000</span>
              </li>
              <li className="flex gap-3 text-sm text-[#6b6b6b]">
                <Clock className="w-4 h-4 text-[#c9a84c] shrink-0" />
                <span>Reservas online 24/7</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#4a4a4a]">
            © 2025 BarberApp. Todos los derechos reservados.
          </p>
          <div className="flex gap-3">
            {["(Admin)", "(Barbero)"].map((role, i) => (
              <Link
                key={i}
                href={i === 0 ? "/admin/dashboard" : "/barbero/dashboard"}
                className="text-xs text-[#4a4a4a] hover:text-[#c9a84c] transition-colors"
              >
                {role}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
