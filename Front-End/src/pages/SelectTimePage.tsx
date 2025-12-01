import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { PageHeader } from '../components/PageHeader';
import { ProgressSteps } from '../components/ProgressSteps';
import { TimeSlot } from '../components/TimeSlot';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Calendar } from 'lucide-react';

interface SelectTimePageProps {
  doctorId: number;
  ScheduleId: number;
  onNext: (date: string, time: string, scheduleId?: number) => void;
  onBack: () => void;
}

// Interface alinhada com o retorno do seu Back-end
interface Schedule {
  id: number;
  startTime: string; // Ex: "09:00:00"
  endTime: string;   // Ex: "09:30:00"
  isBooked: boolean;
}

export function SelectTimePage({ doctorId, onNext, onBack }: SelectTimePageProps) {
  // Data de hoje formatada YYYY-MM-DD
  const todayStr = new Date().toISOString().split('T')[0];
  
  const [selectedDate, setSelectedDate] = useState<string>(todayStr);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedScheduleId, setSelectedScheduleId] = useState<number | null>(null);
  
  const [availableSlots, setAvailableSlots] = useState<Schedule[]>([]);
  const [loading, setLoading] = useState(false);

  const dates = Array.from({ length: 6 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return {
      date: d.toISOString().split('T')[0],
      day: d.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', ''),
      dayNum: d.getDate(),
      month: d.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '')
    };
  });

  useEffect(() => {
    async function fetchSchedules() {
      if (!doctorId || !selectedDate) return;
      
      setLoading(true);
      setAvailableSlots([]);
      setSelectedTime(null);
      setSelectedScheduleId(null);

      try {
        const response = await axios.get(`http://localhost:8080/schedules`, {
          params: { doctorId, date: selectedDate }
        });

        setSelectedScheduleId(response.data.id);
        setAvailableSlots(response.data);
      } catch (error) {
        console.error("Erro ao buscar agenda:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchSchedules();
  }, [doctorId, selectedDate]);


  const groupTimeSlots = (slots: Schedule[]) => {
    const groups = { morning: [] as Schedule[], afternoon: [] as Schedule[], evening: [] as Schedule[] };
    
    slots.forEach(slot => {
      if (!slot || !slot.startTime) return;

      const hour = parseInt(slot.startTime.split(':')[0], 10);
      
      if (hour < 12) groups.morning.push(slot);
      else if (hour < 18) groups.afternoon.push(slot);
      else groups.evening.push(slot);
    });
    
    return groups;
  };

  const groupedSlots = groupTimeSlots(availableSlots);

  const handleNext = () => {
    if (selectedDate && selectedTime) {
      onNext(selectedDate, selectedTime, selectedScheduleId || undefined);
    }
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-[var(--container-max-width)] mx-auto">
        <PageHeader 
          title="Agendar Consulta" 
          onBack={onBack}
          subtitle="Escolha o melhor horário para sua consulta"
        />

        <ProgressSteps 
          currentStep={2} 
          totalSteps={3}
          steps={['Selecionar Médico', 'Escolher Horário', 'Confirmar']}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          
          {/* Seção do Calendário */}
          <div className="lg:col-span-1">
            <Card padding="md">
              <div className="flex items-center gap-2 mb-4">
                <Calendar className="w-5 h-5 text-[var(--color-primary)]" />
                <h4>Selecione a Data</h4>
              </div>
              <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
                {dates.map((dateItem) => (
                  <button
                    key={dateItem.date}
                    onClick={() => setSelectedDate(dateItem.date)}
                    className={`w-full p-4 rounded-lg border-2 transition-all duration-200 text-left
                      ${selectedDate === dateItem.date
                        ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)]'
                        : 'bg-white text-[var(--color-text-primary)] border-[var(--color-border)] hover:border-[var(--color-primary)]'
                      }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium capitalize">{dateItem.day}, {dateItem.dayNum}</p>
                        <p className={`text-sm capitalize ${selectedDate === dateItem.date ? 'text-blue-100' : 'text-[var(--color-text-secondary)]'}`}>
                          {dateItem.month} {new Date().getFullYear()}
                        </p>
                      </div>
                      {selectedDate === dateItem.date && (
                        <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                          <div className="w-3 h-3 bg-[var(--color-primary)] rounded-full"></div>
                        </div>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </Card>
          </div>

          {/* Seção dos Horários */}
          <div className="lg:col-span-2">
            <Card padding="md">
              <h4 className="mb-6">
                Horários Disponíveis em {new Date(selectedDate + 'T00:00:00').toLocaleDateString('pt-BR')}
              </h4>
              
              {loading ? (
                <div className="py-12 text-center">
                   <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[var(--color-primary)] mx-auto mb-2"></div>
                   <p className="text-gray-500">Buscando horários...</p>
                </div>
              ) : availableSlots.length === 0 ? (
                <div className="py-12 text-center text-gray-500 bg-gray-50 rounded-lg border border-dashed border-gray-200">
                  Não há horários disponíveis para esta data.
                </div>
              ) : (
                <div className="space-y-8">
                  
                  {/* Manhã */}
                  {groupedSlots.morning.length > 0 && (
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                        <p className="text-sm font-medium text-[var(--color-text-secondary)]">Manhã</p>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                        {groupedSlots.morning.map((slot) => (
                          <TimeSlot
                            key={slot.id}
                            time={slot.startTime.slice(0, 5)}
                            selected={selectedTime === slot.startTime}
                            onClick={() => {
                              setSelectedTime(slot.startTime);
                              setSelectedScheduleId(slot.id);
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Tarde */}
                  {groupedSlots.afternoon.length > 0 && (
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-2 h-2 rounded-full bg-orange-400"></div>
                        <p className="text-sm font-medium text-[var(--color-text-secondary)]">Tarde</p>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                        {groupedSlots.afternoon.map((slot) => (
                          <TimeSlot
                            key={slot.id}
                            time={slot.startTime.slice(0, 5)}
                            selected={selectedTime === slot.startTime}
                            onClick={() => {
                              setSelectedTime(slot.startTime);
                              setSelectedScheduleId(slot.id);
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Noite */}
                  {groupedSlots.evening.length > 0 && (
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-2 h-2 rounded-full bg-indigo-400"></div>
                        <p className="text-sm font-medium text-[var(--color-text-secondary)]">Noite</p>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                        {groupedSlots.evening.map((slot) => (
                          <TimeSlot
                            key={slot.id}
                            time={slot.startTime.slice(0, 5)}
                            selected={selectedTime === slot.startTime}
                            onClick={() => {
                              setSelectedTime(slot.startTime);
                              setSelectedScheduleId(slot.id);
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </Card>
          </div>
        </div>

        {/* Rodapé com Botões */}
        <div className="flex justify-between items-center gap-4 sticky bottom-0 py-6 bg-gradient-to-t from-[var(--color-background)] via-[var(--color-background)] to-transparent">
          <Button variant="outline" onClick={onBack} size="lg">
            Voltar
          </Button>
          <Button 
            onClick={handleNext} 
            disabled={!selectedTime}
            size="lg"
            className={selectedTime ? 'shadow-lg animate-pulse' : ''}
          >
            Próximo →
          </Button>
        </div>
      </div>
    </div>
  );
}