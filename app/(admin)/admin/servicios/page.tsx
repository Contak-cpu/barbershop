"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Pencil, Trash2, X, Check, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MOCK_SERVICES } from "@/lib/mock-data";
import { formatPrice, formatDuration } from "@/lib/utils";
import { Service } from "@/types";

const CATEGORIES = ["Cortes", "Barba", "Combos", "Tratamientos"];

const emptyService: Omit<Service, "id"> = {
  name: "",
  description: "",
  price: 0,
  duration: 30,
  category: "Cortes",
};

export default function ServiciosAdminPage() {
  const [services, setServices] = useState<Service[]>(MOCK_SERVICES);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Omit<Service, "id">>(emptyService);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  const handleEdit = (service: Service) => {
    setEditingId(service.id);
    setFormData({
      name: service.name,
      description: service.description,
      price: service.price,
      duration: service.duration,
      category: service.category,
    });
    setShowForm(true);
  };

  const handleCreate = () => {
    setEditingId(null);
    setFormData(emptyService);
    setShowForm(true);
  };

  const handleSave = () => {
    if (!formData.name.trim()) return;
    if (editingId) {
      setServices((prev) =>
        prev.map((s) => s.id === editingId ? { ...s, ...formData } : s)
      );
    } else {
      setServices((prev) => [
        ...prev,
        { ...formData, id: `s${Date.now()}` },
      ]);
    }
    setShowForm(false);
  };

  const handleDelete = (id: string) => {
    setServices((prev) => prev.filter((s) => s.id !== id));
    setDeleteTarget(null);
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-extrabold text-[#f5f0e8]">Servicios</h1>
          <p className="text-[#a09880] mt-1">{services.length} servicios registrados</p>
        </div>
        <Button variant="gold" onClick={handleCreate} className="gap-2">
          <Plus className="w-4 h-4" />
          Nuevo servicio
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
                    {editingId ? "Editar Servicio" : "Nuevo Servicio"}
                  </CardTitle>
                  <button
                    onClick={() => setShowForm(false)}
                    className="text-[#6b6b6b] hover:text-[#f5f0e8] transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input
                    id="svc-name"
                    label="Nombre del servicio"
                    placeholder="Ej: Corte Clásico"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                  <Textarea
                    id="svc-desc"
                    label="Descripción"
                    placeholder="Describí el servicio..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      id="svc-price"
                      label="Precio (ARS)"
                      type="number"
                      placeholder="2500"
                      value={formData.price || ""}
                      onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    />
                    <Input
                      id="svc-duration"
                      label="Duración (min)"
                      type="number"
                      placeholder="30"
                      value={formData.duration || ""}
                      onChange={(e) => setFormData({ ...formData, duration: Number(e.target.value) })}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-[#c9a84c] block mb-1.5">
                      Categoría
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full rounded-lg border border-white/10 bg-[#2a2a2a] px-4 py-2.5 text-sm text-[#f5f0e8] outline-none focus:border-[#c9a84c]"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex gap-3 pt-2">
                    <Button variant="default" className="flex-1" onClick={() => setShowForm(false)}>
                      Cancelar
                    </Button>
                    <Button variant="gold" className="flex-1 gap-2" onClick={handleSave}>
                      <Check className="w-4 h-4" />
                      {editingId ? "Guardar cambios" : "Crear servicio"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {services.map((service, i) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="premium-card">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <span className="text-xs bg-[#c9a84c]/10 border border-[#c9a84c]/20 text-[#c9a84c] px-2 py-0.5 rounded-full">
                      {service.category}
                    </span>
                    <h3 className="text-base font-bold text-[#f5f0e8] mt-2">{service.name}</h3>
                  </div>
                  <div className="flex gap-1.5 shrink-0">
                    <button
                      onClick={() => handleEdit(service)}
                      className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/5 border border-white/10 text-[#a09880] hover:text-[#c9a84c] hover:border-[#c9a84c]/30 transition-all"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    {deleteTarget === service.id ? (
                      <div className="flex gap-1">
                        <button
                          onClick={() => handleDelete(service.id)}
                          className="w-8 h-8 flex items-center justify-center rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setDeleteTarget(null)}
                          className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/5 border border-white/10 text-[#a09880]"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setDeleteTarget(service.id)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/5 border border-white/10 text-[#a09880] hover:text-red-400 hover:border-red-400/30 transition-all"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                <p className="text-sm text-[#6b6b6b] mb-4 line-clamp-2">{service.description}</p>

                <div className="flex items-center justify-between">
                  <span className="text-xl font-extrabold text-[#c9a84c]">
                    {formatPrice(service.price)}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-[#6b6b6b] bg-white/5 px-2.5 py-1 rounded-full">
                    <Clock className="w-3 h-3" />
                    {formatDuration(service.duration)}
                  </span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
