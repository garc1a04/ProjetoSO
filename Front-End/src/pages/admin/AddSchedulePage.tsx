import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { PageHeader } from '../../components/PageHeader';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Select } from '../../components/Select';
import { Card } from '../../components/Card';

interface AddSchedulePageProps {
  onBack: () => void;
  onSave: () => void;
}

// Helper para formatar um objeto Date para a string "HH:MM"
const formatTime = (date: Date): string => {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
};

export function AddSchedulePage({ onBack, onSave }: AddSchedulePageProps) {
  const [loading, setLoading] = useState(false);
  const [doctors, setDoctors] = useState<{ value: string; label: string }[]>([]);
  
  const [formData, setFormData] = useState({
    doctorId: '',
    date: '',
    startTime: '',
    endTime: '',
    slotDuration: '30',
    available: 'true',
  });

  useEffect(() => {
    async function fetchDoctors() {
      try {
        const response = await axios.get('http://localhost:8080/doctors');
        const doctorOptions = response.data.map((doc: any) => ({
          value: doc.id.toString(),
          label: doc.fullName || doc.name 
        }));
        setDoctors(doctorOptions);
      } catch (error) {
        console.error('Erro ao buscar médicos', error);
      }
    }
    fetchDoctors();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { doctorId, date, startTime, endTime, slotDuration, available } = formData;
    const durationMinutes = parseInt(slotDuration);
    const doctorIdInt = parseInt(doctorId);
    const isBooked = available === 'false';

    // 1. Converte a data e hora de início/fim em objetos Date para cálculo
    // Usamos a data (YYYY-MM-DD) + o tempo (HH:MM) para garantir que a data de início e fim sejam a mesma.
    const startDateTime = new Date(`${date}T${startTime}:00`);
    const endDateTime = new Date(`${date}T${endTime}:00`);

    // Validação básica para evitar loops infinitos
    if (endDateTime <= startDateTime) {
      alert('O horário de término deve ser depois do horário de início.');
      setLoading(false);
      return;
    }

    const schedulePayloads = [];
    let currentSlotStart = startDateTime;

    // 2. O Loop para gerar os slots
    while (currentSlotStart < endDateTime) {
      // Calcula o final do slot: início + duração em minutos
      const slotEnd = new Date(currentSlotStart.getTime() + durationMinutes * 60000);
      
      // Se o final do slot ultrapassar o horário de término, ele para antes ou no final
      if (slotEnd > endDateTime) {
        break; 
      }

      // Adiciona o slot formatado
      schedulePayloads.push({
        doctorId: doctorIdInt,
        date: date, // A data do dia
        startTime: formatTime(currentSlotStart), // Ex: '12:00'
        endTime: formatTime(slotEnd),           // Ex: '12:30'
        slotDuration: durationMinutes,
        isBooked: isBooked,
      });

      // Move o início do próximo slot para o final do slot atual
      currentSlotStart = slotEnd;
    }

    // 3. Envia os slots criados para o backend
    if (schedulePayloads.length === 0) {
        alert('Nenhum horário foi gerado. Verifique os horários de início, término e a duração.');
        setLoading(false);
        return;
    }

    try {
        // Envia cada slot individualmente. Se sua API suportar,
        // é mais eficiente enviar a array completa em um POST (veja a seção de Dicas).
        const postPromises = schedulePayloads.map(payload => 
            axios.post('http://localhost:8080/schedules', payload)
        );

        await Promise.all(postPromises);
        
        alert(`Foram criados ${schedulePayloads.length} horários com sucesso!`);
        onSave();
    } catch (error) {
      console.error('Erro ao criar horários:', error);
      alert('Erro ao criar horários. Verifique os dados ou a conexão com o servidor.');
    } finally {
      setLoading(false);
    }
  };

  // ... (o restante da componente AddSchedulePage, incluindo JSX, permanece o mesmo)
  const slotDurations = [
    { value: '15', label: '15 minutos' },
    { value: '30', label: '30 minutos' },
    { value: '45', label: '45 minutos' },
    { value: '60', label: '1 hora' },
  ];

  const availabilityOptions = [
    { value: 'true', label: 'Disponível' },
    { value: 'false', label: 'Indisponível' },
  ];

  return (
    <div className="min-h-screen py-8 px-4 bg-[var(--color-background)]">
      <div className="max-w-4xl mx-auto">
        <PageHeader title="Adicionar Novo Horário" onBack={onBack} />

        <Card padding="lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            <Select
              label="Médico"
              value={formData.doctorId}
              onChange={(e) => setFormData({ ...formData, doctorId: e.target.value })}
              options={doctors}
              placeholder="Selecione o médico"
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Select
                label="Duração de Cada Consulta"
                value={formData.slotDuration}
                onChange={(e) => setFormData({ ...formData, slotDuration: e.target.value })}
                options={slotDurations}
                required
              />

              <Select
                label="Disponibilidade Inicial"
                value={formData.available}
                onChange={(e) => setFormData({ ...formData, available: e.target.value })}
                options={availabilityOptions}
                required
              />
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-800">
                <strong>Informação:</strong> Os horários serão divididos automaticamente em slots de acordo
                com a duração selecionada. Por exemplo, um período de 12:00 às 18:00 com slots de 30 minutos
                gerará 12 horários disponíveis (12:00-12:30, 12:30-13:00, ..., 17:30-18:00).
              </p>
            </div>

            <div className="flex gap-4 pt-4">
              <Button type="button" variant="outline" onClick={onBack} fullWidth disabled={loading}>
                Cancelar
              </Button>
              <Button type="submit" fullWidth disabled={loading}>
                {loading ? 'Salvando...' : 'Salvar Horário'}
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}