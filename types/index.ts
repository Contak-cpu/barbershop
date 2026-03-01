export type UserRole = "client" | "barber" | "admin";

export type AppointmentStatus =
  | "pending"
  | "confirmed"
  | "completed"
  | "cancelled";

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number; // in minutes
  category: string;
  image?: string;
}

export interface Barber {
  id: string;
  name: string;
  bio: string;
  photo: string;
  specialty: string;
  rating: number;
  totalReviews: number;
  experience: number; // years
  workingHours: WorkingHours[];
  available: boolean;
}

export interface WorkingHours {
  dayOfWeek: number; // 0=Sunday, 6=Saturday
  startTime: string; // "09:00"
  endTime: string; // "18:00"
  isWorking: boolean;
}

export interface Appointment {
  id: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  barberId: string;
  barberName: string;
  serviceId: string;
  serviceName: string;
  servicePrice: number;
  serviceDuration: number;
  date: string; // "2025-01-15"
  time: string; // "10:00"
  status: AppointmentStatus;
  notes?: string;
  createdAt: string;
}

export interface BlockedSlot {
  id: string;
  barberId: string;
  date: string;
  startTime: string;
  endTime: string;
  reason: string;
}

export interface DashboardMetrics {
  todayAppointments: number;
  weekAppointments: number;
  monthAppointments: number;
  estimatedRevenue: number;
  weekRevenue: number;
  topBarber: string;
  topService: string;
  pendingAppointments: number;
}

export interface BookingStep {
  step: number;
  service: Service | null;
  barber: Barber | null;
  date: string | null;
  time: string | null;
  clientInfo: {
    name: string;
    email: string;
    phone: string;
    notes: string;
  };
}
