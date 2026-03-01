"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check, Scissors, User, Calendar, ClipboardList, ChevronRight, ChevronLeft,
  Clock, Star, AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { MOCK_SERVICES, MOCK_BARBERS, getAvailableSlots } from "@/lib/mock-data";
import { formatPrice, formatDuration, formatDate } from "@/lib/utils";
import { Service, Barber } from "@/types";

// ─── Calendar Component ───────────────────────────────────────────────────────
function MiniCalendar({
  selectedDate,
  onSelect,
}: {
  selectedDate: string | null;
  onSelect: (date: string) => void;
}) {
  const today = new Date();
  const [viewDate, setViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthName = viewDate.toLocaleDateString("es-AR", { month: "long", year: "numeric" });

  const days: (number | null)[] = [];
  // Adjust for Monday start
  const adjustedFirstDay = (firstDay === 0 ? 7 : firstDay) - 1;
  for (let i = 0; i < adjustedFirstDay; i++) days.push(null);
  for (let d = 1; d <= daysInMonth; d++) days.push(d);

  const toDateStr = (day: number) =>
    `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  const isPast = (day: number) => {
    const d = new Date(year, month, day);
    d.setHours(0, 0, 0, 0);
    const t = new Date(today);
    t.setHours(0, 0, 0, 0);
    return d < t;
  };

  const isSunday = (day: number) => new Date(year, month, day).getDay() === 0;

  return (
    <div className="bg-[#1a1a1a] rounded-xl border border-white/10 p-5">
      <div className="flex items-center justify-between mb-5">
        <button
          onClick={() => setViewDate(new Date(year, month - 1, 1))}
          className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10 text-[#a09880] hover:text-[#f5f0e8] transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <span className="text-sm font-semibold text-[#f5f0e8] capitalize">{monthName}</span>
        <button
          onClick={() => setViewDate(new Date(year, month + 1, 1))}
          className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10 text-[#a09880] hover:text-[#f5f0e8] transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {["Lu", "Ma", "Mi", "Ju", "Vi", "Sá", "Do"].map((d) => (
          <div key={d} className="text-center text-xs text-[#6b6b6b] font-medium py-1">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((day, idx) => {
          if (!day) return <div key={`e-${idx}`} />;
          const dateStr = toDateStr(day);
          const past = isPast(day);
          const sunday = isSunday(day);
          const disabled = past || sunday;
          const isSelected = selectedDate === dateStr;
          const isToday =
            toDateStr(day) === new Date().toISOString().split("T")[0];

          return (
            <button
              key={day}
              disabled={disabled}
              onClick={() => !disabled && onSelect(dateStr)}
              className={`
                w-full aspect-square flex items-center justify-center text-sm rounded-lg transition-all
                ${disabled ? "text-[#3a3a3a] cursor-not-allowed" : "hover:bg-[#c9a84c]/20 cursor-pointer"}
                ${isSelected ? "bg-[#c9a84c] text-black font-bold hover:bg-[#e8c96a]" : ""}
                ${isToday && !isSelected ? "border border-[#c9a84c]/50 text-[#c9a84c]" : ""}
                ${!isSelected && !disabled ? "text-[#f5f0e8]" : ""}
              `}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─── Step Indicator ───────────────────────────────────────────────────────────
const STEPS = [
  { label: "Servicio", icon: Scissors },
  { label: "Barbero", icon: User },
  { label: "Fecha y hora", icon: Calendar },
  { label: "Tus datos", icon: ClipboardList },
];

function StepIndicator({ currentStep }: { currentStep: number }) {
  return (
    <div className="flex items-center justify-center gap-2 mb-10">
      {STEPS.map((step, i) => {
        const Icon = step.icon;
        const isCompleted = i < currentStep;
        const isActive = i === currentStep;
        return (
          <div key={i} className="flex items-center gap-2">
            <div
              className={`flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium transition-all ${
                isActive
                  ? "bg-[#c9a84c] text-black"
                  : isCompleted
                  ? "bg-[#c9a84c]/20 text-[#c9a84c]"
                  : "bg-[#1a1a1a] text-[#4a4a4a] border border-white/10"
              }`}
            >
              {isCompleted ? (
                <Check className="w-3.5 h-3.5" />
              ) : (
                <Icon className="w-3.5 h-3.5" />
              )}
              <span className="hidden sm:inline">{step.label}</span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`w-6 sm:w-10 h-px ${isCompleted ? "bg-[#c9a84c]/50" : "bg-white/10"}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
function ReservarContent() {
  const searchParams = useSearchParams();
  const initialServiceId = searchParams.get("serviceId");
  const initialBarberId = searchParams.get("barberId");

  const [step, setStep] = useState(0);
  const [selectedService, setSelectedService] = useState<Service | null>(
    MOCK_SERVICES.find((s) => s.id === initialServiceId) || null
  );
  const [selectedBarber, setSelectedBarber] = useState<Barber | null>(
    MOCK_BARBERS.find((b) => b.id === initialBarberId) || null
  );
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [clientInfo, setClientInfo] = useState({
    name: "", email: "", phone: "", notes: "",
  });

  const availableSlots =
    selectedBarber && selectedDate && selectedService
      ? getAvailableSlots(selectedBarber.id, selectedDate, selectedService.duration)
      : [];

  const handleNext = () => {
    if (step < STEPS.length - 1) setStep(step + 1);
  };
  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const handleConfirm = () => {
    // Mock confirmation
    setConfirmed(true);
  };

  // ─── Confirmation Screen ─────────────────────────────────────────────────
  if (confirmed) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-lg w-full mx-auto px-4 text-center"
        >
          <div className="w-20 h-20 bg-green-500/10 border-2 border-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-green-500" />
          </div>
          <h2 className="text-3xl font-extrabold text-[#f5f0e8] mb-3">¡Turno Confirmado!</h2>
          <p className="text-[#a09880] mb-8">
            Recibiras un email de confirmación en{" "}
            <span className="text-[#c9a84c]">{clientInfo.email}</span>. Te esperamos.
          </p>

          <Card className="premium-card mb-8 text-left">
            <CardContent className="p-6 space-y-3">
              {[
                { label: "Servicio", value: selectedService?.name },
                { label: "Barbero", value: selectedBarber?.name },
                { label: "Fecha", value: selectedDate ? formatDate(selectedDate) : "" },
                { label: "Hora", value: selectedTime },
                { label: "Precio", value: formatPrice(selectedService?.price || 0) },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between items-center py-2 border-b border-white/5 last:border-0">
                  <span className="text-sm text-[#6b6b6b]">{label}</span>
                  <span className="text-sm font-medium text-[#f5f0e8] capitalize">{value}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="flex gap-3 justify-center">
            <Button
              variant="outline"
              onClick={() => {
                setConfirmed(false);
                setStep(0);
                setSelectedService(null);
                setSelectedBarber(null);
                setSelectedDate(null);
                setSelectedTime(null);
                setClientInfo({ name: "", email: "", phone: "", notes: "" });
              }}
            >
              Nueva reserva
            </Button>
            <Button variant="gold" onClick={() => window.location.href = "/mis-turnos"}>
              Ver mis turnos
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#f5f0e8] mb-2">
            Reservar Turno
          </h1>
          <p className="text-[#a09880]">Seguí los pasos para agendar tu visita</p>
        </motion.div>

        <StepIndicator currentStep={step} />

        <AnimatePresence mode="wait">
          {/* ─── Step 0: Elegir Servicio ─────────────────────────────────── */}
          {step === 0 && (
            <motion.div
              key="step0"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
            >
              <h2 className="text-xl font-bold text-[#f5f0e8] mb-6">¿Qué servicio necesitás?</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {MOCK_SERVICES.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => { setSelectedService(service); }}
                    className={`text-left rounded-xl border p-5 transition-all ${
                      selectedService?.id === service.id
                        ? "border-[#c9a84c] bg-[#c9a84c]/5"
                        : "border-white/10 bg-[#1a1a1a] hover:border-[#c9a84c]/40"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <h3 className="font-bold text-[#f5f0e8] mb-1">{service.name}</h3>
                        <p className="text-xs text-[#6b6b6b] mb-3 line-clamp-2">{service.description}</p>
                        <div className="flex items-center gap-3">
                          <span className="text-[#c9a84c] font-bold">{formatPrice(service.price)}</span>
                          <span className="text-xs text-[#6b6b6b] flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {formatDuration(service.duration)}
                          </span>
                        </div>
                      </div>
                      {selectedService?.id === service.id && (
                        <div className="w-6 h-6 bg-[#c9a84c] rounded-full flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5 text-black" />
                        </div>
                      )}
                    </div>
                  </button>
                ))}
              </div>
              <div className="flex justify-end mt-6">
                <Button variant="gold" onClick={handleNext} disabled={!selectedService} className="gap-2">
                  Continuar
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </motion.div>
          )}

          {/* ─── Step 1: Elegir Barbero ───────────────────────────────────── */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
            >
              <h2 className="text-xl font-bold text-[#f5f0e8] mb-6">¿Con quién querés cortarte?</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {MOCK_BARBERS.map((barber) => (
                  <button
                    key={barber.id}
                    onClick={() => setSelectedBarber(barber)}
                    className={`text-left rounded-xl border p-5 transition-all ${
                      selectedBarber?.id === barber.id
                        ? "border-[#c9a84c] bg-[#c9a84c]/5"
                        : "border-white/10 bg-[#1a1a1a] hover:border-[#c9a84c]/40"
                    }`}
                  >
                    <div className="flex flex-col items-center text-center gap-3">
                      <div className="relative">
                        <img
                          src={barber.photo}
                          alt={barber.name}
                          className="w-20 h-20 rounded-full object-cover border-2 border-white/10"
                        />
                        {selectedBarber?.id === barber.id && (
                          <div className="absolute -top-1 -right-1 w-6 h-6 bg-[#c9a84c] rounded-full flex items-center justify-center">
                            <Check className="w-3.5 h-3.5 text-black" />
                          </div>
                        )}
                      </div>
                      <div>
                        <h3 className="font-bold text-[#f5f0e8] text-sm">{barber.name}</h3>
                        <p className="text-xs text-[#c9a84c] mb-1">{barber.specialty}</p>
                        <div className="flex items-center justify-center gap-1 text-xs text-[#a09880]">
                          <Star className="w-3 h-3 fill-[#c9a84c] text-[#c9a84c]" />
                          {barber.rating}
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
              <div className="flex justify-between mt-6">
                <Button variant="ghost" onClick={handleBack} className="gap-2">
                  <ChevronLeft className="w-4 h-4" />
                  Atrás
                </Button>
                <Button variant="gold" onClick={handleNext} disabled={!selectedBarber} className="gap-2">
                  Continuar
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </motion.div>
          )}

          {/* ─── Step 2: Fecha y Hora ─────────────────────────────────────── */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
            >
              <h2 className="text-xl font-bold text-[#f5f0e8] mb-6">¿Cuándo te viene bien?</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Calendar */}
                <div>
                  <p className="text-sm text-[#c9a84c] font-medium mb-3">Seleccioná una fecha</p>
                  <MiniCalendar
                    selectedDate={selectedDate}
                    onSelect={(d) => { setSelectedDate(d); setSelectedTime(null); }}
                  />
                </div>

                {/* Time Slots */}
                <div>
                  <p className="text-sm text-[#c9a84c] font-medium mb-3">
                    {selectedDate ? `Horarios disponibles` : "Primero elegí una fecha"}
                  </p>
                  {selectedDate ? (
                    availableSlots.length > 0 ? (
                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                        {availableSlots.map((slot) => (
                          <button
                            key={slot}
                            onClick={() => setSelectedTime(slot)}
                            className={`py-2.5 rounded-lg text-sm font-medium transition-all ${
                              selectedTime === slot
                                ? "bg-[#c9a84c] text-black"
                                : "bg-[#1a1a1a] border border-white/10 text-[#a09880] hover:border-[#c9a84c]/50 hover:text-[#f5f0e8]"
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center h-40 text-center">
                        <AlertCircle className="w-10 h-10 text-[#6b6b6b] mb-3" />
                        <p className="text-[#6b6b6b] text-sm">
                          No hay turnos disponibles para este día.
                        </p>
                        <p className="text-xs text-[#4a4a4a] mt-1">
                          Probá con otra fecha o barbero.
                        </p>
                      </div>
                    )
                  ) : (
                    <div className="flex items-center justify-center h-40 text-[#4a4a4a] text-sm">
                      Seleccioná una fecha para ver los horarios disponibles
                    </div>
                  )}
                </div>
              </div>
              <div className="flex justify-between mt-6">
                <Button variant="ghost" onClick={handleBack} className="gap-2">
                  <ChevronLeft className="w-4 h-4" />
                  Atrás
                </Button>
                <Button
                  variant="gold"
                  onClick={handleNext}
                  disabled={!selectedDate || !selectedTime}
                  className="gap-2"
                >
                  Continuar
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </motion.div>
          )}

          {/* ─── Step 3: Datos y Confirmación ────────────────────────────── */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
            >
              <h2 className="text-xl font-bold text-[#f5f0e8] mb-6">Tus datos y confirmación</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Form */}
                <div className="space-y-4">
                  <Input
                    id="name"
                    label="Nombre completo *"
                    placeholder="Juan Pérez"
                    value={clientInfo.name}
                    onChange={(e) => setClientInfo({ ...clientInfo, name: e.target.value })}
                  />
                  <Input
                    id="email"
                    type="email"
                    label="Email *"
                    placeholder="juan@email.com"
                    value={clientInfo.email}
                    onChange={(e) => setClientInfo({ ...clientInfo, email: e.target.value })}
                  />
                  <Input
                    id="phone"
                    label="Teléfono *"
                    placeholder="+54 9 351 000-0000"
                    value={clientInfo.phone}
                    onChange={(e) => setClientInfo({ ...clientInfo, phone: e.target.value })}
                  />
                  <Textarea
                    id="notes"
                    label="Notas adicionales (opcional)"
                    placeholder="Contale al barbero alguna preferencia especial..."
                    value={clientInfo.notes}
                    onChange={(e) => setClientInfo({ ...clientInfo, notes: e.target.value })}
                    rows={3}
                  />
                </div>

                {/* Summary */}
                <div>
                  <p className="text-sm text-[#c9a84c] font-medium mb-3">Resumen de tu reserva</p>
                  <Card className="premium-card">
                    <CardContent className="p-5 space-y-3">
                      <div className="flex gap-3 items-center pb-3 border-b border-white/10">
                        <img
                          src={selectedBarber?.photo}
                          alt={selectedBarber?.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div>
                          <p className="font-bold text-[#f5f0e8]">{selectedBarber?.name}</p>
                          <p className="text-xs text-[#c9a84c]">{selectedBarber?.specialty}</p>
                        </div>
                      </div>

                      {[
                        { label: "Servicio", value: selectedService?.name },
                        { label: "Duración", value: formatDuration(selectedService?.duration || 0) },
                        { label: "Fecha", value: selectedDate ? formatDate(selectedDate) : "" },
                        { label: "Hora", value: selectedTime },
                      ].map(({ label, value }) => (
                        <div key={label} className="flex justify-between text-sm">
                          <span className="text-[#6b6b6b]">{label}</span>
                          <span className="text-[#f5f0e8] font-medium capitalize">{value}</span>
                        </div>
                      ))}

                      <div className="border-t border-white/10 pt-3 flex justify-between">
                        <span className="font-bold text-[#f5f0e8]">Total</span>
                        <span className="text-xl font-extrabold text-[#c9a84c]">
                          {formatPrice(selectedService?.price || 0)}
                        </span>
                      </div>
                    </CardContent>
                  </Card>

                  <p className="text-xs text-[#4a4a4a] mt-3 flex gap-1.5 items-start">
                    <AlertCircle className="w-3.5 h-3.5 text-[#6b6b6b] shrink-0 mt-0.5" />
                    Las cancelaciones deben realizarse al menos 2 horas antes del turno.
                  </p>
                </div>
              </div>

              <div className="flex justify-between mt-6">
                <Button variant="ghost" onClick={handleBack} className="gap-2">
                  <ChevronLeft className="w-4 h-4" />
                  Atrás
                </Button>
                <Button
                  variant="gold"
                  size="lg"
                  onClick={handleConfirm}
                  disabled={!clientInfo.name || !clientInfo.email || !clientInfo.phone}
                  className="gap-2"
                >
                  <Check className="w-4 h-4" />
                  Confirmar Reserva
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function ReservarPage() {
  return (
    <Suspense fallback={<div className="min-h-screen pt-24 flex items-center justify-center text-[#a09880]">Cargando...</div>}>
      <ReservarContent />
    </Suspense>
  );
}
