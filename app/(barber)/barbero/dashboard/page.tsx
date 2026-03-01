"use client";

import { motion } from "framer-motion";
import { Calendar, CheckCircle, Clock, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MOCK_APPOINTMENTS } from "@/lib/mock-data";
import { formatPrice, getStatusColor, getStatusLabel, isToday } from "@/lib/utils";

// Filter to Marcos (b1) appointments
const BARBER_APPOINTMENTS = MOCK_APPOINTMENTS.filter((a) => a.barberId === "b1");
const TODAY = BARBER_APPOINTMENTS.filter((a) => isToday(a.date));
const UPCOMING = BARBER_APPOINTMENTS.filter(
  (a) => !isToday(a.date) && a.status !== "cancelled" && a.status !== "completed"
).slice(0, 4);

export default function BarberDashboardPage() {
  const todayCompleted = TODAY.filter((a) => a.status === "completed").length;
  const todayPending = TODAY.filter((a) => a.status !== "cancelled" && a.status !== "completed").length;
  const todayRevenue = TODAY.filter((a) => a.status === "completed").reduce(
    (sum, a) => sum + a.servicePrice, 0
  );

  return (
    <div className="p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-2xl font-extrabold text-[#f5f0e8]">Buenos días, Marcos 👋</h1>
        <p className="text-[#a09880] mt-1">
          {new Date().toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long" })}
        </p>
      </motion.div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {[
          {
            label: "Turnos hoy",
            value: TODAY.length,
            icon: <Calendar className="w-5 h-5" />,
            color: "text-blue-400",
            bg: "bg-blue-400/10",
          },
          {
            label: "Pendientes hoy",
            value: todayPending,
            icon: <Clock className="w-5 h-5" />,
            color: "text-yellow-400",
            bg: "bg-yellow-400/10",
          },
          {
            label: "Completados hoy",
            value: todayCompleted,
            icon: <CheckCircle className="w-5 h-5" />,
            color: "text-green-400",
            bg: "bg-green-400/10",
          },
          {
            label: "Ingresos hoy",
            value: formatPrice(todayRevenue),
            icon: <Users className="w-5 h-5" />,
            color: "text-[#c9a84c]",
            bg: "bg-[#c9a84c]/10",
          },
        ].map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="premium-card">
              <CardContent className="p-5">
                <div className={`w-10 h-10 ${m.bg} rounded-xl flex items-center justify-center ${m.color} mb-3`}>
                  {m.icon}
                </div>
                <p className="text-2xl font-extrabold text-[#f5f0e8]">{m.value}</p>
                <p className="text-xs text-[#6b6b6b] mt-0.5">{m.label}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Today's Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="premium-card">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#c9a84c]" />
                Turnos de Hoy
              </CardTitle>
            </CardHeader>
            <CardContent>
              {TODAY.length === 0 ? (
                <p className="text-[#6b6b6b] text-sm py-4 text-center">Sin turnos para hoy</p>
              ) : (
                <div className="space-y-3">
                  {TODAY.map((apt) => (
                    <div
                      key={apt.id}
                      className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5"
                    >
                      <div>
                        <p className="font-semibold text-[#f5f0e8] text-sm">{apt.clientName}</p>
                        <p className="text-xs text-[#6b6b6b]">
                          {apt.time} · {apt.serviceName}
                        </p>
                      </div>
                      <span className={`text-xs px-2 py-0.5 rounded-full border ${getStatusColor(apt.status)}`}>
                        {getStatusLabel(apt.status)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Upcoming */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="premium-card">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#c9a84c]" />
                Próximos Turnos
              </CardTitle>
            </CardHeader>
            <CardContent>
              {UPCOMING.length === 0 ? (
                <p className="text-[#6b6b6b] text-sm py-4 text-center">Sin turnos próximos</p>
              ) : (
                <div className="space-y-3">
                  {UPCOMING.map((apt) => (
                    <div
                      key={apt.id}
                      className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5"
                    >
                      <div>
                        <p className="font-semibold text-[#f5f0e8] text-sm">{apt.clientName}</p>
                        <p className="text-xs text-[#6b6b6b]">
                          {apt.date} · {apt.time} · {apt.serviceName}
                        </p>
                      </div>
                      <span className="text-xs text-[#c9a84c] font-semibold">
                        {formatPrice(apt.servicePrice)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
