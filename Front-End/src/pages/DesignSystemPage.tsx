import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Textarea } from '../components/Textarea';
import { DoctorCard } from '../components/DoctorCard';
import { TimeSlot } from '../components/TimeSlot';
import { ProgressSteps } from '../components/ProgressSteps';
import { Mail, Lock, Search, Calendar } from 'lucide-react';

interface DesignSystemPageProps {
  onBack: () => void;
}

export function DesignSystemPage({ onBack }: DesignSystemPageProps) {
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-[var(--container-max-width)] mx-auto">
        {/* Header */}
        <div className="mb-12">
          <Button variant="outline" onClick={onBack} className="mb-6">
            ← Voltar
          </Button>
          <h1 className="text-[var(--color-primary)] mb-3">Design System</h1>
          <p className="text-[var(--color-text-secondary)]">
            Biblioteca de componentes e tokens de design do Sistema de Agendamento Médico
          </p>
        </div>

        {/* Color Palette */}
        <section className="mb-16">
          <h2 className="mb-6">Paleta de Cores</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            <Card padding="md">
              <div className="w-full h-20 rounded-lg mb-3" style={{ backgroundColor: 'var(--color-primary)' }}></div>
              <p className="text-sm font-medium">Primary</p>
              <p className="text-xs text-[var(--color-text-tertiary)]">#003A75</p>
            </Card>
            <Card padding="md">
              <div className="w-full h-20 bg-[#0A4A9A] rounded-lg mb-3"></div>
              <p className="text-sm font-medium">Secondary</p>
              <p className="text-xs text-[var(--color-text-tertiary)]">#0A4A9A</p>
            </Card>
            <Card padding="md">
              <div className="w-full h-20 bg-white border-2 rounded-lg mb-3"></div>
              <p className="text-sm font-medium">Background Card</p>
              <p className="text-xs text-[var(--color-text-tertiary)]">#FFFFFF</p>
            </Card>
            <Card padding="md">
              <div className="w-full h-20 bg-[#E4E7EB] rounded-lg mb-3"></div>
              <p className="text-sm font-medium">Border</p>
              <p className="text-xs text-[var(--color-text-tertiary)]">#E4E7EB</p>
            </Card>
            <Card padding="md">
              <div className="w-full h-20 bg-[#6B7280] rounded-lg mb-3"></div>
              <p className="text-sm font-medium">Text Secondary</p>
              <p className="text-xs text-[var(--color-text-tertiary)]">#6B7280</p>
            </Card>
          </div>
        </section>

        {/* Typography */}
        <section className="mb-16">
          <h2 className="mb-6">Tipografia</h2>
          <Card padding="lg">
            <div className="space-y-6">
              <div>
                <h1>Heading 1 - 32px Semibold</h1>
                <p className="text-sm text-[var(--color-text-tertiary)] mt-1">Font: Inter, Weight: 600</p>
              </div>
              <div>
                <h2>Heading 2 - 28px Semibold</h2>
                <p className="text-sm text-[var(--color-text-tertiary)] mt-1">Font: Inter, Weight: 600</p>
              </div>
              <div>
                <h3>Heading 3 - 24px Semibold</h3>
                <p className="text-sm text-[var(--color-text-tertiary)] mt-1">Font: Inter, Weight: 600</p>
              </div>
              <div>
                <h4>Heading 4 - 20px Semibold</h4>
                <p className="text-sm text-[var(--color-text-tertiary)] mt-1">Font: Inter, Weight: 600</p>
              </div>
              <div>
                <p>Paragraph - 16px Regular</p>
                <p className="text-sm text-[var(--color-text-tertiary)] mt-1">Font: Inter, Weight: 400</p>
              </div>
              <div>
                <small>Small Text - 14px Regular</small>
                <p className="text-sm text-[var(--color-text-tertiary)] mt-1">Font: Inter, Weight: 400</p>
              </div>
            </div>
          </Card>
        </section>

        {/* Buttons */}
        <section className="mb-16">
          <h2 className="mb-6">Botões</h2>
          <Card padding="lg">
            <div className="space-y-6">
              <div>
                <p className="text-sm text-[var(--color-text-secondary)] mb-3">Primary Button</p>
                <div className="flex flex-wrap gap-3">
                  <Button variant="primary" size="sm">Small</Button>
                  <Button variant="primary" size="md">Medium</Button>
                  <Button variant="primary" size="lg">Large</Button>
                  <Button variant="primary" disabled>Disabled</Button>
                </div>
              </div>
              
              <div>
                <p className="text-sm text-[var(--color-text-secondary)] mb-3">Secondary Button</p>
                <div className="flex flex-wrap gap-3">
                  <Button variant="secondary" size="sm">Small</Button>
                  <Button variant="secondary" size="md">Medium</Button>
                  <Button variant="secondary" size="lg">Large</Button>
                </div>
              </div>

              <div>
                <p className="text-sm text-[var(--color-text-secondary)] mb-3">Outline Button</p>
                <div className="flex flex-wrap gap-3">
                  <Button variant="outline" size="sm">Small</Button>
                  <Button variant="outline" size="md">Medium</Button>
                  <Button variant="outline" size="lg">Large</Button>
                </div>
              </div>

              <div>
                <p className="text-sm text-[var(--color-text-secondary)] mb-3">Ghost Button</p>
                <div className="flex flex-wrap gap-3">
                  <Button variant="ghost" size="sm">Small</Button>
                  <Button variant="ghost" size="md">Medium</Button>
                  <Button variant="ghost" size="lg">Large</Button>
                </div>
              </div>

              <div>
                <p className="text-sm text-[var(--color-text-secondary)] mb-3">With Icons</p>
                <div className="flex flex-wrap gap-3">
                  <Button variant="primary" icon={<Calendar className="w-5 h-5" />}>
                    Agendar
                  </Button>
                  <Button variant="outline" icon={<Search className="w-5 h-5" />}>
                    Buscar
                  </Button>
                </div>
              </div>

              <div>
                <p className="text-sm text-[var(--color-text-secondary)] mb-3">Full Width</p>
                <Button variant="primary" fullWidth>Full Width Button</Button>
              </div>
            </div>
          </Card>
        </section>

        {/* Inputs */}
        <section className="mb-16">
          <h2 className="mb-6">Campos de Entrada</h2>
          <Card padding="lg">
            <div className="space-y-6">
              <Input
                label="Campo de Texto"
                placeholder="Digite algo..."
                helperText="Este é um texto de ajuda"
              />
              
              <Input
                label="Campo com Ícone"
                placeholder="seu@email.com"
                icon={<Mail className="w-5 h-5" />}
              />
              
              <Input
                label="Campo de Senha"
                type="password"
                placeholder="••••••••"
                icon={<Lock className="w-5 h-5" />}
              />
              
              <Input
                label="Campo com Erro"
                placeholder="Digite algo..."
                error="Este campo é obrigatório"
              />
              
              <Input
                label="Campo Desabilitado"
                placeholder="Não editável"
                disabled
              />

              <Textarea
                label="Área de Texto"
                placeholder="Digite uma mensagem longa..."
                rows={4}
                helperText="Máximo de 500 caracteres"
              />
            </div>
          </Card>
        </section>

        {/* Cards */}
        <section className="mb-16">
          <h2 className="mb-6">Cartões</h2>
          <div className="space-y-6">
            <div>
              <p className="text-sm text-[var(--color-text-secondary)] mb-3">Card Padrão</p>
              <Card padding="md">
                <h4 className="mb-2">Título do Card</h4>
                <p className="text-[var(--color-text-secondary)]">
                  Este é um exemplo de card com padding médio e estilo padrão.
                </p>
              </Card>
            </div>

            <div>
              <p className="text-sm text-[var(--color-text-secondary)] mb-3">Card com Hover</p>
              <Card padding="md" hover>
                <h4 className="mb-2">Card Interativo</h4>
                <p className="text-[var(--color-text-secondary)]">
                  Passe o mouse sobre este card para ver o efeito hover.
                </p>
              </Card>
            </div>

            <div>
              <p className="text-sm text-[var(--color-text-secondary)] mb-3">Doctor Card</p>
              <DoctorCard
                id="1"
                name="Dr. Bhupesh Bagga"
                specialty="Cardiologista"
                image="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop"
                selected={false}
              />
            </div>
          </div>
        </section>

        {/* Time Slots */}
        <section className="mb-16">
          <h2 className="mb-6">Horários</h2>
          <Card padding="lg">
            <p className="text-sm text-[var(--color-text-secondary)] mb-4">Time Slot Component</p>
            <div className="flex flex-wrap gap-3">
              <TimeSlot time="09:00" />
              <TimeSlot time="10:00" selected />
              <TimeSlot time="11:00" />
              <TimeSlot time="14:00" disabled />
              <TimeSlot time="15:00" />
            </div>
          </Card>
        </section>

        {/* Progress Steps */}
        <section className="mb-16">
          <h2 className="mb-6">Progresso</h2>
          <Card padding="lg">
            <p className="text-sm text-[var(--color-text-secondary)] mb-6">Progress Steps Component</p>
            <ProgressSteps 
              currentStep={2} 
              totalSteps={3}
              steps={['Selecionar Médico', 'Escolher Horário', 'Confirmar']}
            />
          </Card>
        </section>

        {/* Spacing */}
        <section className="mb-16">
          <h2 className="mb-6">Espaçamento</h2>
          <Card padding="lg">
            <div className="space-y-4">
              <div>
                <p className="text-sm text-[var(--color-text-secondary)] mb-2">Container Max Width</p>
                <p className="text-[var(--color-text-primary)]">1200px</p>
              </div>
              <div>
                <p className="text-sm text-[var(--color-text-secondary)] mb-2">Gutter</p>
                <p className="text-[var(--color-text-primary)]">24px</p>
              </div>
              <div>
                <p className="text-sm text-[var(--color-text-secondary)] mb-2">Card Padding</p>
                <p className="text-[var(--color-text-primary)]">32px</p>
              </div>
              <div>
                <p className="text-sm text-[var(--color-text-secondary)] mb-2">Card Radius</p>
                <p className="text-[var(--color-text-primary)]">16px</p>
              </div>
            </div>
          </Card>
        </section>

        {/* Shadows */}
        <section className="mb-16">
          <h2 className="mb-6">Sombras</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-[var(--shadow-sm)]">
              <p className="text-sm font-medium">Shadow SM</p>
              <p className="text-xs text-[var(--color-text-tertiary)] mt-1">Subtle shadow</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-[var(--shadow-md)]">
              <p className="text-sm font-medium">Shadow MD</p>
              <p className="text-xs text-[var(--color-text-tertiary)] mt-1">Medium shadow</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-[var(--shadow-lg)]">
              <p className="text-sm font-medium">Shadow LG</p>
              <p className="text-xs text-[var(--color-text-tertiary)] mt-1">Large shadow</p>
            </div>
          </div>
        </section>

        {/* Guidelines */}
        <section className="mb-16">
          <h2 className="mb-6">Diretrizes de Uso</h2>
          <Card padding="lg">
            <div className="space-y-6">
              <div>
                <h4 className="mb-2 text-[var(--color-primary)]">Consistência</h4>
                <p className="text-[var(--color-text-secondary)]">
                  Utilize sempre os componentes e tokens definidos neste design system para manter consistência visual em toda a aplicação.
                </p>
              </div>
              
              <div>
                <h4 className="mb-2 text-[var(--color-primary)]">Acessibilidade</h4>
                <p className="text-[var(--color-text-secondary)]">
                  Todos os componentes foram projetados com foco em acessibilidade, incluindo contraste adequado, estados de foco e suporte a teclado.
                </p>
              </div>
              
              <div>
                <h4 className="mb-2 text-[var(--color-primary)]">Responsividade</h4>
                <p className="text-[var(--color-text-secondary)]">
                  Os componentes são responsivos e adaptam-se a diferentes tamanhos de tela. Utilize breakpoints padrão do Tailwind (sm, md, lg, xl).
                </p>
              </div>

              <div>
                <h4 className="mb-2 text-[var(--color-primary)]">Espaçamento</h4>
                <p className="text-[var(--color-text-secondary)]">
                  Mantenha espaçamento consistente utilizando múltiplos de 4px (escala do Tailwind). Evite espaçamentos arbitrários.
                </p>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
}
