import React, { useEffect, useState } from "react";
import { Card } from "../components/Card";
import { Button } from "../components/Button";
import { Input } from "../components/Input";
import {
  Calendar,
  Users,
  Stethoscope,
  Clock,
  Search,
  Filter,
  Download,
  Edit2,
  Trash2,
  Plus,
} from "lucide-react";

export function DashboardPage({ onLogout, onNewAppointment }) {
  const [activeTab, setActiveTab] = useState("appointments");
  const [searchTerm, setSearchTerm] = useState("");

  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const token = localStorage.getItem("token");

  async function fetchData() {
    setLoading(true);
    
    try {
      const [aRes, pRes, dRes] = await Promise.all([
        fetch("http://localhost:3000/appointments"),
        fetch("http://localhost:3000/patients"),
        fetch("http://localhost:3000/doctors"),
      ]);

      const [aData, pData, dData] = await Promise.all([aRes.json(),pRes.json(),dRes.json(),]);
      setAppointments(aData);
      setPatients(pData);
      setDoctors(dData);
    } catch (err) {
      console.error("Erro ao carregar dados:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-lg">
        Carregando dados...
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-[var(--container-max-width)] mx-auto">
        
        {/* HEADER */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-[var(--color-primary)] mb-1">
              Olá, {user?.name || "Usuário"} 👋
            </h1>
            <p className="text-[var(--color-text-secondary)]">
              Bem-vindo ao painel administrativo.
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={onLogout}>Sair</Button>
            <Button icon={<Plus className="w-5 h-5" />} onClick={onNewAppointment}>
              Nova Consulta
            </Button>
          </div>
        </div>

        {/* CARDS DE STATUS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card padding="md" hover>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500">Consultas</p>
                <h3>{appointments.length}</h3>
              </div>
              <Calendar className="w-6 h-6 text-blue-500" />
            </div>
          </Card>

          <Card padding="md" hover>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500">Pacientes</p>
                <h3>{patients.length}</h3>
              </div>
              <Users className="w-6 h-6 text-green-500" />
            </div>
          </Card>

          <Card padding="md" hover>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500">Médicos</p>
                <h3>{doctors.length}</h3>
              </div>
              <Stethoscope className="w-6 h-6 text-purple-500" />
            </div>
          </Card>

          <Card padding="md" hover>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500">Tempo Médio</p>
                <h3>28 min</h3>
              </div>
              <Clock className="w-6 h-6 text-orange-500" />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
