import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { Mail, Lock, Calendar, ArrowLeft } from 'lucide-react';

interface LoginPageProps {
  onLogin: () => void;
  onNavigateToRegister: () => void;
  onBack?: () => void;
}

export function LoginPage({ onLogin, onNavigateToRegister, onBack }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const [loading, setLoading] = useState(false);
  const [backendError, setBackendError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBackendError('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:8080/patients/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          password
        }),
      });

      const data = await response.json();
      localStorage.setItem("user", JSON.stringify(data));

      if (!response.ok) {
        setBackendError(data.message || 'Credenciais inválidas');
        setLoading(false);
        return;
      }
      onLogin();

    } catch (err) {
      setBackendError('Falha na conexão com o servidor');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">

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
          <h1 className="text-[var(--color-primary)] mb-2">Sistema de Agendamento</h1>
          <p className="text-[var(--color-text-secondary)]">Agende suas consultas médicas de forma prática e rápida</p>
        </div>

        <Card padding="lg">
          <h3 className="text-center mb-6">Entrar na conta</h3>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* E-MAIL */}
            <Input
              type="email"
              label="E-mail"
              placeholder="seu@email.com"
              icon={<Mail className="w-5 h-5" />}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            {/* SENHA */}
            <Input
              type="password"
              label="Senha"
              placeholder="••••••••"
              icon={<Lock className="w-5 h-5" />}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {/* LEMBRAR-ME */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-[var(--color-border)] text-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]"
                />
                <span className="text-sm text-[var(--color-text-secondary)]">Lembrar-me</span>
              </label>

              <button type="button" className="text-sm text-[var(--color-primary)] hover:underline">
                Esqueceu a senha?
              </button>
            </div>

            {/* ERRO DO BACKEND */}
            {backendError && (
              <p className="text-red-500 text-sm text-center">{backendError}</p>
            )}

            {/* BOTÃO */}
            <Button type="submit" fullWidth disabled={loading}>
              {loading ? 'Entrando...' : 'Entrar'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-[var(--color-text-secondary)]">
              Não tem uma conta?{' '}
              <button
                onClick={onNavigateToRegister}
                className="text-[var(--color-primary)] hover:underline"
              >
                Cadastre-se
              </button>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}