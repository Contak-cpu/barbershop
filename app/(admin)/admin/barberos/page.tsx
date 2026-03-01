"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Pencil, Trash2, X, Check, Star, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { MOCK_BARBERS } from "@/lib/mock-data";
import { Barber } from "@/types";

const DAY_NAMES = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

const defaultWorkingHours = DAY_NAMES.map((_, i) => ({
  dayOfWeek: i,
  startTime: "09:00",
  endTime: "18:00",
  isWorking: i !== 0,
}));

export default function BarberosAdminPage() {
  const [barbers, setBarbers] = useState<Barber[]>(MOCK_BARBERS);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    bio: "",
    photo: "",
    specialty: "",
    experience: 1,
  });

  const handleEdit = (barber: Barber) => {
    setEditingId(barber.id);
    setFormData({
      name: barber.name,
      bio: barber.bio,
      photo: barber.photo,
      specialty: barber.specialty,
      experience: barber.experience,
    });
    setShowForm(true);
  };

  const handleCreate = () => {
    setEditingId(null);
    setFormData({ name: "", bio: "", photo: "", specialty: "", experience: 1 });
    setShowForm(true);
  };

  const handleSave = () => {
    if (!formData.name.trim()) return;
    if (editingId) {
      setBarbers((prev) =>
        prev.map((b) => b.id === editingId ? { ...b, ...formData } : b)
      );
    } else {
      const newBarber: Barber = {
        id: `b${Date.now()}`,
        ...formData,
        rating: 5.0,
        totalReviews: 0,
        available: true,
        photo: formData.photo || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
        workingHours: defaultWorkingHours,
      };
      setBarbers((prev) => [...prev, newBarber]);
    }
    setShowForm(false);
  };

  const handleDelete = (id: string) => {
    setBarbers((prev) => prev.filter((b) => b.id !== id));
    setDeleteTarget(null);
  };

  const toggleAvailable = (id: string) => {
    setBarbers((prev) =>
      prev.map((b) => b.id === id ? { ...b, available: !b.available } : b)
    );
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-extrabold text-[#f5f0e8]">Barberos</h1>
          <p className="text-[#a09880] mt-1">{barbers.length} barberos en el equipo</p>
        </div>
        <Button variant="gold" onClick={handleCreate} className="gap-2">
          <Plus className="w-4 h-4" />
          Agregar barbero
        </Button>
      </div>

      {/* Form Modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-md"
            >
              <Card className="premium-card">
                <CardHeader className="flex flex-row items-center justify-between pb-4">
                  <CardTitle className="text-lg">
                    {editingId ? "Editar Barbero" : "Nuevo Barbero"}
                  </CardTitle>
                  <button onClick={() => setShowForm(false)} className="text-[#6b6b6b] hover:text-[#f5f0e8]">
                    <X className="w-5 h-5" />
                  </button>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input
                    id="b-name"
                    label="Nombre completo"
                    placeholder="Juan García"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                  <Input
                    id="b-specialty"
                    label="Especialidad"
                    placeholder="Ej: Fades & Diseños"
                    value={formData.specialty}
                    onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                  />
                  <Input
                    id="b-exp"
                    label="Años de experiencia"
                    type="number"
                    placeholder="5"
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: Number(e.target.value) })}
                  />
                  <Input
                    id="b-photo"
                    label="URL de foto (opcional)"
                    placeholder="https://..."
                    value={formData.photo}
                    onChange={(e) => setFormData({ ...formData, photo: e.target.value })}
                  />
                  <Textarea
                    id="b-bio"
                    label="Bio"
                    placeholder="Contá sobre el barbero..."
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    rows={3}
                  />
                  <div className="flex gap-3 pt-2">
                    <Button variant="default" className="flex-1" onClick={() => setShowForm(false)}>
                      Cancelar
                    </Button>
                    <Button variant="gold" className="flex-1 gap-2" onClick={handleSave}>
                      <Check className="w-4 h-4" />
                      {editingId ? "Guardar" : "Agregar"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Barbers List */}
      <div className="space-y-4">
        {barbers.map((barber, i) => (
          <motion.div
            key={barber.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <Card className="premium-card">
              <CardContent className="p-5">
                <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                  <div className="relative shrink-0">
                    <img
                      src={barber.photo}
                      alt={barber.name}
                      className="w-16 h-16 rounded-full object-cover border-2 border-[#c9a84c]/30"
                    />
                    <div
                      className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-[#0a0a0a] ${
                        barber.available ? "bg-green-400" : "bg-red-400"
                      }`}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="font-bold text-[#f5f0e8]">{barber.name}</h3>
                      <Badge variant={barber.available ? "green" : "red"}>
                        {barber.available ? "Disponible" : "No disponible"}
                      </Badge>
                    </div>
                    <p className="text-sm text-[#c9a84c] mb-1">{barber.specialty}</p>
                    <div className="flex items-center gap-4 text-xs text-[#6b6b6b]">
                      <span className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-[#c9a84c] text-[#c9a84c]" />
                        {barber.rating} ({barber.totalReviews})
                      </span>
                      <span className="flex items-center gap-1">
                        <Award className="w-3 h-3 text-[#c9a84c]" />
                        {barber.experience} años
                      </span>
                    </div>
                    <p className="text-xs text-[#6b6b6b] mt-1.5 line-clamp-1">{barber.bio}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => toggleAvailable(barber.id)}
                      className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
                        barber.available
                          ? "border-red-400/30 text-red-400 hover:bg-red-400/10"
                          : "border-green-400/30 text-green-400 hover:bg-green-400/10"
                      }`}
                    >
                      {barber.available ? "Marcar ausente" : "Marcar disponible"}
                    </button>
                    <button
                      onClick={() => handleEdit(barber)}
                      className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/5 border border-white/10 text-[#a09880] hover:text-[#c9a84c] hover:border-[#c9a84c]/30 transition-all"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    {deleteTarget === barber.id ? (
                      <>
                        <button
                          onClick={() => handleDelete(barber.id)}
                          className="w-8 h-8 flex items-center justify-center rounded-lg bg-red-500/10 border border-red-500/30 text-red-400"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setDeleteTarget(null)}
                          className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/5 border border-white/10 text-[#a09880]"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => setDeleteTarget(barber.id)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/5 border border-white/10 text-[#a09880] hover:text-red-400 hover:border-red-400/30 transition-all"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
