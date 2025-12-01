import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { PageHeader } from '../../components/PageHeader';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Select } from '../../components/Select';
import { Card } from '../../components/Card';
import { useParams } from 'react-router-dom';

interface EditSchedulePageProps {
  onBack: () => void;
  onSave: () => void;
  // scheduleId não vem mais via props se usarmos URL params, 
  // mas mantive aqui caso você use a props no MainRouter. 
  // A prioridade será o ID da URL se existir.
  scheduleId?: string; 
}

export function EditSchedulePage({ onBack, onSave }: EditSchedulePageProps) {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [doctors, setDoctors] = useState<{ value: string; label: string }[]>([]);

  const [formData, setFormData] = useState({
    doctorId: '',
    date: '',
    startTime: '',
    endTime: '',
  });


  useEffect(() => {
    async function loadData() {
      if (!id) return;

      try {
        setLoading(true);

        const docRes = await axios.get('http://localhost:8080/doctors');
        setDoctors(docRes.data.map((d: any) => ({ 
          value: d.id.toString(), 
          label: d.fullName 
        })));

        const schRes = await axios.get(`http://localhost:8080/schedules/${id}`);
        const schedule = schRes.data;
        setFormData({
          doctorId: schedule.doctor?.id?.toString() || '',
          date: schedule.date.includes('T') ? schedule.date.split('T')[0] : schedule.date,
          startTime: schedule.startTime,
          endTime: schedule.endTime,
        });
        
        console.log(formData)
      } catch (error) {
        console.error('Erro ao carregar dados:', error);
        alert('Erro ao carregar o horário.');
        onBack();
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [id, onBack]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {

      const payload = {
        doctorId: parseInt(formData.doctorId),
        date: formData.date,
        startTime: formData.startTime,
        endTime: formData.endTime,
      };

      await axios.patch(`http://localhost:8080/schedules/${id}`, payload);

      alert('Horário atualizado com sucesso!');
      onSave();
    } catch (error) {
      console.error('Erro ao atualizar:', error);
      alert('Erro ao atualizar horário.');
    }
  };

  const availabilityOptions = [
    { value: 'true', label: 'Disponível' },
    { value: 'false', label: 'Indisponível (Bloqueado/Agendado)' },
  ];

  if (loading) {
    return <div className="text-center py-12">Carregando dados...</div>;
  }

  return (
    <div className="min-h-screen py-8 px-4 bg-[var(--color-background)]">
      <div className="max-w-4xl mx-auto">
        <PageHeader title="Editar Horário" onBack={onBack} />

        <Card padding="lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            <Select
              label="Médico"
              value={formData.doctorId}
              onChange={(e) => setFormData({ ...formData, doctorId: e.target.value })}
              options={doctors}
              required
            />

            <Input
              label="Data"
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              required
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Horário de Início"
                type="time"
                value={formData.startTime}
                onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                required
              />

              <Input
                label="Horário de Término"
                type="time"
                value={formData.endTime}
                onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                required
              />
            </div>

            <Select
              label="Disponibilidade"
              value={formData.available}
              onChange={(e) => setFormData({ ...formData, available: e.target.value })}
              options={availabilityOptions}
              required
            />

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <p className="text-sm text-amber-800">
                <strong>Atenção:</strong> Você está editando um slot individual. Alterar a disponibilidade para "Indisponível" impedirá que pacientes agendem este horário.
              </p>
            </div>

            <div className="flex gap-4 pt-4">
              <Button type="button" variant="outline" onClick={onBack} fullWidth>
                Cancelar
              </Button>
              <Button type="submit" fullWidth>
                Salvar Alterações
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}