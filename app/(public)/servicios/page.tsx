"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Clock, ChevronRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MOCK_SERVICES } from "@/lib/mock-data";
import { formatPrice, formatDuration } from "@/lib/utils";

const categories = ["Todos", "Cortes", "Barba", "Combos", "Tratamientos"];

export default function ServiciosPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todos");

  const filtered = MOCK_SERVICES.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === "Todos" || s.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <p className="text-[#c9a84c] text-sm font-semibold uppercase tracking-widest mb-3">
            Lo que ofrecemos
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#f5f0e8] mb-4">
            Nuestros Servicios
          </h1>
          <p className="text-lg text-[#a09880] max-w-xl mx-auto">
            Desde el corte más clásico hasta el diseño más elaborado. Tenemos todo lo que necesitás.
          </p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-10">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b6b6b]" />
            <input
              type="text"
              placeholder="Buscar servicio..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-[#1a1a1a] pl-9 pr-4 py-2.5 text-sm text-[#f5f0e8] placeholder-[#6b6b6b] outline-none focus:border-[#c9a84c] transition-colors"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedCategory === cat
                    ? "bg-[#c9a84c] text-black"
                    : "bg-[#1a1a1a] text-[#a09880] border border-white/10 hover:border-[#c9a84c]/40 hover:text-[#f5f0e8]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className="premium-card overflow-hidden h-full flex flex-col group">
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a]/90 to-transparent" />
                  <span className="absolute top-3 right-3 bg-[#c9a84c] text-black text-xs font-bold px-3 py-1 rounded-full">
                    {service.category}
                  </span>
                </div>

                <CardContent className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-[#f5f0e8] mb-2">{service.name}</h3>
                  <p className="text-sm text-[#6b6b6b] mb-4 flex-1">{service.description}</p>

                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-[#c9a84c]">
                      {formatPrice(service.price)}
                    </span>
                    <span className="flex items-center gap-1.5 text-sm text-[#a09880] bg-white/5 px-3 py-1.5 rounded-full">
                      <Clock className="w-3.5 h-3.5" />
                      {formatDuration(service.duration)}
                    </span>
                  </div>

                  <Link href={`/reservar?serviceId=${service.id}`} className="w-full">
                    <Button variant="gold" className="w-full gap-2">
                      Reservar este servicio
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-[#6b6b6b]">
            <p className="text-lg">No encontramos servicios con esa búsqueda.</p>
            <button
              onClick={() => { setSearch(""); setSelectedCategory("Todos"); }}
              className="text-[#c9a84c] hover:underline mt-2 text-sm"
            >
              Limpiar filtros
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
