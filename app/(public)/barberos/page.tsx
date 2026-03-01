"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Star, Calendar, Scissors, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MOCK_BARBERS } from "@/lib/mock-data";

const dayNames = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

export default function BarberosPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <p className="text-[#c9a84c] text-sm font-semibold uppercase tracking-widest mb-3">
            Nuestro Equipo
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#f5f0e8] mb-4">
            Maestros Barberos
          </h1>
          <p className="text-lg text-[#a09880] max-w-2xl mx-auto">
            Cada uno de nuestros barberos es un artista. Apasionados por su oficio, expertos en su técnica.
          </p>
        </motion.div>

        {/* Barbers Grid */}
        <div className="space-y-8">
          {MOCK_BARBERS.map((barber, i) => (
            <motion.div
              key={barber.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
            >
              <Card className="premium-card overflow-hidden">
                <CardContent className="p-0">
                  <div className="flex flex-col lg:flex-row">
                    {/* Photo */}
                    <div className="relative w-full lg:w-72 h-64 lg:h-auto shrink-0">
                      <img
                        src={barber.photo}
                        alt={barber.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#1a1a1a] hidden lg:block" />
                      <div className="absolute bottom-4 left-4">
                        {barber.available ? (
                          <Badge variant="green">Disponible hoy</Badge>
                        ) : (
                          <Badge variant="red">No disponible</Badge>
                        )}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-6 lg:p-8">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                        <div>
                          <h2 className="text-2xl font-bold text-[#f5f0e8]">{barber.name}</h2>
                          <div className="flex items-center gap-2 mt-1">
                            <Scissors className="w-4 h-4 text-[#c9a84c]" />
                            <span className="text-[#c9a84c] font-medium">{barber.specialty}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-center">
                            <div className="flex items-center gap-1">
                              <Star className="w-5 h-5 fill-[#c9a84c] text-[#c9a84c]" />
                              <span className="text-xl font-bold text-[#f5f0e8]">{barber.rating}</span>
                            </div>
                            <p className="text-xs text-[#6b6b6b]">{barber.totalReviews} reseñas</p>
                          </div>
                          <div className="text-center">
                            <div className="flex items-center gap-1">
                              <Award className="w-5 h-5 text-[#c9a84c]" />
                              <span className="text-xl font-bold text-[#f5f0e8]">{barber.experience}</span>
                            </div>
                            <p className="text-xs text-[#6b6b6b]">años exp.</p>
                          </div>
                        </div>
                      </div>

                      <p className="text-[#a09880] mb-6 leading-relaxed">{barber.bio}</p>

                      {/* Working Hours */}
                      <div className="mb-6">
                        <p className="text-xs text-[#c9a84c] font-semibold uppercase tracking-wider mb-3">
                          Horarios de trabajo
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {barber.workingHours.map((wh) => (
                            <div
                              key={wh.dayOfWeek}
                              className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                                wh.isWorking
                                  ? "bg-[#c9a84c]/10 border border-[#c9a84c]/30 text-[#c9a84c]"
                                  : "bg-white/5 border border-white/10 text-[#4a4a4a]"
                              }`}
                            >
                              {dayNames[wh.dayOfWeek]}
                              {wh.isWorking && (
                                <span className="ml-1 text-[#a09880]">
                                  {wh.startTime}–{wh.endTime}
                                </span>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      <Link href={`/reservar?barberId=${barber.id}`}>
                        <Button variant="gold" className="gap-2">
                          <Calendar className="w-4 h-4" />
                          Reservar con {barber.name.split(" ")[0]}
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
