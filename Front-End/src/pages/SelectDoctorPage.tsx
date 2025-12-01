import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { PageHeader } from '../components/PageHeader';
import { ProgressSteps } from '../components/ProgressSteps';
import { DoctorCard } from '../components/DoctorCard';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { Search } from 'lucide-react';

// Interface atualizada para bater com o retorno provável do Back-end
interface Doctor {
  id: number; // Back-end geralmente retorna number (id serial)
  name: string; // ou fullName, dependendo da sua Entity Doctor
  specialty: string;
  image?: string; // Opcional, caso o back não mande
}

interface SelectDoctorPageProps {
  onNext: (doctorId: number) => void; // Mudamos para number
  onBack: () => void;
}

export function SelectDoctorPage({ onNext, onBack }: SelectDoctorPageProps) {
  const [selectedDoctor, setSelectedDoctor] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDoctors() {
      try {
        const response = await axios.get('http://localhost:8080/doctors');
        setDoctors(response.data);
      } catch (error) {
        console.error("Erro ao buscar médicos", error);
      } finally {
        setLoading(false);
      }
    }
    fetchDoctors();
  }, []);

  const filteredDoctors = doctors.filter((doctor) => {
    const name = doctor.fullName ? doctor.fullName.toLowerCase() : '';
    const specialty = doctor.specialty ? doctor.specialty.toLowerCase() : '';
    const term = searchTerm.toLowerCase();

    return name.includes(term) || specialty.includes(term);
  });

  const handleNext = () => {
    if (selectedDoctor) {
      onNext(selectedDoctor);
    }
  };

  if (loading) return <div className="p-8 text-center">Carregando médicos...</div>;

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-[var(--container-max-width)] mx-auto">
        <PageHeader 
          title="Agendar Consulta" 
          onBack={onBack}
          subtitle="Selecione o médico para sua consulta"
        />

        <ProgressSteps 
          currentStep={1} 
          totalSteps={3}
          steps={['Selecionar Médico', 'Escolher Horário', 'Confirmar']}
        />

        <div className="mb-6">
          <Input
            type="text"
            placeholder="Buscar por médico ou especialidade..."
            icon={<Search className="w-5 h-5" />}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {selectedDoctor && (
          <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
              <svg width="20" height="16" viewBox="0 0 20 16" fill="none">
                <path d="M1 8L7 14L19 2" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-green-800">
                <strong>Médico selecionado:</strong> {doctors.find(d => d.id === selectedDoctor)?.name}
              </p>
              <p className="text-sm text-green-700">Clique em "Próximo" para escolher o horário</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {filteredDoctors.map((doctor) => (
            <DoctorCard
              key={doctor.id}
              id={String(doctor.id)}
              name={doctor.fullName}
              specialty={doctor.specialty}
              image={'https://via.placeholder.com/150'}
              selected={selectedDoctor === doctor.id}
              onClick={() => setSelectedDoctor(doctor.id)}
            />
          ))}
        </div>

        {filteredDoctors.length === 0 && (
          <div className="text-center py-12">
            <p className="text-[var(--color-text-secondary)]">Nenhum médico encontrado</p>
          </div>
        )}

        <div className="flex justify-between items-center gap-4 sticky bottom-0 py-6 bg-gradient-to-t from-[var(--color-background)] via-[var(--color-background)] to-transparent">
          <Button variant="outline" onClick={onBack} size="lg">
            Voltar
          </Button>
          <Button 
            onClick={handleNext}
            disabled={!selectedDoctor}
            size="lg"
            className={selectedDoctor ? 'shadow-lg animate-pulse' : ''}
          >
            Próximo →
          </Button>
        </div>
      </div>
    </div>
  );
}