"use client";

// Root landing page — includes Navbar and Footer directly
import { motion, type Variants } from "framer-motion";
import Link from "next/link";
import { Scissors, Star, Clock, Shield, ChevronRight, Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MOCK_SERVICES, MOCK_BARBERS } from "@/lib/mock-data";
import { formatPrice, formatDuration } from "@/lib/utils";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

export default function HomePage() {
  const featuredServices = MOCK_SERVICES.slice(0, 3);
  const featuredBarbers = MOCK_BARBERS.slice(0, 3);

  return (
    <>
      <Navbar />
      <main className="overflow-hidden">
        {/* ======= HERO ======= */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#121212] to-[#0a0a0a]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(201,168,76,0.06)_0%,_transparent_70%)]" />
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/4 left-0 w-px h-1/2 bg-gradient-to-b from-transparent via-[#c9a84c]/20 to-transparent" />
            <div className="absolute top-1/4 right-0 w-px h-1/2 bg-gradient-to-b from-transparent via-[#c9a84c]/20 to-transparent" />
            <div className="absolute top-0 left-1/4 w-1/2 h-px bg-gradient-to-r from-transparent via-[#c9a84c]/20 to-transparent" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-[#c9a84c]/10 border border-[#c9a84c]/30 rounded-full px-4 py-1.5 text-sm text-[#c9a84c] font-medium mb-8"
            >
              <Scissors className="w-3.5 h-3.5" />
              Barbería Premium — Villa Carlos Paz
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-8xl font-extrabold leading-tight mb-6"
            >
              El Arte del{" "}
              <span className="text-gold-gradient block sm:inline">Buen Corte</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg sm:text-xl text-[#a09880] max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              Más de una década perfeccionando el estilo de los hombres de Córdoba.
              Maestros barberos, ambiente premium, resultados extraordinarios.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link href="/reservar">
                <Button variant="gold" size="lg" className="w-full sm:w-auto gap-2 text-base">
                  <Calendar className="w-5 h-5" />
                  Reservar Turno
                </Button>
              </Link>
              <Link href="/servicios">
                <Button variant="outline" size="lg" className="w-full sm:w-auto gap-2 text-base">
                  Ver Servicios
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="mt-20 grid grid-cols-3 gap-8 max-w-md mx-auto"
            >
              {[
                { value: "12+", label: "Años de experiencia" },
                { value: "5k+", label: "Clientes felices" },
                { value: "4.9", label: "Puntuación media" },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-[#c9a84c]">{stat.value}</div>
                  <div className="text-xs text-[#6b6b6b] mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 w-6 h-9 rounded-full border-2 border-white/20 flex items-start justify-center pt-2"
          >
            <div className="w-1 h-2 bg-[#c9a84c] rounded-full" />
          </motion.div>
        </section>

        {/* ======= FEATURES ======= */}
        <section className="py-24 bg-[#0d0d0d]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: <Star className="w-6 h-6" />, title: "Calidad Premium", desc: "Usamos solo los mejores productos de barbería de Europa y Argentina." },
                { icon: <Clock className="w-6 h-6" />, title: "Reserva Online 24/7", desc: "Elegí tu barbero, servicio y horario desde donde estés, cuando quieras." },
                { icon: <Shield className="w-6 h-6" />, title: "100% Garantizado", desc: "Si no quedás conforme, te hacemos el servicio nuevamente sin costo." },
              ].map((feat, i) => (
                <motion.div
                  key={i}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  className="premium-card rounded-xl p-7 text-center"
                >
                  <div className="w-14 h-14 bg-[#c9a84c]/10 border border-[#c9a84c]/20 rounded-xl flex items-center justify-center text-[#c9a84c] mx-auto mb-4">
                    {feat.icon}
                  </div>
                  <h3 className="text-lg font-bold text-[#f5f0e8] mb-2">{feat.title}</h3>
                  <p className="text-sm text-[#6b6b6b] leading-relaxed">{feat.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ======= SERVICES PREVIEW ======= */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <p className="text-[#c9a84c] text-sm font-semibold uppercase tracking-widest mb-3">Nuestros Servicios</p>
              <h2 className="text-4xl sm:text-5xl font-extrabold text-[#f5f0e8]">Servicios para Caballeros</h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              {featuredServices.map((service, i) => (
                <motion.div key={service.id} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                  <Card className="premium-card overflow-hidden group h-full">
                    <div className="relative h-48 overflow-hidden">
                      <img src={service.image} alt={service.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] to-transparent" />
                      <span className="absolute top-3 right-3 bg-[#c9a84c] text-black text-xs font-bold px-2.5 py-1 rounded-full">{service.category}</span>
                    </div>
                    <CardContent className="p-5">
                      <h3 className="text-lg font-bold text-[#f5f0e8] mb-1">{service.name}</h3>
                      <p className="text-sm text-[#6b6b6b] mb-4 line-clamp-2">{service.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-[#c9a84c] font-bold text-lg">{formatPrice(service.price)}</span>
                        <span className="text-xs text-[#6b6b6b] flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {formatDuration(service.duration)}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <div className="text-center">
              <Link href="/servicios">
                <Button variant="outline" size="lg" className="gap-2">
                  Ver todos los servicios <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* ======= BARBERS PREVIEW ======= */}
        <section className="py-24 bg-[#0d0d0d]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <p className="text-[#c9a84c] text-sm font-semibold uppercase tracking-widest mb-3">Nuestro Equipo</p>
              <h2 className="text-4xl sm:text-5xl font-extrabold text-[#f5f0e8]">Maestros Barberos</h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
              {featuredBarbers.map((barber, i) => (
                <motion.div key={barber.id} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                  <Card className="premium-card overflow-hidden text-center group">
                    <div className="relative pt-8 pb-4 px-6">
                      <div className="relative w-28 h-28 mx-auto mb-4">
                        <img src={barber.photo} alt={barber.name} className="w-28 h-28 rounded-full object-cover border-2 border-[#c9a84c]/40 group-hover:border-[#c9a84c] transition-colors" />
                        <div className="absolute -bottom-1 -right-1 bg-[#c9a84c] text-black text-xs font-bold w-7 h-7 rounded-full flex items-center justify-center">{barber.experience}y</div>
                      </div>
                      <h3 className="text-lg font-bold text-[#f5f0e8]">{barber.name}</h3>
                      <p className="text-sm text-[#c9a84c] mb-2">{barber.specialty}</p>
                      <div className="flex items-center justify-center gap-1 text-sm text-[#a09880] mb-3">
                        <Star className="w-4 h-4 fill-[#c9a84c] text-[#c9a84c]" />
                        <span className="font-medium text-[#f5f0e8]">{barber.rating}</span>
                        <span className="text-[#6b6b6b]">({barber.totalReviews} reseñas)</span>
                      </div>
                      <p className="text-sm text-[#6b6b6b] line-clamp-3 mb-5">{barber.bio}</p>
                      <Link href="/reservar">
                        <Button variant="gold" size="sm" className="w-full gap-1.5">
                          <Calendar className="w-3.5 h-3.5" />
                          Reservar con {barber.name.split(" ")[0]}
                        </Button>
                      </Link>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            <div className="text-center">
              <Link href="/barberos">
                <Button variant="outline" size="lg" className="gap-2">
                  Conocer al equipo <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* ======= CTA ======= */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#c9a84c]/5 via-transparent to-[#c9a84c]/5" />
          <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className="w-16 h-16 bg-[#c9a84c] rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Scissors className="w-8 h-8 text-black" />
              </div>
              <h2 className="text-4xl sm:text-5xl font-extrabold text-[#f5f0e8] mb-6">
                ¿Listo para el <span className="text-gold-gradient">cambio?</span>
              </h2>
              <p className="text-lg text-[#a09880] mb-10">
                Reservá tu turno en minutos. Sin llamadas, sin esperas. Elegí tu barbero favorito y el horario que más te convenga.
              </p>
              <Link href="/reservar">
                <Button variant="gold" size="lg" className="gap-2 text-base">
                  <Calendar className="w-5 h-5" />
                  Reservar Mi Turno Ahora
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
