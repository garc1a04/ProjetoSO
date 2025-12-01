import React, { useState } from 'react';
import axios from 'axios';
import { PageHeader } from '../components/PageHeader';
import { ProgressSteps } from '../components/ProgressSteps';
import { Textarea } from '../components/Textarea';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { useAppointment } from '../Context/AppointmentContext'; // Importe seu contexto

interface DescribeProblemPageProps {
  onConfirm: () => void;
  onBack: () => void;
}

export function DescribeProblemPage({ onConfirm, onBack }: DescribeProblemPageProps) {
  const { data, updateData } = useAppointment();
  const [problem, setProblem] = useState('');
  const [medicalHistory, setMedicalHistory] = useState('');
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    if (!problem.trim()) return;

    setLoading(true);

    try {
      const userStr = localStorage.getItem('user');
      
      const user = userStr ? JSON.parse(userStr) : null;
      console.log(data);

      if (!user || !user.user.id) {
        alert('Erro: Usuário não identificado. Faça login novamente.');
        return;
      }

      const payload = {
        patientId: user.user.id, 
        doctorId: data.doctorId,
        scheduleId: data.scheduleId,
        reason: `${problem} \n\nHistórico: ${medicalHistory}`,
        status: 'SCHEDULED'
      };

      await axios.post('http://localhost:8080/appointments', payload);
      updateData({ problem, medicalHistory });
      onConfirm();

    } catch (error) {
      console.error('Erro ao agendar:', error);
      alert('Ocorreu um erro ao realizar o agendamento. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-[var(--container-max-width)] mx-auto">
        <PageHeader 
          title="Agendar Consulta" 
          onBack={onBack}
          subtitle="Descreva o motivo da consulta"
        />

        <ProgressSteps 
          currentStep={3} 
          totalSteps={3}
          steps={['Selecionar Médico', 'Escolher Horário', 'Confirmar']}
        />

        <Card padding="lg" className="mb-8">
          <div className="space-y-6">
            <Textarea
              label="Descreva seu problema"
              placeholder="Explique os sintomas e o motivo da consulta..."
              rows={6}
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              helperText="Forneça o máximo de detalhes possível para ajudar o médico"
              required
            />

            <Textarea
              label="Possui algum histórico médico relevante?"
              placeholder="Cirurgias anteriores, alergias, medicamentos em uso, doenças pré-existentes..."
              rows={6}
              value={medicalHistory}
              onChange={(e) => setMedicalHistory(e.target.value)}
              helperText="Opcional - mas informações importantes podem auxiliar o diagnóstico"
            />

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-[var(--color-text-secondary)]">
                <strong className="text-[var(--color-primary)]">Importante:</strong> Estas informações são confidenciais e serão compartilhadas apenas com o médico responsável pela sua consulta.
              </p>
            </div>
          </div>
        </Card>

        <div className="flex justify-between gap-4">
          <Button 
            variant="outline" 
            onClick={onBack}
            disabled={loading}
          >
            Voltar
          </Button>
          <Button 
            onClick={handleConfirm}
            disabled={!problem.trim() || loading}
            className={loading ? 'opacity-70 cursor-not-allowed' : ''}
          >
            {loading ? 'Agendando...' : 'Confirmar Agendamento'}
          </Button>
        </div>
      </div>
    </div>
  );
}