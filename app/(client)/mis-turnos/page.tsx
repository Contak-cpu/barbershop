"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Calendar, Clock, User, X, CheckCircle, XCircle, AlertCircle, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MOCK_APPOINTMENTS } from "@/lib/mock-data";
import {
  formatPrice, formatDate, formatDateShort, formatDuration,
  getStatusColor, getStatusLabel, canCancel
} from "@/lib/utils";
import { Appointment } from "@/types";

// Mock: filter to show 'juan's appointments + upcoming ones
const MY_APPOINTMENTS = MOCK_APPOINTMENTS.filter((a) =>
  ["a1", "a3", "a8", "a10"].includes(a.id)
);

export default function MisTurnosPage() {
  const [appointments, setAppointments] = useState<Appointment[]>(MY_APPOINTMENTS);
  const [cancelTarget, setCancelTarget] = useState<string | null>(null);

  const upcoming = appointments.filter(
    (a) => a.status !== "cancelled" && a.status !== "completed"
  );
  const past = appointments.filter(
    (a) => a.status === "cancelled" || a.status === "completed"
  );

  const handleCancel = (id: string) => {
    setAppointments((prev) =>
      prev.map((a) => a.id === id ? { ...a, status: "cancelled" as const } : a)
    );
    setCancelTarget(null);
  };

  const AppointmentCard = ({ apt }: { apt: Appointment }) => {
    const cancellable = canCancel(apt.date, apt.time) && apt.status === "confirmed";

    return (
      <Card className="premium-card">
        <CardContent className="p-5">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className={`text-xs px-2.5 py-1 rounded-full border ${getStatusColor(apt.status)}`}>
                  {getStatusLabel(apt.status)}
                </span>
              </div>

              <h3 className="text-lg font-bold text-[#f5f0e8] mb-1">{apt.serviceName}</h3>

              <div className="space-y-1.5 text-sm text-[#a09880]">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-[#c9a84c]" />
                  <span>{apt.barberName}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#c9a84c]" />
                  <span>{formatDate(apt.date)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#c9a84c]" />
                  <span>
                    {apt.time} hs · {formatDuration(apt.serviceDuration)}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-end gap-3">
              <span className="text-xl font-bold text-[#c9a84c]">
                {formatPrice(apt.servicePrice)}
              </span>
              {cancellable && (
                cancelTarget === apt.id ? (
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleCancel(apt.id)}
                    >
                      <XCircle className="w-4 h-4 mr-1" />
                      Confirmar
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setCancelTarget(null)}
                    >
                      No
                    </Button>
                  </div>
                ) : (
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-red-400/30 text-red-400 hover:bg-red-400/10 hover:border-red-400"
                    onClick={() => setCancelTarget(apt.id)}
                  >
                    <X className="w-3.5 h-3.5 mr-1" />
                    Cancelar
                  </Button>
                )
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen pt-24 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between mb-10"
          >
            <div>
              <h1 className="text-3xl font-extrabold text-[#f5f0e8]">Mis Turnos</h1>
              <p className="text-[#a09880] mt-1">Hola, Juan 👋 Aquí están tus reservas.</p>
            </div>
            <Link href="/reservar">
              <Button variant="gold" className="gap-2">
                <Plus className="w-4 h-4" />
                Nueva reserva
              </Button>
            </Link>
          </motion.div>

          {/* Upcoming */}
          <section className="mb-10">
            <div className="flex items-center gap-2 mb-4">
              <AlertCircle className="w-4 h-4 text-[#c9a84c]" />
              <h2 className="text-lg font-bold text-[#f5f0e8]">
                Próximos Turnos ({upcoming.length})
              </h2>
            </div>

            {upcoming.length === 0 ? (
              <div className="text-center py-12 text-[#6b6b6b]">
                <Calendar className="w-12 h-12 mx-auto mb-3 text-[#3a3a3a]" />
                <p>No tenés turnos próximos.</p>
                <Link href="/reservar">
                  <Button variant="gold" className="mt-4 gap-2">
                    <Plus className="w-4 h-4" />
                    Reservar ahora
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {upcoming.map((apt, i) => (
                  <motion.div
                    key={apt.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <AppointmentCard apt={apt} />
                  </motion.div>
                ))}
              </div>
            )}
          </section>

          {/* Past */}
          {past.length > 0 && (
            <section>
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle className="w-4 h-4 text-[#6b6b6b]" />
                <h2 className="text-lg font-bold text-[#f5f0e8]">
                  Historial ({past.length})
                </h2>
              </div>
              <div className="space-y-4 opacity-70">
                {past.map((apt, i) => (
                  <motion.div
                    key={apt.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <AppointmentCard apt={apt} />
                  </motion.div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
