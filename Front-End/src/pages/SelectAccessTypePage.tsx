import React from 'react';
import { Card } from '../components/Card';
import { Users, UserCog } from 'lucide-react';

interface SelectAccessTypePageProps {
  onSelectUser: () => void;
  onSelectAdmin: () => void;
}

export function SelectAccessTypePage({ onSelectUser, onSelectAdmin }: SelectAccessTypePageProps) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="max-w-[var(--container-max-width)] w-full">
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-[var(--color-primary)] rounded-full flex items-center justify-center mx-auto mb-6">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" />
              <path d="M2 17L12 22L22 17" />
              <path d="M2 12L12 17L22 12" />
            </svg>
          </div>
          <h1 className="text-[var(--color-text-primary)] mb-3">Sistema de Agendamento Médico</h1>
          <p className="text-[var(--color-text-secondary)] max-w-2xl mx-auto">
            Selecione o tipo de acesso para continuar. Escolha "Usuário" para agendar consultas ou "Administrador" para gerenciar o sistema.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Opção: Usuário */}
          <Card padding="none" hover onClick={onSelectUser}>
            <div className="p-8 text-center">
              <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-12 h-12 text-[var(--color-primary)]" />
              </div>
              <h2 className="text-[var(--color-text-primary)] mb-3">Acessar como Usuário</h2>
              <p className="text-[var(--color-text-secondary)] mb-6">
                Agende consultas médicas, escolha especialistas e gerencie seus agendamentos de forma rápida e fácil.
              </p>
              <div className="inline-flex items-center gap-2 text-[var(--color-primary)] font-medium">
                <span>Acessar agora</span>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M7 3L14 10L7 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </Card>

          {/* Opção: Administrador */}
          <Card padding="none" hover onClick={onSelectAdmin}>
            <div className="p-8 text-center">
              <div className="w-24 h-24 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <UserCog className="w-12 h-12 text-purple-600" />
              </div>
              <h2 className="text-[var(--color-text-primary)] mb-3">Acessar como Administrador</h2>
              <p className="text-[var(--color-text-secondary)] mb-6">
                Gerencie médicos, horários, pacientes e consultas. Controle completo do sistema administrativo.
              </p>
              <div className="inline-flex items-center gap-2 text-purple-600 font-medium">
                <span>Acessar painel</span>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M7 3L14 10L7 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </Card>
        </div>

        <div className="text-center mt-12">
          <p className="text-sm text-[var(--color-text-secondary)]">
            © 2024 Sistema de Agendamento Médico. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </div>
  );
}
