"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Check, X, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MOCK_APPOINTMENTS } from "@/lib/mock-data";
import { formatPrice, getStatusColor, getStatusLabel, isToday } from "@/lib/utils";
import { Appointment, AppointmentStatus } from "@/types";

const BARBER_APPOINTMENTS = MOCK_APPOINTMENTS.filter((a) => a.barberId === "b1");

function getWeekDates(baseDate: Date): Date[] {
  const dates = [];
  const start = new Date(baseDate);
  const day = start.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  start.setDate(start.getDate() + diff);
  for (let i = 0; i < 7; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    dates.push(d);
  }
  return dates;
}

const DAY_NAMES = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
const MONTH_NAMES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

export default function AgendaPage() {
  const [currentWeekBase, setCurrentWeekBase] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);
  const [appointments, setAppointments] = useState<Appointment[]>(BARBER_APPOINTMENTS);

  const weekDates = getWeekDates(currentWeekBase);
  const toDateStr = (d: Date) => d.toISOString().split("T")[0];

  const dayAppointments = appointments.filter(
    (a) => a.date === selectedDate && a.status !== "cancelled"
  );

  const updateStatus = (id: string, status: AppointmentStatus) => {
    setAppointments((prev) =>
      prev.map((a) => a.id === id ? { ...a, status } : a)
    );
  };

  const prevWeek = () => {
    const d = new Date(currentWeekBase);
    d.setDate(d.getDate() - 7);
    setCurrentWeekBase(d);
  };

  const nextWeek = () => {
    const d = new Date(currentWeekBase);
    d.setDate(d.getDate() + 7);
    setCurrentWeekBase(d);
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-extrabold text-[#f5f0e8]">Mi Agenda</h1>
          <p className="text-[#a09880] mt-1">Gestioná tus turnos y horarios</p>
        </div>
      </div>

      {/* Week Selector */}
      <Card className="premium-card mb-6">
        <CardContent className="p-5">
          <div className="flex items-center justify-between mb-4">
            <Button variant="ghost" size="sm" onClick={prevWeek}>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <span className="text-sm font-semibold text-[#f5f0e8]">
              {weekDates[0].getDate()} {MONTH_NAMES[weekDates[0].getMonth()]} —{" "}
              {weekDates[6].getDate()} {MONTH_NAMES[weekDates[6].getMonth()]}
            </span>
            <Button variant="ghost" size="sm" onClick={nextWeek}>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {weekDates.map((date) => {
              const dateStr = toDateStr(date);
              const dayApts = appointments.filter(
                (a) => a.date === dateStr && a.status !== "cancelled"
              );
              const isSelected = dateStr === selectedDate;
              const todayDate = isToday(dateStr);

              return (
                <button
                  key={dateStr}
                  onClick={() => setSelectedDate(dateStr)}
                  className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${
                    isSelected
                      ? "bg-[#c9a84c] text-black"
                      : todayDate
                      ? "border border-[#c9a84c]/50 text-[#c9a84c]"
                      : "hover:bg-white/5 text-[#a09880]"
                  }`}
                >
                  <span className="text-xs font-medium">{DAY_NAMES[date.getDay()]}</span>
                  <span className={`text-lg font-bold ${isSelected ? "text-black" : ""}`}>
                    {date.getDate()}
                  </span>
                  {dayApts.length > 0 && (
                    <span
                      className={`text-xs font-semibold px-1.5 py-0.5 rounded-full ${
                        isSelected
                          ? "bg-black/20 text-black"
                          : "bg-[#c9a84c]/20 text-[#c9a84c]"
                      }`}
                    >
                      {dayApts.length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Day Schedule */}
      <motion.div
        key={selectedDate}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
      >
        <Card className="premium-card">
          <CardHeader>
            <CardTitle className="text-base">
              {new Date(selectedDate + "T00:00:00").toLocaleDateString("es-AR", {
                weekday: "long",
                day: "numeric",
                month: "long",
              })}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {dayAppointments.length === 0 ? (
              <div className="text-center py-10 text-[#6b6b6b]">
                <p>Sin turnos para este día</p>
              </div>
            ) : (
              <div className="space-y-3">
                {dayAppointments
                  .sort((a, b) => a.time.localeCompare(b.time))
                  .map((apt) => (
                    <div
                      key={apt.id}
                      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 rounded-xl bg-white/5 border border-white/5"
                    >
                      <div className="flex items-center gap-4">
                        <div className="text-center min-w-[52px]">
                          <p className="text-xl font-bold text-[#c9a84c]">{apt.time}</p>
                          <p className="text-xs text-[#4a4a4a]">{apt.serviceDuration}min</p>
                        </div>
                        <div className="w-px h-10 bg-white/10" />
                        <div>
                          <p className="font-bold text-[#f5f0e8]">{apt.clientName}</p>
                          <p className="text-sm text-[#a09880]">{apt.serviceName}</p>
                          <p className="text-xs text-[#6b6b6b]">{apt.clientPhone}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className={`text-xs px-2.5 py-1 rounded-full border ${getStatusColor(apt.status)}`}>
                          {getStatusLabel(apt.status)}
                        </span>
                        <span className="text-[#c9a84c] font-bold text-sm">
                          {formatPrice(apt.servicePrice)}
                        </span>
                        {apt.status === "confirmed" && (
                          <div className="flex gap-2">
                            <button
                              onClick={() => updateStatus(apt.id, "completed")}
                              className="w-8 h-8 bg-green-500/10 border border-green-500/30 text-green-400 rounded-lg flex items-center justify-center hover:bg-green-500/20 transition-colors"
                              title="Marcar completado"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => updateStatus(apt.id, "cancelled")}
                              className="w-8 h-8 bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg flex items-center justify-center hover:bg-red-500/20 transition-colors"
                              title="Cancelar"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
