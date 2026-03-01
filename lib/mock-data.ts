import { Service, Barber, Appointment, BlockedSlot, DashboardMetrics } from "@/types";

export const MOCK_SERVICES: Service[] = [
  {
    id: "s1",
    name: "Corte Clásico",
    description: "Corte tradicional con tijera y máquina. Incluye lavado y peinado final.",
    price: 2500,
    duration: 30,
    category: "Cortes",
    image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=400&h=300&fit=crop",
  },
  {
    id: "s2",
    name: "Corte + Barba",
    description: "Combo completo: corte de cabello y arreglo de barba con navaja.",
    price: 3800,
    duration: 50,
    category: "Combos",
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&h=300&fit=crop",
  },
  {
    id: "s3",
    name: "Arreglo de Barba",
    description: "Perfilado y arreglo de barba con navaja recta, toalla caliente y aceites.",
    price: 1800,
    duration: 25,
    category: "Barba",
    image: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=400&h=300&fit=crop",
  },
  {
    id: "s4",
    name: "Fade + Diseño",
    description: "Fade degradado con diseño personalizado. Arte en tu cabello.",
    price: 3200,
    duration: 45,
    category: "Cortes",
    image: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400&h=300&fit=crop",
  },
  {
    id: "s5",
    name: "Tratamiento Capilar",
    description: "Hidratación profunda y tratamiento para cabello dañado o reseco.",
    price: 2200,
    duration: 40,
    category: "Tratamientos",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=300&fit=crop",
  },
  {
    id: "s6",
    name: "Kids Cut",
    description: "Corte especial para los más chicos. Paciencia y diversión garantizada.",
    price: 1500,
    duration: 25,
    category: "Cortes",
    image: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=400&h=300&fit=crop",
  },
];

export const MOCK_BARBERS: Barber[] = [
  {
    id: "b1",
    name: "Marcos Rodríguez",
    bio: "Maestro barbero con 12 años de experiencia. Especialista en fades y diseños geométricos. Estudié en Buenos Aires y perfeccioné mi técnica en Madrid.",
    photo: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=400&h=400&fit=crop&crop=face",
    specialty: "Fades & Diseños",
    rating: 4.9,
    totalReviews: 312,
    experience: 12,
    available: true,
    workingHours: [
      { dayOfWeek: 1, startTime: "09:00", endTime: "19:00", isWorking: true },
      { dayOfWeek: 2, startTime: "09:00", endTime: "19:00", isWorking: true },
      { dayOfWeek: 3, startTime: "09:00", endTime: "19:00", isWorking: true },
      { dayOfWeek: 4, startTime: "09:00", endTime: "19:00", isWorking: true },
      { dayOfWeek: 5, startTime: "09:00", endTime: "18:00", isWorking: true },
      { dayOfWeek: 6, startTime: "09:00", endTime: "14:00", isWorking: true },
      { dayOfWeek: 0, startTime: "09:00", endTime: "14:00", isWorking: false },
    ],
  },
  {
    id: "b2",
    name: "Lucas Fernández",
    bio: "Barbero clásico apasionado por la tradición italiana. Si buscás un corte elegante y atemporal, yo soy tu hombre. 8 años transformando caballeros.",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face",
    specialty: "Cortes Clásicos",
    rating: 4.8,
    totalReviews: 287,
    experience: 8,
    available: true,
    workingHours: [
      { dayOfWeek: 1, startTime: "10:00", endTime: "20:00", isWorking: true },
      { dayOfWeek: 2, startTime: "10:00", endTime: "20:00", isWorking: true },
      { dayOfWeek: 3, startTime: "10:00", endTime: "20:00", isWorking: true },
      { dayOfWeek: 4, startTime: "10:00", endTime: "20:00", isWorking: true },
      { dayOfWeek: 5, startTime: "10:00", endTime: "18:00", isWorking: true },
      { dayOfWeek: 6, startTime: "10:00", endTime: "15:00", isWorking: true },
      { dayOfWeek: 0, startTime: "09:00", endTime: "14:00", isWorking: false },
    ],
  },
  {
    id: "b3",
    name: "Sebastián Torres",
    bio: "El más joven del equipo pero con toda la energía y técnica moderna. Especialista en estilos urbanos y cortes de tendencia. ¡Vení a reinventarte!",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
    specialty: "Estilos Urbanos",
    rating: 4.7,
    totalReviews: 198,
    experience: 4,
    available: true,
    workingHours: [
      { dayOfWeek: 1, startTime: "09:00", endTime: "18:00", isWorking: true },
      { dayOfWeek: 2, startTime: "09:00", endTime: "18:00", isWorking: true },
      { dayOfWeek: 3, startTime: "09:00", endTime: "18:00", isWorking: false },
      { dayOfWeek: 4, startTime: "09:00", endTime: "18:00", isWorking: true },
      { dayOfWeek: 5, startTime: "09:00", endTime: "18:00", isWorking: true },
      { dayOfWeek: 6, startTime: "10:00", endTime: "16:00", isWorking: true },
      { dayOfWeek: 0, startTime: "09:00", endTime: "14:00", isWorking: false },
    ],
  },
];

// Generate appointments for today and surrounding days
const today = new Date();
const formatDate = (d: Date) => d.toISOString().split("T")[0];

const addDays = (d: Date, days: number) => {
  const result = new Date(d);
  result.setDate(result.getDate() + days);
  return result;
};

export const MOCK_APPOINTMENTS: Appointment[] = [
  // Today's appointments
  {
    id: "a1",
    clientName: "Juan Pérez",
    clientEmail: "juan@email.com",
    clientPhone: "+54 9 351 123-4567",
    barberId: "b1",
    barberName: "Marcos Rodríguez",
    serviceId: "s1",
    serviceName: "Corte Clásico",
    servicePrice: 2500,
    serviceDuration: 30,
    date: formatDate(today),
    time: "09:00",
    status: "confirmed",
    createdAt: formatDate(addDays(today, -3)),
  },
  {
    id: "a2",
    clientName: "Carlos Gómez",
    clientEmail: "carlos@email.com",
    clientPhone: "+54 9 351 234-5678",
    barberId: "b1",
    barberName: "Marcos Rodríguez",
    serviceId: "s2",
    serviceName: "Corte + Barba",
    servicePrice: 3800,
    serviceDuration: 50,
    date: formatDate(today),
    time: "10:00",
    status: "completed",
    createdAt: formatDate(addDays(today, -2)),
  },
  {
    id: "a3",
    clientName: "Agustín López",
    clientEmail: "agustin@email.com",
    clientPhone: "+54 9 351 345-6789",
    barberId: "b2",
    barberName: "Lucas Fernández",
    serviceId: "s3",
    serviceName: "Arreglo de Barba",
    servicePrice: 1800,
    serviceDuration: 25,
    date: formatDate(today),
    time: "11:00",
    status: "pending",
    createdAt: formatDate(addDays(today, -1)),
  },
  {
    id: "a4",
    clientName: "Diego Martínez",
    clientEmail: "diego@email.com",
    clientPhone: "+54 9 351 456-7890",
    barberId: "b2",
    barberName: "Lucas Fernández",
    serviceId: "s4",
    serviceName: "Fade + Diseño",
    servicePrice: 3200,
    serviceDuration: 45,
    date: formatDate(today),
    time: "14:00",
    status: "confirmed",
    createdAt: formatDate(addDays(today, -1)),
  },
  {
    id: "a5",
    clientName: "Franco Sosa",
    clientEmail: "franco@email.com",
    clientPhone: "+54 9 351 567-8901",
    barberId: "b3",
    barberName: "Sebastián Torres",
    serviceId: "s1",
    serviceName: "Corte Clásico",
    servicePrice: 2500,
    serviceDuration: 30,
    date: formatDate(today),
    time: "15:30",
    status: "confirmed",
    createdAt: formatDate(today),
  },
  // Yesterday's appointments
  {
    id: "a6",
    clientName: "Rodrigo Villa",
    clientEmail: "rodrigo@email.com",
    clientPhone: "+54 9 351 678-9012",
    barberId: "b1",
    barberName: "Marcos Rodríguez",
    serviceId: "s2",
    serviceName: "Corte + Barba",
    servicePrice: 3800,
    serviceDuration: 50,
    date: formatDate(addDays(today, -1)),
    time: "10:30",
    status: "completed",
    createdAt: formatDate(addDays(today, -5)),
  },
  {
    id: "a7",
    clientName: "Mateo Ruiz",
    clientEmail: "mateo@email.com",
    clientPhone: "+54 9 351 789-0123",
    barberId: "b3",
    barberName: "Sebastián Torres",
    serviceId: "s4",
    serviceName: "Fade + Diseño",
    servicePrice: 3200,
    serviceDuration: 45,
    date: formatDate(addDays(today, -1)),
    time: "13:00",
    status: "completed",
    createdAt: formatDate(addDays(today, -4)),
  },
  // Tomorrow's appointments
  {
    id: "a8",
    clientName: "Nicolás Herrera",
    clientEmail: "nicolas@email.com",
    clientPhone: "+54 9 351 890-1234",
    barberId: "b1",
    barberName: "Marcos Rodríguez",
    serviceId: "s4",
    serviceName: "Fade + Diseño",
    servicePrice: 3200,
    serviceDuration: 45,
    date: formatDate(addDays(today, 1)),
    time: "09:30",
    status: "confirmed",
    createdAt: formatDate(today),
  },
  {
    id: "a9",
    clientName: "Pablo Castro",
    clientEmail: "pablo@email.com",
    clientPhone: "+54 9 351 901-2345",
    barberId: "b2",
    barberName: "Lucas Fernández",
    serviceId: "s1",
    serviceName: "Corte Clásico",
    servicePrice: 2500,
    serviceDuration: 30,
    date: formatDate(addDays(today, 1)),
    time: "11:30",
    status: "pending",
    createdAt: formatDate(today),
  },
  // Cancelled appointment
  {
    id: "a10",
    clientName: "Tomás Acosta",
    clientEmail: "tomas@email.com",
    clientPhone: "+54 9 351 012-3456",
    barberId: "b3",
    barberName: "Sebastián Torres",
    serviceId: "s2",
    serviceName: "Corte + Barba",
    servicePrice: 3800,
    serviceDuration: 50,
    date: formatDate(addDays(today, 2)),
    time: "16:00",
    status: "cancelled",
    createdAt: formatDate(addDays(today, -2)),
  },
];

export const MOCK_BLOCKED_SLOTS: BlockedSlot[] = [
  {
    id: "bl1",
    barberId: "b1",
    date: formatDate(addDays(today, 3)),
    startTime: "14:00",
    endTime: "18:00",
    reason: "Capacitación",
  },
  {
    id: "bl2",
    barberId: "b3",
    date: formatDate(today),
    startTime: "12:00",
    endTime: "13:30",
    reason: "Almuerzo / Descanso",
  },
];

export const MOCK_DASHBOARD_METRICS: DashboardMetrics = {
  todayAppointments: 5,
  weekAppointments: 28,
  monthAppointments: 112,
  estimatedRevenue: 14800,
  weekRevenue: 89400,
  topBarber: "Marcos Rodríguez",
  topService: "Corte + Barba",
  pendingAppointments: 2,
};

export const WORKING_HOURS_CONFIG = {
  openTime: "09:00",
  closeTime: "19:00",
  slotInterval: 30, // minutes
  daysOpen: [1, 2, 3, 4, 5, 6], // Monday to Saturday
};

// Utility to get available time slots
export function getAvailableSlots(
  barberId: string,
  date: string,
  serviceDuration: number
): string[] {
  const barber = MOCK_BARBERS.find((b) => b.id === barberId);
  if (!barber) return [];

  const dateObj = new Date(date + "T00:00:00");
  const dayOfWeek = dateObj.getDay();
  const workingDay = barber.workingHours.find((wh) => wh.dayOfWeek === dayOfWeek);

  if (!workingDay || !workingDay.isWorking) return [];

  const slots: string[] = [];
  const [startH, startM] = workingDay.startTime.split(":").map(Number);
  const [endH, endM] = workingDay.endTime.split(":").map(Number);

  let currentMinutes = startH * 60 + startM;
  const endMinutes = endH * 60 + endM;

  while (currentMinutes + serviceDuration <= endMinutes) {
    const hours = Math.floor(currentMinutes / 60);
    const mins = currentMinutes % 60;
    const timeStr = `${hours.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}`;

    // Check if slot is blocked by appointment
    const isBooked = MOCK_APPOINTMENTS.some(
      (apt) =>
        apt.barberId === barberId &&
        apt.date === date &&
        apt.status !== "cancelled" &&
        apt.time === timeStr
    );

    // Check blocked slots
    const isBlocked = MOCK_BLOCKED_SLOTS.some(
      (bs) =>
        bs.barberId === barberId &&
        bs.date === date &&
        currentMinutes >= timeToMinutes(bs.startTime) &&
        currentMinutes < timeToMinutes(bs.endTime)
    );

    if (!isBooked && !isBlocked) {
      slots.push(timeStr);
    }

    currentMinutes += 30;
  }

  return slots;
}

function timeToMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

// Mock client appointments (for logged-in client view)
export const MY_MOCK_APPOINTMENTS: Appointment[] = MOCK_APPOINTMENTS.filter(
  (apt) => apt.clientEmail === "juan@email.com"
);
