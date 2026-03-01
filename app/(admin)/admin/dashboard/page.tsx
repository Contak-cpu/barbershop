"use client";

import { motion } from "framer-motion";
import {
  Calendar, TrendingUp, Users, DollarSign, Star, Clock, CheckCircle, AlertCircle
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MOCK_APPOINTMENTS, MOCK_DASHBOARD_METRICS, MOCK_BARBERS } from "@/lib/mock-data";
import { formatPrice, getStatusColor, getStatusLabel, isToday } from "@/lib/utils";

const TODAY_APTS = MOCK_APPOINTMENTS.filter((a) => isToday(a.date));

export default function AdminDashboardPage() {
  const metrics = MOCK_DASHBOARD_METRICS;

  const statCards = [
    {
      label: "Turnos hoy",
      value: metrics.todayAppointments,
      icon: <Calendar className="w-5 h-5" />,
      color: "text-blue-400",
      bg: "bg-blue-400/10",
      sub: `${metrics.pendingAppointments} pendientes`,
    },
    {
      label: "Turnos esta semana",
      value: metrics.weekAppointments,
      icon: <TrendingUp className="w-5 h-5" />,
      color: "text-purple-400",
      bg: "bg-purple-400/10",
      sub: `${metrics.monthAppointments} este mes`,
    },
    {
      label: "Ingresos hoy",
      value: formatPrice(metrics.estimatedRevenue),
      icon: <DollarSign className="w-5 h-5" />,
      color: "text-[#c9a84c]",
      bg: "bg-[#c9a84c]/10",
      sub: `${formatPrice(metrics.weekRevenue)} esta semana`,
    },
    {
      label: "Mejor barbero",
      value: "Marcos R.",
      icon: <Star className="w-5 h-5" />,
      color: "text-green-400",
      bg: "bg-green-400/10",
      sub: `Servicio top: ${metrics.topService}`,
    },
  ];

  const barberStats = MOCK_BARBERS.map((b) => ({
    ...b,
    totalApts: MOCK_APPOINTMENTS.filter((a) => a.barberId === b.id).length,
    completedApts: MOCK_APPOINTMENTS.filter(
      (a) => a.barberId === b.id && a.status === "completed"
    ).length,
    revenue: MOCK_APPOINTMENTS
      .filter((a) => a.barberId === b.id && a.status === "completed")
      .reduce((s, a) => s + a.servicePrice, 0),
  }));

  return (
    <div className="p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-2xl font-extrabold text-[#f5f0e8]">Dashboard General</h1>
        <p className="text-[#a09880] mt-1">
          {new Date().toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
        </p>
      </motion.div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {statCards.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="premium-card">
              <CardContent className="p-5">
                <div className={`w-10 h-10 ${card.bg} rounded-xl flex items-center justify-center ${card.color} mb-3`}>
                  {card.icon}
                </div>
                <p className="text-2xl font-extrabold text-[#f5f0e8]">{card.value}</p>
                <p className="text-sm font-medium text-[#a09880] mt-0.5">{card.label}</p>
                <p className="text-xs text-[#4a4a4a] mt-1">{card.sub}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Today's appointments */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
          <Card className="premium-card">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#c9a84c]" />
                Turnos de Hoy ({TODAY_APTS.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {TODAY_APTS.length === 0 ? (
                <p className="text-[#6b6b6b] text-sm text-center py-6">Sin turnos hoy</p>
              ) : (
                <div className="space-y-2">
                  {TODAY_APTS.map((apt) => (
                    <div
                      key={apt.id}
                      className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-[#f5f0e8] text-sm truncate">{apt.clientName}</p>
                        <p className="text-xs text-[#6b6b6b]">
                          {apt.time} · {apt.barberName} · {apt.serviceName}
                        </p>
                      </div>
                      <span className={`text-xs px-2 py-0.5 rounded-full border ml-2 ${getStatusColor(apt.status)}`}>
                        {getStatusLabel(apt.status)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Barber performance */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
          <Card className="premium-card">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Users className="w-4 h-4 text-[#c9a84c]" />
                Rendimiento Barberos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {barberStats.map((barber) => (
                  <div key={barber.id} className="flex items-center gap-4">
                    <img
                      src={barber.photo}
                      alt={barber.name}
                      className="w-10 h-10 rounded-full object-cover border border-white/10"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-[#f5f0e8] text-sm">{barber.name}</p>
                      <div className="flex items-center gap-3 mt-0.5">
                        <span className="text-xs text-[#6b6b6b]">{barber.totalApts} turnos</span>
                        <span className="text-xs text-green-400">{barber.completedApts} completados</span>
                      </div>
                      {/* Progress bar */}
                      <div className="mt-1.5 h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#c9a84c] rounded-full"
                          style={{
                            width: barber.totalApts > 0
                              ? `${(barber.completedApts / barber.totalApts) * 100}%`
                              : "0%",
                          }}
                        />
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-bold text-[#c9a84c]">{formatPrice(barber.revenue)}</p>
                      <div className="flex items-center gap-1 justify-end">
                        <Star className="w-3 h-3 fill-[#c9a84c] text-[#c9a84c]" />
                        <span className="text-xs text-[#a09880]">{barber.rating}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Status summary */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
        <Card className="premium-card">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-[#c9a84c]" />
              Resumen Estado de Reservas (Total)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {(["pending", "confirmed", "completed", "cancelled"] as const).map((status) => {
                const count = MOCK_APPOINTMENTS.filter((a) => a.status === status).length;
                return (
                  <div key={status} className={`p-4 rounded-xl border ${getStatusColor(status)}`}>
                    <p className="text-2xl font-extrabold">{count}</p>
                    <p className="text-xs mt-0.5">{getStatusLabel(status)}</p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
