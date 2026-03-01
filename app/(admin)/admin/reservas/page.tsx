"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Filter, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MOCK_APPOINTMENTS, MOCK_BARBERS } from "@/lib/mock-data";
import {
  formatPrice, formatDate, formatDuration, getStatusColor, getStatusLabel
} from "@/lib/utils";
import { AppointmentStatus, Appointment } from "@/types";

const STATUS_OPTIONS: { value: AppointmentStatus | "all"; label: string }[] = [
  { value: "all", label: "Todos" },
  { value: "pending", label: "Pendientes" },
  { value: "confirmed", label: "Confirmados" },
  { value: "completed", label: "Completados" },
  { value: "cancelled", label: "Cancelados" },
];

export default function ReservasAdminPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<AppointmentStatus | "all">("all");
  const [barberFilter, setBarberFilter] = useState("all");
  const [appointments, setAppointments] = useState<Appointment[]>(MOCK_APPOINTMENTS);

  const filtered = appointments.filter((a) => {
    const matchesSearch =
      a.clientName.toLowerCase().includes(search.toLowerCase()) ||
      a.serviceName.toLowerCase().includes(search.toLowerCase()) ||
      a.barberName.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || a.status === statusFilter;
    const matchesBarber = barberFilter === "all" || a.barberId === barberFilter;
    return matchesSearch && matchesStatus && matchesBarber;
  });

  const updateStatus = (id: string, status: AppointmentStatus) => {
    setAppointments((prev) =>
      prev.map((a) => a.id === id ? { ...a, status } : a)
    );
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-extrabold text-[#f5f0e8]">Reservas</h1>
          <p className="text-[#a09880] mt-1">{filtered.length} reservas encontradas</p>
        </div>
      </div>

      {/* Filters */}
      <Card className="premium-card mb-6">
        <CardContent className="p-5">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b6b6b]" />
              <input
                type="text"
                placeholder="Buscar por cliente, servicio o barbero..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#2a2a2a] pl-9 pr-4 py-2.5 text-sm text-[#f5f0e8] placeholder-[#6b6b6b] outline-none focus:border-[#c9a84c] transition-colors"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as AppointmentStatus | "all")}
              className="rounded-lg border border-white/10 bg-[#2a2a2a] px-3 py-2.5 text-sm text-[#f5f0e8] outline-none focus:border-[#c9a84c]"
            >
              {STATUS_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>

            <select
              value={barberFilter}
              onChange={(e) => setBarberFilter(e.target.value)}
              className="rounded-lg border border-white/10 bg-[#2a2a2a] px-3 py-2.5 text-sm text-[#f5f0e8] outline-none focus:border-[#c9a84c]"
            >
              <option value="all">Todos los barberos</option>
              {MOCK_BARBERS.map((b) => (
                <option key={b.id} value={b.id}>{b.name}</option>
              ))}
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card className="premium-card">
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                {["Cliente", "Servicio", "Barbero", "Fecha & Hora", "Precio", "Estado", "Acciones"].map((h) => (
                  <th key={h} className="text-left text-xs font-semibold text-[#6b6b6b] uppercase tracking-wider px-5 py-4">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-[#6b6b6b] text-sm">
                    No hay reservas con esos filtros
                  </td>
                </tr>
              ) : (
                filtered.map((apt, i) => (
                  <motion.tr
                    key={apt.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.03 }}
                    className="border-b border-white/5 hover:bg-white/3 transition-colors"
                  >
                    <td className="px-5 py-4">
                      <p className="font-semibold text-[#f5f0e8] text-sm">{apt.clientName}</p>
                      <p className="text-xs text-[#6b6b6b]">{apt.clientPhone}</p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-sm text-[#f5f0e8]">{apt.serviceName}</p>
                      <p className="text-xs text-[#6b6b6b]">{formatDuration(apt.serviceDuration)}</p>
                    </td>
                    <td className="px-5 py-4 text-sm text-[#a09880]">{apt.barberName}</td>
                    <td className="px-5 py-4">
                      <p className="text-sm text-[#f5f0e8]">{apt.date}</p>
                      <p className="text-xs text-[#6b6b6b]">{apt.time} hs</p>
                    </td>
                    <td className="px-5 py-4 font-bold text-[#c9a84c]">
                      {formatPrice(apt.servicePrice)}
                    </td>
                    <td className="px-5 py-4">
                      <span className={`text-xs px-2.5 py-1 rounded-full border ${getStatusColor(apt.status)}`}>
                        {getStatusLabel(apt.status)}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex gap-1">
                        {apt.status === "pending" && (
                          <button
                            onClick={() => updateStatus(apt.id, "confirmed")}
                            className="text-xs px-2 py-1 rounded bg-blue-400/10 text-blue-400 border border-blue-400/20 hover:bg-blue-400/20 transition-colors"
                          >
                            Confirmar
                          </button>
                        )}
                        {apt.status === "confirmed" && (
                          <button
                            onClick={() => updateStatus(apt.id, "completed")}
                            className="text-xs px-2 py-1 rounded bg-green-400/10 text-green-400 border border-green-400/20 hover:bg-green-400/20 transition-colors"
                          >
                            Completar
                          </button>
                        )}
                        {apt.status !== "cancelled" && apt.status !== "completed" && (
                          <button
                            onClick={() => updateStatus(apt.id, "cancelled")}
                            className="text-xs px-2 py-1 rounded bg-red-400/10 text-red-400 border border-red-400/20 hover:bg-red-400/20 transition-colors"
                          >
                            Cancelar
                          </button>
                        )}
                      </div>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
