import React, { useEffect, useState } from "react";
import axios from "axios";
import { PageHeader } from "../../components/PageHeader";
import { Button } from "../../components/Button";
import { Input } from "../../components/Input";
import { Select } from "../../components/Select";
import { Textarea } from "../../components/Textarea";
import { Card } from "../../components/Card";
import { useParams } from "react-router-dom";

interface EditAppointmentPageProps {
  onBack: () => void;
  onSave: () => void;
}

interface Doctor {
  id: string;
  fullName: string;
  specialty: string;
}

interface AppointmentForm {
  id: string;
  doctorId: string;
  date: string;
  time: string;
  problem: string;
  medicalHistory: string;
  status: "SCHEDULED" | "COMPLETED" | "CANCELED";
}

export function EditAppointmentPage({ onBack, onSave }: EditAppointmentPageProps) {
  const { id } = useParams();

  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState<AppointmentForm>({
    id: "",
    doctorId: "",
    date: "",
    time: "",
    problem: "",
    medicalHistory: "",
    status: "SCHEDULED",
  });

  // =========================
  // Buscar Médicos
  // =========================
  const fetchDoctors = async () => {
    try {
      const response = await axios.get("http://localhost:8080/doctors");
      setDoctors(response.data);
    } catch (err) {
      console.error("Erro ao carregar médicos:", err);
      alert("Erro ao carregar lista de médicos.");
    }
  };

  // =========================
  // Buscar Consulta
  // =========================
  const fetchAppointment = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8080/appointments/${id}`
      );

      const ap = response.data;

      // O campo "reason" contém problema + histórico junto
      const [problemText, historyText] = ap.reason
        ? ap.reason.split("Histórico:")
        : ["", ""];

      setFormData({
        id: ap.id,
        doctorId: ap.doctor.id,
        date: ap.schedule.date,
        time: ap.schedule.startTime,
        problem: problemText.trim(),
        medicalHistory: historyText?.trim() || "",
        status: ap.status,
      });

    } catch (err) {
      console.error("Erro ao carregar consulta:", err);
      alert("Não foi possível carregar os dados da consulta.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
    fetchAppointment();
  }, [id]);

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setSaving(true);

      await axios.patch(`http://localhost:8080/appointments/${id}`, {
        doctorId: formData.doctorId,
        schedule: {
          date: formData.date,
          startTime: formData.time,
        },
        reason: `${formData.problem}\n\nHistórico: ${formData.medicalHistory}`,
        status: formData.status,
      });

      alert("Consulta atualizada com sucesso!");
      onSave();

    } catch (err) {
      console.error("Erro ao salvar consulta:", err);
      alert("Erro ao salvar alterações.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8 text-center text-gray-500">
        Carregando dados da consulta...
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <PageHeader title="Editar Consulta" onBack={onBack} />

        <Card padding="lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <Select
              label="Médico"
              value={formData.doctorId}
              onChange={(e) => updateField("doctorId", e.target.value)}
              options={doctors.map((d) => ({
                value: d.id,
                label: `${d.fullName} - ${d.specialty}`,
              }))}
              required
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Data"
                type="date"
                value={formData.date}
                onChange={(e) => updateField("date", e.target.value)}
                required
              />

              <Input
                label="Horário"
                type="time"
                value={formData.time}
                onChange={(e) => updateField("time", e.target.value)}
                required
              />
            </div>

            <Select
              label="Status"
              value={formData.status}
              onChange={(e) =>
                updateField("status", e.target.value as AppointmentForm["status"])
              }
              options={[
                { value: "SCHEDULED", label: "Agendada" },
                { value: "COMPLETED", label: "Realizada" },
                { value: "CANCELED", label: "Cancelada" },
              ]}
              required
            />

            <Textarea
              label="Descrição do Problema"
              rows={4}
              value={formData.problem}
              onChange={(e) => updateField("problem", e.target.value)}
              required
            />

            <Textarea
              label="Histórico Médico"
              rows={4}
              value={formData.medicalHistory}
              onChange={(e) => updateField("medicalHistory", e.target.value)}
            />

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <p className="text-sm text-amber-800">
                <strong>Atenção:</strong> Alterações na data e horário devem ser
                comunicadas ao paciente. Certifique-se de que o novo horário está
                disponível.
              </p>
            </div>

            <div className="flex gap-4 pt-4">
              <Button type="button" variant="outline" onClick={onBack} fullWidth>
                Cancelar
              </Button>

              <Button type="submit" fullWidth disabled={saving}>
                {saving ? "Salvando..." : "Salvar Alterações"}
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
