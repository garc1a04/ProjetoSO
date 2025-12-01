import React, { useState, useEffect } from 'react';
import { PageHeader } from '../../components/PageHeader';
import { Button } from '../../components/Button';
import { Table } from '../../components/Table';
import { Input } from '../../components/Input';
import { Select } from '../../components/Select';
import { Search, Edit, XCircle } from 'lucide-react';
import axios from 'axios';

interface Appointment {
  id: string;
  patientName: string;
  doctorName: string;
  date: string;
  time: string;
  status: 'scheduled' | 'completed' | 'cancelled';
}

interface ListAppointmentsPageProps {
  onBack: () => void;
  onEdit: (appointmentId: string) => void;
}

export function ListAppointmentsPage({ onBack, onEdit }: ListAppointmentsPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterDoctor, setFilterDoctor] = useState('all');
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

    const handleDeleteClick = async (id: string, patientName: string) => {
        if (window.confirm(`Tem certeza que deseja excluir a consulta do paciente ${patientName}?`)) {
            try {
                await axios.delete(`http://localhost:8080/appointments/${id}`);
                setAppointments((prev) => prev.filter((appt) => appt.id !== id));
            } catch (error) {
                console.error('Erro ao excluir consulta:', error);
                alert('Não foi possível excluir a consulta.');
            }
        }
    };


    useEffect(() => {
        async function loadAppointments() {
            try {
            const response = await axios.get('http://localhost:8080/appointments/all');

            console.log(response.data);

            const mapped: Appointment[] = response.data.map((appt: any) => ({
                id: appt.id,
                patientName: appt.patient?.fullName ?? 'Paciente não informado',
                doctorName: appt.doctor?.fullName ?? 'Médico não informado',
                date: appt.schedule?.date,
                time: appt.schedule?.startTime,
                status: appt.status.toLowerCase(),
            }));

            setAppointments(mapped);
            } catch (error) {
            console.error('Erro ao carregar consultas:', error);
            } finally {
            setLoading(false);
            }
        }
    loadAppointments();
    }, []);


  const filteredAppointments = appointments.filter((appointment) => {
    const matchesSearch =
      appointment.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.date.includes(searchTerm) ||
      appointment.time.includes(searchTerm);

    const matchesStatusFilter =
      filterStatus === 'all' || appointment.status === filterStatus;

    const matchesDoctorFilter =
      filterDoctor === 'all' || appointment.doctorName.includes(filterDoctor);

    return matchesSearch && matchesStatusFilter && matchesDoctorFilter;
  });

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  const statusLabels = {
    scheduled: 'Agendada',
    completed: 'Realizada',
    cancelled: 'Cancelada',
  };

  const statusColors = {
    scheduled: 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
  };

  const columns = [
    { key: 'patient', label: 'Paciente', width: '25%' },
    { key: 'doctor', label: 'Médico', width: '25%' },
    { key: 'date', label: 'Data', width: '15%' },
    { key: 'time', label: 'Horário', width: '10%' },
    { key: 'status', label: 'Status', width: '10%' },
    { key: 'actions', label: 'Ações', width: '15%' },
  ];

  const renderRow = (appointment: Appointment) => (
    <tr key={appointment.id}>
      <td className="px-6 py-4">{appointment.patientName}</td>
      <td className="px-6 py-4">{appointment.doctorName}</td>
      <td className="px-6 py-4">{formatDate(appointment.date)}</td>
      <td className="px-6 py-4">{appointment.time}</td>
      <td className="px-6 py-4">
        <span
          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
            statusColors[appointment.status]
          }`}
        >
          {statusLabels[appointment.status]}
        </span>
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-2">
          {appointment.status === 'scheduled' && (
            <>
              <button
                onClick={() => onEdit(appointment.id)}
                className="p-2 text-green-600 hover:bg-green-50 rounded-lg"
              >
                <Edit className="w-4 h-4" />
              </button>

             <button
                onClick={() => handleDeleteClick(appointment.id, appointment.patientName)}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                title="Excluir consulta"
                >
                    
                <XCircle className="w-4 h-4" />
            </button>

            </>
          )}
        </div>
      </td>
    </tr>
  );

  const statusOptions = [
    { value: 'all', label: 'Todos os status' },
    { value: 'scheduled', label: 'Agendadas' },
    { value: 'completed', label: 'Realizadas' },
    { value: 'cancelled', label: 'Canceladas' },
  ];

  const doctorOptions = [
    { value: 'all', label: 'Todos os médicos' },
    ...Array.from(new Set(appointments.map((a) => a.doctorName))).map((name) => ({
      value: name,
      label: name,
    })),
  ];

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-[var(--container-max-width)] mx-auto">
        <PageHeader title="Gerenciar Consultas" onBack={onBack} />

        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <Input
              type="text"
              placeholder="Buscar por paciente, médico, data ou horário..."
              icon={<Search className="w-5 h-5" />}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="w-full md:w-48">
            <Select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              options={statusOptions}
            />
          </div>

          <div className="w-full md:w-48">
            <Select
              value={filterDoctor}
              onChange={(e) => setFilterDoctor(e.target.value)}
              options={doctorOptions}
            />
          </div>
        </div>

        {loading ? (
          <p className="text-center text-gray-500">Carregando...</p>
        ) : (
          <Table columns={columns} data={filteredAppointments} renderRow={renderRow} />
        )}
      </div>
    </div>
  );
}