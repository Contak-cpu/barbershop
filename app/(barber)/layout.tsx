import { BarberSidebar } from "@/components/barber/sidebar";

export default function BarberLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <BarberSidebar />
      <main className="flex-1 bg-[#0a0a0a] overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
