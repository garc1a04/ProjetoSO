import React from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { CheckCircle, Calendar, Clock, User } from 'lucide-react';

interface ConfirmationPageProps {
  doctorName: string;
  date: string;
  time: string;
  onGoHome: () => void;
}

export function ConfirmationPage({ doctorName, date, time, onGoHome }: ConfirmationPageProps) {
  const formatDate = (dateStr: string) => {
    const [year, month, day] = dateStr.split('-');
    const months = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
    return `${day} de ${months[parseInt(month) - 1]} de ${year}`;
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl">
        <Card padding="lg" className="text-center">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
          </div>

          <h2 className="text-[var(--color-primary)] mb-3">Agendamento Confirmado!</h2>
          <p className="text-[var(--color-text-secondary)] mb-8 max-w-md mx-auto">
            Sua consulta foi agendada com sucesso. Você receberá uma confirmação por e-mail e SMS.
          </p>

          <div className="bg-gray-50 rounded-xl p-6 mb-8">
            <h4 className="mb-4 text-[var(--color-text-primary)]">Detalhes do Agendamento</h4>
            
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                  <User className="w-5 h-5 text-[var(--color-primary)]" />
                </div>
                <div className="text-left flex-1">
                  <p className="text-sm text-[var(--color-text-secondary)] mb-1">Médico</p>
                  <p className="text-[var(--color-text-primary)]">{doctorName}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-5 h-5 text-[var(--color-primary)]" />
                </div>
                <div className="text-left flex-1">
                  <p className="text-sm text-[var(--color-text-secondary)] mb-1">Data</p>
                  <p className="text-[var(--color-text-primary)]">{formatDate(date)}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-[var(--color-primary)]" />
                </div>
                <div className="text-left flex-1">
                  <p className="text-sm text-[var(--color-text-secondary)] mb-1">Horário</p>
                  <p className="text-[var(--color-text-primary)]">{time}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <Button fullWidth onClick={onGoHome}>
              Voltar para Início
            </Button>
            <Button fullWidth variant="outline">
              Ver Meus Agendamentos
            </Button>
          </div>

          <div className="mt-8 pt-6 border-t border-[var(--color-border)]">
            <p className="text-sm text-[var(--color-text-secondary)]">
              Precisa de ajuda? Entre em contato conosco pelo telefone <strong className="text-[var(--color-primary)]">(11) 3000-0000</strong>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
