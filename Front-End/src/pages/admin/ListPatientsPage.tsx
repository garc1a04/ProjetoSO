import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { PageHeader } from '../../components/PageHeader';
import { Button } from '../../components/Button';
import { Table } from '../../components/Table';
import { Input } from '../../components/Input';
import { Plus, Search, Edit, Trash2, Eye } from 'lucide-react';

interface Patient {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  birthDate: string;
  // O backend pode não retornar isso por padrão, então deixamos opcional
  appointmentsCount?: number; 
}

interface ListPatientsPageProps {
  onBack: () => void;
  onAdd: () => void;
  onEdit: (patientId: string) => void;
  onDelete?: (patientId: string) => void;
}

export function ListPatientsPage({ onBack, onAdd, onEdit }: ListPatientsPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:8080/patients');
      setPatients(response.data);
    } catch (error) {
      console.error('Erro ao buscar pacientes:', error);
      alert('Erro ao carregar a lista de pacientes.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (window.confirm(`Tem certeza que deseja excluir o paciente ${name}?`)) {
      try {
        await axios.delete(`http://localhost:8080/patients/${id}`);
        setPatients((prev) => prev.filter((p) => p.id !== id));
      } catch (error) {
        console.error('Erro ao excluir:', error);
        alert('Erro ao excluir o paciente. Verifique se ele possui agendamentos vinculados.');
      }
    }
  };

  const filteredPatients = patients.filter((patient) => {

    console.log(patient);
    const term = searchTerm.toLowerCase();
    const name = (patient.fullName || '').toLowerCase();
    const email = (patient.email || '').toLowerCase();
    const phone = patient.phone || '';

    return name.includes(term) || email.includes(term) || phone.includes(term);
  });

  const calculateAge = (birthDate: string) => {
    if (!birthDate) return '--';
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  const columns = [
    { key: 'name', label: 'Nome', width: '25%' },
    { key: 'email', label: 'E-mail', width: '25%' },
    { key: 'phone', label: 'Telefone', width: '15%' },
    { key: 'age', label: 'Idade', width: '10%' },
    { key: 'appointments', label: 'Consultas', width: '10%' },
    { key: 'actions', label: 'Ações', width: '15%' },
  ];

  const renderRow = (patient: Patient) => (
    <tr key={patient.id} className="border-b border-[var(--color-border)] hover:bg-gray-50">
      <td className="px-6 py-4 text-[var(--color-text-primary)] font-medium">{patient.fullName}</td>
      <td className="px-6 py-4 text-[var(--color-text-secondary)]">{patient.email}</td>
      <td className="px-6 py-4 text-[var(--color-text-secondary)]">{patient.phone}</td>
      <td className="px-6 py-4 text-[var(--color-text-secondary)]">
        {calculateAge(patient.birthDate)} anos
      </td>
      <td className="px-6 py-4 text-[var(--color-text-secondary)]">
        {patient.appointmentsCount || 0}
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => onEdit(patient.id)}
            className="p-2 text-[var(--color-primary)] hover:bg-blue-50 rounded-lg transition-colors"
            title="Editar"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleDelete(patient.id, patient.name)}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Excluir"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </td>
    </tr>
  );

  return (
    <div className="min-h-screen py-8 px-4 bg-[var(--color-background)]">
      <div className="max-w-[var(--container-max-width)] mx-auto">
        <PageHeader title="Gerenciar Pacientes" onBack={onBack} />

        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <Input
              type="text"
              placeholder="Buscar por nome, e-mail ou telefone..."
              icon={<Search className="w-5 h-5" />}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button onClick={onAdd}>
            <Plus className="w-5 h-5 mr-2" />
            Adicionar Paciente
          </Button>
        </div>

        {loading ? (
            <div className="text-center py-12 text-gray-500">Carregando pacientes...</div>
        ) : (
            <Table columns={columns} data={filteredPatients} renderRow={renderRow} />
        )}
      </div>
    </div>
  );
}