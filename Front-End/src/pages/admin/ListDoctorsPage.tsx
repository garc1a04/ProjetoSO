import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { PageHeader } from '../../components/PageHeader';
import { Button } from '../../components/Button';
import { Table } from '../../components/Table';
import { Input } from '../../components/Input';
import { Plus, Search, Edit, Trash2 } from 'lucide-react';

// Interface ajustada para o que geralmente vem do Banco de Dados
interface Doctor {
  id: string; // ou number, dependendo do seu banco
  fullName: string; // Back-end costuma usar fullName
  specialty: string;
  crm: string;
  image?: string; // Opcional
  status: 'active' | 'inactive'; // Certifique-se que o back retorna isso ou boolean
}

interface ListDoctorsPageProps {
  onBack: () => void;
  onAdd: () => void;
  onEdit: (doctorId: string) => void;
}

export function ListDoctorsPage({ onBack, onAdd, onEdit }: ListDoctorsPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:8080/doctors');
      setDoctors(response.data);
    } catch (error) {
      console.error('Erro ao buscar médicos:', error);
      alert('Erro ao carregar lista de médicos.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const handleDeleteClick = async (id: string, name: string) => {
    if (window.confirm(`Tem certeza que deseja excluir o médico ${name}?`)) {
      
      try {
        console.log(id)
        await axios.delete(`http://localhost:8080/doctors/${id}`);
        setDoctors((prev) => prev.filter((doc) => doc.id !== id));

      } catch (error) {
        console.error('Erro ao excluir:', error);
        alert('Não foi possível excluir o médico.');
      }
    }
  };

  // 3. Filtragem no Front-end
  const filteredDoctors = doctors.filter((doctor) => {
    const search = searchTerm.toLowerCase();
    // Proteção com '|| ""' caso algum campo venha null do banco
    const name = (doctor.fullName || "").toLowerCase();
    const specialty = (doctor.specialty || "").toLowerCase();
    const crm = (doctor.crm || "").toLowerCase();

    return name.includes(search) || specialty.includes(search) || crm.includes(search);
  });

  const columns = [
    { key: 'doctor', label: 'Médico', width: '30%' },
    { key: 'specialty', label: 'Especialidade', width: '20%' },
    { key: 'actions', label: 'Ações', width: '15%' },
  ];

  const renderRow = (doctor: Doctor) => (
    <tr key={doctor.id} className="border-b border-[var(--color-border)] last:border-0 hover:bg-gray-50">
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <img
            src={doctor.image || 'https://via.placeholder.com/150'}
            alt={doctor.fullName}
            className="w-10 h-10 rounded-full object-cover bg-gray-200"
          />
          <span className="text-[var(--color-text-primary)] font-medium">
            {doctor.fullName}
          </span>
        </div>
      </td>
      <td className="px-6 py-4 text-[var(--color-text-secondary)]">{doctor.specialty}</td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => onEdit(doctor.id)}
            className="p-2 text-[var(--color-primary)] hover:bg-blue-50 rounded-lg transition-colors"
            title="Editar"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleDeleteClick(doctor.id, doctor.fullName)}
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
        <PageHeader title="Gerenciar Médicos" onBack={onBack} />

        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <Input
              type="text"
              placeholder="Buscar por nome, especialidade ou CRM..."
              icon={<Search className="w-5 h-5" />}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button onClick={onAdd}>
            <Plus className="w-5 h-5 mr-2" />
            Adicionar Médico
          </Button>
        </div>

        {loading ? (
           <div className="text-center py-12 text-gray-500">Carregando médicos...</div>
        ) : (
           <Table columns={columns} data={filteredDoctors} renderRow={renderRow} />
        )}
      </div>
    </div>
  );
}