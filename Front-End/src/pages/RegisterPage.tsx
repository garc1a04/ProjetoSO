import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { User, Mail, Phone, Lock, Calendar, ArrowLeft } from 'lucide-react';

interface RegisterPageProps {
  onRegister: () => void;
  onNavigateToLogin: () => void;
  onBack?: () => void;
}

export function RegisterPage({ onRegister, onNavigateToLogin, onBack }: RegisterPageProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({
    confirmPassword: '',
    password: '',
    backend: '',
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));

    if (field === 'confirmPassword') {
      if (value !== formData.password) {
        setErrors(prev => ({ ...prev, confirmPassword: 'As senhas não coincidem' }));
      } else {
        setErrors(prev => ({ ...prev, confirmPassword: '' }));
      }
    }

    if (field === 'password') {
      if (value.length > 0 && value.length < 6) {
        setErrors(prev => ({ ...prev, password: 'A senha deve ter pelo menos 6 caracteres' }));
      } else {
        setErrors(prev => ({ ...prev, password: '' }));
      }

      if (formData.confirmPassword && value !== formData.confirmPassword) {
        setErrors(prev => ({ ...prev, confirmPassword: 'As senhas não coincidem' }));
      } else {
        setErrors(prev => ({ ...prev, confirmPassword: '' }));
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors(prev => ({ ...prev, backend: '' }));

    if (errors.password || errors.confirmPassword) return;

    setLoading(true);

    try {
      const response = await fetch('http://localhost:8080/patients', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          password: formData.password,
          phone: formData.phone,
          birthdate: new Date().toISOString()
        }),
      });

      const data = await response.json();

      console.log(data);
      if (!response.ok) {
        setErrors(prev => ({ ...prev, backend: data.message || 'Erro ao criar conta' }));
        setLoading(false);
        return;
      }

      onRegister();
    } catch (err) {
      setErrors(prev => ({ ...prev, backend: 'Falha na conexão com o servidor' }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl">
        
        {onBack && (
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Voltar</span>
          </button>
        )}

        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[var(--color-primary)] rounded-2xl mb-4">
            <Calendar className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-[var(--color-primary)] mb-2">Criar Nova Conta</h1>
          <p className="text-[var(--color-text-secondary)]">Preencha seus dados para começar a agendar</p>
        </div>

        <Card padding="lg">
          <form onSubmit={handleSubmit} className="space-y-5">

            {errors.backend && (
              <p className="text-red-500 text-sm text-center">{errors.backend}</p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Input
                type="text"
                label="Nome Completo"
                placeholder="João da Silva"
                icon={<User className="w-5 h-5" />}
                value={formData.fullName}
                onChange={(e) => handleChange('fullName', e.target.value)}
                required
              />

              <Input
                type="email"
                label="E-mail"
                placeholder="seu@email.com"
                icon={<Mail className="w-5 h-5" />}
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                required
              />
            </div>

            <Input
              type="tel"
              label="Telefone"
              placeholder="(11) 99999-9999"
              icon={<Phone className="w-5 h-5" />}
              value={formData.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              helperText="Será usado para confirmação de consultas"
              required
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Input
                type="password"
                label="Senha"
                placeholder="••••••••"
                icon={<Lock className="w-5 h-5" />}
                value={formData.password}
                onChange={(e) => handleChange('password', e.target.value)}
                error={errors.password}
                helperText={!errors.password ? 'Mínimo de 6 caracteres' : undefined}
                required
              />

              <Input
                type="password"
                label="Confirmar Senha"
                placeholder="••••••••"
                icon={<Lock className="w-5 h-5" />}
                value={formData.confirmPassword}
                onChange={(e) => handleChange('confirmPassword', e.target.value)}
                error={errors.confirmPassword}
                required
              />
            </div>

            <div className="pt-2">
              <Button type="submit" fullWidth disabled={loading}>
                {loading ? 'Criando...' : 'Criar Conta'}
              </Button>
            </div>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-[var(--color-text-secondary)]">
              Já tem uma conta?{' '}
              <button 
                onClick={onNavigateToLogin} 
                className="text-[var(--color-primary)] hover:underline"
              >
                Faça login
              </button>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
