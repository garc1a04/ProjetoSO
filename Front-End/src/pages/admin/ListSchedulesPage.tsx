import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { PageHeader } from '../../components/PageHeader';
import { Button } from '../../components/Button';
import { Table } from '../../components/Table';
import { Input } from '../../components/Input';
import { Select } from '../../components/Select';
import { Plus, Search, Edit, Trash2 } from 'lucide-react';

interface Schedule {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  isBooked: boolean;
  doctor: {
    fullName: string;
  };
}

interface ListSchedulesPageProps {
  onBack: () => void;
  onAdd: () => void;
  onEdit: (scheduleId: string) => void;
  onDelete?: (scheduleId: string) => void;
}

export function ListSchedulesPage({ onBack, onAdd, onEdit }: ListSchedulesPageProps) {

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSchedules();
  }, []);

  const fetchSchedules = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:8080/schedules/all');
      setSchedules(response.data);
    } catch (error) {
      console.error('Erro ao buscar horários:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir este horário?')) {
      try {
        await axios.delete(`http://localhost:8080/schedules/${id}`);
        setSchedules((prev) => prev.filter((s) => s.id !== id));
      } catch (error) {
        console.error('Erro ao excluir:', error);
        alert('Erro ao excluir o horário.');
      }
    }
  };

  const filteredSchedules = schedules.filter((schedule) => {
    const doctorName = schedule.doctor?.fullName || 'Médico Desconhecido';

    const matchesSearch =
      doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      schedule.date.includes(searchTerm);

    const matchesFilter =
      filterStatus === 'all' ||
      (filterStatus === 'available' && !schedule.isBooked) ||
      (filterStatus === 'unavailable' && schedule.isBooked);

    return matchesSearch && matchesFilter;
  });

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '--';
    const cleanDate = dateStr.includes('T') ? dateStr.split('T')[0] : dateStr;
    const [year, month, day] = cleanDate.split('-');
    return `${day}/${month}/${year}`;
  };

  const columns = [
    { key: 'date', label: 'Data', width: '20%' },
    { key: 'time', label: 'Horário', width: '20%' },
    { key: 'doctor', label: 'Médico', width: '30%' },
    { key: 'status', label: 'Disponibilidade', width: '15%' },
    { key: 'actions', label: 'Ações', width: '15%' },
  ];

  const renderRow = (schedule: Schedule) => (
    <tr key={schedule.id} className="border-b border-[var(--color-border)] hover:bg-gray-50">
      <td className="px-6 py-4 text-[var(--color-text-primary)]">
        {formatDate(schedule.date)}
      </td>
      <td className="px-6 py-4 text-[var(--color-text-secondary)]">
        {schedule.startTime.slice(0, 5)} - {schedule.endTime.slice(0, 5)}
      </td>
      <td className="px-6 py-4 text-[var(--color-text-secondary)]">
        {schedule.doctor?.fullName || '---'}
      </td>
      <td className="px-6 py-4">
        <span
          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
            !schedule.isBooked
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-800'
          }`}
        >
          {!schedule.isBooked ? 'Disponível' : 'Agendado'}
        </span>
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => onEdit(schedule.id)}
            className="p-2 text-[var(--color-primary)] hover:bg-blue-50 rounded-lg transition-colors"
            title="Editar"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleDelete(schedule.id)}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Excluir"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </td>
    </tr>
  );

  const statusOptions = [
    { value: 'all', label: 'Todos' },
    { value: 'available', label: 'Disponíveis' },
    { value: 'unavailable', label: 'Agendados/Indisponíveis' },
  ];

  return (
    <div className="min-h-screen py-8 px-4 bg-[var(--color-background)]">
      <div className="max-w-[var(--container-max-width)] mx-auto">
        <PageHeader title="Gerenciar Horários" onBack={onBack} />

        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <Input
              type="text"
              placeholder="Buscar por médico ou data (AAAA-MM-DD)..."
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

          <Button onClick={onAdd}>
            <Plus className="w-5 h-5 mr-2" />
            Adicionar Horário
          </Button>
        </div>

        {loading ? (
          <div className="text-center py-12 text-gray-500">Carregando horários...</div>
        ) : (
          <Table columns={columns} data={filteredSchedules} renderRow={renderRow} />
        )}
      </div>
    </div>
  );
}
