import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Button } from '../components/Button';
import { Card } from '../components/Card';   
import { 
  Calendar, Clock, Plus, CheckCircle2, XCircle, 
  Phone, Mail, Edit3, ArrowRight, MapPin, 
  CalendarDays, Activity 
} from 'lucide-react';

interface UserHomePageProps {
  onNewAppointment: () => void;
  onLogout: () => void;
  onEditProfile: () => void;
}

interface Appointment {
  id: string;
  doctorName: string;
  doctorImage: string;
  specialty: string;
  date: string;
  time: string;
  status: 'confirmed' | 'completed' | 'cancelled';
  location?: string;
}

interface UserProfile {
  name: string;
  email: string;
  phone: string;
  memberSince?: string;
}

export function UserHomePage({ onNewAppointment, onLogout, onEditProfile }: UserHomePageProps) {
  const [selectedMonth] = useState(new Date());
  const [user, setUser] = useState<UserProfile | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const storedUserStr = localStorage.getItem("user");

    console.log();
    if (storedUserStr) {
      const parsedUser = JSON.parse(storedUserStr);

      setUser({
        name: parsedUser.user?.fullName || parsedUser.name || 'Usuário',
        email: parsedUser.user?.email || parsedUser.email || 'email@exemplo.com',
        phone: parsedUser.user?.phone || parsedUser.phone || '(00) 0000-0000',
        memberSince: 'Janeiro 2024'
      });
    }

    async function fetchData() {
      try {

        const storedUserStr = localStorage.getItem("user");

        if(!storedUserStr) return;

        const parsedUser = JSON.parse(storedUserStr);
        const response = await axios.get(`http://localhost:8080/appointments/all/${parsedUser.user.id}`);
        console.log(response);
        const rawData = response.data;

        const normalizedAppointments: Appointment[] = rawData.map((item: any) => {
          const date = item.date || item.schedule?.date || '';
          const time = item.time || item.schedule?.time || '';

          let statusNormalized: Appointment['status'] = 'confirmed';
          const rawStatus = item.status?.toUpperCase();
          if (rawStatus === 'COMPLETED' || rawStatus === 'REALIZADA') statusNormalized = 'completed';
          if (rawStatus === 'CANCELED' || rawStatus === 'CANCELADA') statusNormalized = 'cancelled';

          return {
            id: item.id,
            doctorName: item.doctorName || item.doctor?.name || 'Médico não informado',
            doctorImage: item.doctorImage || 'https://via.placeholder.com/150',
            specialty: item.specialty || item.doctor?.specialty || 'Geral',
            date: date,
            time: time,
            status: statusNormalized,
            location: item.location || 'Consultório Principal'
          };
        });

        setAppointments(normalizedAppointments);
      } catch (err) {
        console.error("Erro ao buscar agendamentos:", err);
        setError("Não foi possível carregar seus agendamentos.");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '--';
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
  };

  const formatShortDate = (dateStr: string) => {
    if (!dateStr) return '--';
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });
  };

  const isUpcoming = (dateStr: string) => {
    if (!dateStr) return false;
    const date = new Date(dateStr + 'T00:00:00');
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date >= today;
  };

  // Filtros aplicados sobre o estado 'appointments'
  const upcomingAppointments = appointments
    .filter(apt => apt.status === 'confirmed' && isUpcoming(apt.date))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const nextAppointment = upcomingAppointments[0];

  const thisMonthAppointments = appointments.filter(apt => {
    if (!apt.date) return false;
    const aptDate = new Date(apt.date);
    return aptDate.getMonth() === new Date().getMonth() && aptDate.getFullYear() === new Date().getFullYear();
  });

  const completedCount = appointments.filter(apt => apt.status === 'completed').length;
  const cancelledCount = appointments.filter(apt => apt.status === 'cancelled').length;

  // Badge Visual
  const getStatusBadge = (status: string) => {
    const badges = {
      confirmed: { label: 'Agendada', color: 'bg-green-100 text-green-800 border-green-200' },
      completed: { label: 'Realizada', color: 'bg-blue-100 text-blue-800 border-blue-200' },
      cancelled: { label: 'Cancelada', color: 'bg-red-100 text-red-800 border-red-200' },
    };
    // Fallback para evitar erro se status vier estranho
    const badge = badges[status as keyof typeof badges] || badges.confirmed;
    
    return (
      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs border ${badge.color}`}>
        {badge.label}
      </span>
    );
  };

  const generateCalendarDays = () => {
    const year = selectedMonth.getFullYear();
    const month = selectedMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push({ day: null, hasAppointment: false, date: '' });
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const hasAppointment = appointments.some(apt => apt.date === dateStr && apt.status === 'confirmed');
      days.push({ day, hasAppointment, date: dateStr });
    }

    return days;
  };

  const calendarDays = generateCalendarDays();
  const weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  
  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Carregando informações...</div>;
  }

  if (!user) return <div className="p-8">Erro: Usuário não identificado. Faça login novamente.</div>;

  return (
    <div className="min-h-screen py-8 px-4 bg-[var(--color-background)]">
      <div className="max-w-[var(--container-max-width)] mx-auto">
        
        {/* Header with Logout */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-[var(--color-text-primary)] mb-1">
              Bem-vindo de volta
            </h1>
            <p className="text-[var(--color-text-secondary)]">
              Gerencie suas consultas e acompanhe seu histórico médico
            </p>
          </div>
          <Button variant="outline" onClick={onLogout} size="lg">
            Sair
          </Button>
        </div>

        {/* Profile Header Card */}
        <Card className="mb-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[var(--color-primary)] to-blue-400"></div>
          
          <div className="pt-6 pb-6">
            <div className="flex items-start justify-between gap-6">
              <div className="flex-1">
                <div className="mb-6">
                  <h2 className="text-[var(--color-text-primary)] mb-2">
                    {user.name}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-[var(--color-primary)]" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-[var(--color-text-secondary)] mb-1">E-mail</p>
                      <p className="text-[var(--color-text-primary)] truncate">{user.email}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-[var(--color-primary)]" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-[var(--color-text-secondary)] mb-1">Telefone</p>
                      <p className="text-[var(--color-text-primary)]">{user.phone}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="text-center hover:shadow-[var(--shadow-lg)] transition-shadow">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg">
              <CalendarDays className="w-7 h-7 text-white" />
            </div>
            <p className="text-3xl text-[var(--color-text-primary)] mb-1">
              {upcomingAppointments.length}
            </p>
            <p className="text-sm text-[var(--color-text-secondary)]">
              Consultas Agendadas
            </p>
          </Card>

          <Card className="text-center hover:shadow-[var(--shadow-lg)] transition-shadow">
            <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg">
              <Activity className="w-7 h-7 text-white" />
            </div>
            <p className="text-3xl text-[var(--color-text-primary)] mb-1">
              {thisMonthAppointments.length}
            </p>
            <p className="text-sm text-[var(--color-text-secondary)]">
              Consultas este Mês
            </p>
          </Card>

          <Card className="text-center hover:shadow-[var(--shadow-lg)] transition-shadow">
            <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg">
              <CheckCircle2 className="w-7 h-7 text-white" />
            </div>
            <p className="text-3xl text-[var(--color-text-primary)] mb-1">
              {completedCount}
            </p>
            <p className="text-sm text-[var(--color-text-secondary)]">
              Consultas Realizadas
            </p>
          </Card>

          <Card className="text-center hover:shadow-[var(--shadow-lg)] transition-shadow">
            <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg">
              <XCircle className="w-7 h-7 text-white" />
            </div>
            <p className="text-3xl text-[var(--color-text-primary)] mb-1">
              {cancelledCount}
            </p>
            <p className="text-sm text-[var(--color-text-secondary)]">
              Consultas Canceladas
            </p>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">

            <Card className="bg-gradient-to-br from-[var(--color-primary)] to-blue-600 text-white hover:shadow-[var(--shadow-xl)] transition-all cursor-pointer" onClick={onNewAppointment}>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-white mb-2">
                    Agendar Nova Consulta
                  </h3>
                  <p className="text-blue-100 mb-4">
                    Escolha um médico e horário disponível
                  </p>
                  <div className="inline-flex items-center gap-2 bg-white text-[var(--color-primary)] px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors">
                    <Plus className="w-5 h-5" />
                    <span>Iniciar Agendamento</span>
                  </div>
                </div>
                <div className="hidden md:block">
                  <div className="w-24 h-24 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                    <Plus className="w-12 h-12 text-white" />
                  </div>
                </div>
              </div>
            </Card>

            {/* Upcoming Appointments List */}
            <Card>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-[var(--color-text-primary)]">
                  Próximas Consultas
                </h3>
                <span className="text-sm text-[var(--color-text-secondary)] bg-blue-50 px-3 py-1 rounded-full">
                  {upcomingAppointments.length} agendada(s)
                </span>
              </div>

              {upcomingAppointments.length > 0 ? (
                <div className="space-y-3">
                  {upcomingAppointments.slice(0, 5).map((appointment) => (
                    <div
                      key={appointment.id}
                      className="flex items-center gap-4 p-4 bg-[var(--color-background)] rounded-xl hover:shadow-[var(--shadow-sm)] transition-all cursor-pointer border border-[var(--color-border)]"
                    > 
                      <span class="material-symbols-outlined">
                        clinical_notes
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="text-[var(--color-text-primary)] mb-1">
                          {appointment.doctorName}
                        </p>
                        <p className="text-sm text-[var(--color-text-secondary)] mb-1">
                          {appointment.specialty}
                        </p>
                        <div className="flex items-center gap-3 text-xs text-[var(--color-text-secondary)]">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {formatShortDate(appointment.date)}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {appointment.time}
                          </span>
                        </div>
                      </div>
                      {getStatusBadge(appointment.status)}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Calendar className="w-8 h-8 text-gray-400" />
                  </div>
                  <p className="text-[var(--color-text-secondary)] mb-4">
                    Nenhuma consulta agendada
                  </p>
                  <Button size="sm" onClick={onNewAppointment}>
                    Agendar Consulta
                  </Button>
                </div>
              )}
            </Card>
          </div>

          {/* Right Column - Calendar & Stats */}
          <div className="space-y-6">
            <Card>
              <div className="mb-4">
                <h3 className="text-[var(--color-text-primary)] mb-1">
                  {selectedMonth.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}
                </h3>
                <p className="text-sm text-[var(--color-text-secondary)]">
                  Suas consultas no calendário
                </p>
              </div>

              <div className="space-y-2">
                <div className="grid grid-cols-7 gap-1 mb-2">
                  {weekDays.map((day) => (
                    <div key={day} className="text-center text-xs text-[var(--color-text-secondary)] py-1">
                      {day}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-1">
                  {calendarDays.map((dayInfo, index) => (
                    <div
                      key={index}
                      className={`
                        aspect-square flex items-center justify-center text-sm rounded-lg relative
                        ${!dayInfo.day ? 'invisible' : ''}
                        ${dayInfo.date === todayStr ? 'bg-[var(--color-primary)] text-white' : 'text-[var(--color-text-primary)]'}
                        ${dayInfo.hasAppointment && dayInfo.date !== todayStr ? 'bg-blue-50 text-[var(--color-primary)] ring-2 ring-[var(--color-primary)] ring-opacity-50' : ''}
                        ${!dayInfo.hasAppointment && dayInfo.date !== todayStr ? 'hover:bg-gray-50' : ''}
                        transition-all cursor-pointer
                      `}
                    >
                      {dayInfo.day}
                      {dayInfo.hasAppointment && dayInfo.date !== todayStr && (
                        <div className="absolute bottom-1 w-1 h-1 bg-[var(--color-primary)] rounded-full"></div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-[var(--color-border)]">
                <div className="flex items-center gap-2 text-xs text-[var(--color-text-secondary)]">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 bg-[var(--color-primary)] rounded"></div>
                    <span>Hoje</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 bg-blue-50 border-2 border-[var(--color-primary)] rounded"></div>
                    <span>Com consulta</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}