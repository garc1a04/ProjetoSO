import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { 
  Users, 
  Calendar, // Ícone genérico
  Clock, 
  Stethoscope, 
  LogOut,
  TrendingUp,
  UserCheck,
  CalendarCheck,
  FileDown // Ícone para o botão de exportar
} from 'lucide-react';

interface AdminDashboardPageProps {
  onManageDoctors: () => void;
  onManageSchedules: () => void;
  onManageAppointments: () => void;
  onManagePatients: () => void;
  onLogout: () => void;
}

export function AdminDashboardPage({
  onManageDoctors,
  onManageSchedules,
  onManageAppointments,
  onManagePatients,
  onLogout,
}: AdminDashboardPageProps) {
  
  const navigate = useNavigate();
  
  // Estado para armazenar os números do painel
  const [stats, setStats] = useState({
    totalDoctors: 0,
    totalPatients: 0,
    appointmentsToday: 0,
    occupancyRate: 0
  });

  const [reportData, setReportData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false); // Loading do botão exportar

  useEffect(() => {
    const adminStorage = localStorage.getItem('user_admin');
    if (!adminStorage) {
      navigate('/admin/login'); 
      return;
    }

    async function fetchDashboardData() {
      try {
        const [doctorsRes, patientsRes, appointmentsRes, schedulesRes] = await Promise.all([
            axios.get('http://localhost:8080/doctors'),
            axios.get('http://localhost:8080/patients'),
            axios.get('http://localhost:8080/appointments/all'),
            axios.get('http://localhost:8080/schedules/all')
        ]);
        
        const doctors = doctorsRes.data;
        const patients = patientsRes.data;
        const appointments = appointmentsRes.data;
        const schedules = schedulesRes.data;


        setReportData(appointments);

        const today = new Date().toISOString().split('T')[0];
        
        const todayAppointments = appointments.filter((appt: any) => {
            const apptDate = appt.schedule.date ? (appt.schedule.date.includes('T') ? appt.schedule.date.split('T')[0] : appt.schedule.date) : '';

            console.log(apptDate)
            return apptDate === today;
        });


        const todaySchedules = schedules.filter((sch: any) => {
            const schDate = sch.date ? (sch.date.includes('T') ? sch.date.split('T')[0] : sch.date) : '';
            return schDate === today;
        });

        const totalSlotsToday = todaySchedules.length;
        const bookedSlotsToday = todaySchedules.filter((s: any) => s.isBooked).length;

        const occupancy = totalSlotsToday > 0 
          ? Math.round((bookedSlotsToday / totalSlotsToday) * 100) 
          : 0;

        setStats({
          totalDoctors: doctors.length,
          totalPatients: patients.length,
          appointmentsToday: todayAppointments.length,
          occupancyRate: occupancy
        });

      } catch (error) {
        console.error("Erro ao carregar dashboard:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchDashboardData();
  }, [navigate]);


  const handleExport = async () => {
    if (reportData.length === 0) {
      alert("Não há dados para exportar.");
      return;
    }

    setExporting(true);
    try {
      const cleanData = reportData.map(item => ({
        ID: item.id,
        Data: item.schedule?.date,
        Paciente: item.patient?.fullName || 'N/A',
        Medico: item.doctor?.fullName || 'N/A',
        Status: item.status
      }));


      console.log(cleanData)
      const response = await axios.post('http://localhost:8080/reports/appointments', {
        data: cleanData
      });

      const { fileName } = response.data;

      setTimeout(() => {
        const downloadUrl = `http://localhost:8080/reports/download/${fileName}`;
        window.open(downloadUrl, '_blank');
        setExporting(false);
      }, 2000); 

    } catch (error) {
      console.error('Erro ao exportar:', error);
      alert('Erro ao solicitar relatório. Verifique se o Redis está rodando.');
      setExporting(false);
    }
  };

  return (
    <div className="min-h-screen py-8 px-4 bg-[var(--color-background)]">
      <div className="max-w-[var(--container-max-width)] mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-[var(--color-text-primary)] mb-2">Painel Administrativo</h1>
            <p className="text-[var(--color-text-secondary)]">
              {loading ? 'Carregando dados...' : 'Visão geral do sistema em tempo real'}
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={onLogout}>
              <LogOut className="w-5 h-5 mr-2" />
              Sair
            </Button>

            <Button 
              variant="outline" 
              onClick={handleExport} 
              disabled={exporting || loading}
            >
                <FileDown className="w-5 h-5 mr-2" />
                {exporting ? 'Gerando...' : 'Exportar Relatório'}
            </Button>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card padding="md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[var(--color-text-secondary)] mb-1">Total de Médicos</p>
                <p className="text-3xl text-[var(--color-text-primary)]">
                  {loading ? '...' : stats.totalDoctors}
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Stethoscope className="w-6 h-6 text-[var(--color-primary)]" />
              </div>
            </div>
          </Card>

          <Card padding="md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[var(--color-text-secondary)] mb-1">Pacientes Cadastrados</p>
                <p className="text-3xl text-[var(--color-text-primary)]">
                  {loading ? '...' : stats.totalPatients}
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <UserCheck className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </Card>

          <Card padding="md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[var(--color-text-secondary)] mb-1">Consultas Hoje</p>
                <p className="text-3xl text-[var(--color-text-primary)]">
                  {loading ? '...' : stats.appointmentsToday}
                </p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <CalendarCheck className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </Card>

          <Card padding="md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[var(--color-text-secondary)] mb-1">Taxa de Ocupação (Hoje)</p>
                <p className="text-3xl text-[var(--color-text-primary)]">
                  {loading ? '...' : `${stats.occupancyRate}%`}
                </p>
              </div>
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-amber-600" />
              </div>
            </div>
          </Card>
        </div>

        {/* Management Modules */}
        <div className="mb-6">
          <h2 className="text-[var(--color-text-primary)] mb-4">Módulos de Gerenciamento</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Gerenciar Médicos */}
          <Card padding="lg" hover onClick={onManageDoctors} className="cursor-pointer">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Stethoscope className="w-7 h-7 text-[var(--color-primary)]" />
              </div>
              <div className="flex-1">
                <h3 className="text-[var(--color-text-primary)] mb-2">Gerenciar Médicos</h3>
                <p className="text-[var(--color-text-secondary)] text-sm mb-4">
                  Adicione, edite ou remova médicos do sistema. Gerencie especialidades, CRM e informações de contato.
                </p>
                <div className="inline-flex items-center gap-2 text-[var(--color-primary)] text-sm font-medium">
                  <span>Acessar módulo</span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </div>
          </Card>

          {/* Gerenciar Horários */}
          <Card padding="lg" hover onClick={onManageSchedules} className="cursor-pointer">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Clock className="w-7 h-7 text-green-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-[var(--color-text-primary)] mb-2">Gerenciar Horários</h3>
                <p className="text-[var(--color-text-secondary)] text-sm mb-4">
                  Configure a disponibilidade de horários para cada médico. Defina intervalos e dias de atendimento.
                </p>
                <div className="inline-flex items-center gap-2 text-green-600 text-sm font-medium">
                  <span>Acessar módulo</span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </div>
          </Card>

          {/* Gerenciar Consultas */}
          <Card padding="lg" hover onClick={onManageAppointments} className="cursor-pointer">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Calendar className="w-7 h-7 text-purple-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-[var(--color-text-primary)] mb-2">Gerenciar Consultas</h3>
                <p className="text-[var(--color-text-secondary)] text-sm mb-4">
                  Visualize, edite e cancele consultas. Filtre por médico, data ou paciente para facilitar a gestão.
                </p>
                <div className="inline-flex items-center gap-2 text-purple-600 text-sm font-medium">
                  <span>Acessar módulo</span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </div>
          </Card>

          {/* Gerenciar Pacientes */}
          <Card padding="lg" hover onClick={onManagePatients} className="cursor-pointer">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Users className="w-7 h-7 text-amber-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-[var(--color-text-primary)] mb-2">Gerenciar Pacientes</h3>
                <p className="text-[var(--color-text-secondary)] text-sm mb-4">
                  Gerencie o cadastro de pacientes. Visualize histórico, dados pessoais e consultas realizadas.
                </p>
                <div className="inline-flex items-center gap-2 text-amber-600 text-sm font-medium">
                  <span>Acessar módulo</span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}