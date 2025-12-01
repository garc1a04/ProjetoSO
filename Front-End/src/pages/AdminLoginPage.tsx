import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { Mail, Lock, ArrowLeft, ShieldCheck } from 'lucide-react';

interface AdminLoginPageProps {
  onLogin: () => void;
  onBack: () => void;
}

export function AdminLoginPage({ onLogin, onBack }: AdminLoginPageProps) {
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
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
      localStorage.setItem("user_admin", JSON.stringify(data));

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
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Voltar</span>
        </button>

        <Card padding="lg">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShieldCheck className="w-10 h-10 text-purple-600" />
            </div>
            <h1 className="text-[var(--color-text-primary)] mb-2">Login Administrativo</h1>
            <p className="text-[var(--color-text-secondary)]">
              Acesse o painel de controle do sistema
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              type="email"
              label="E-mail"
              placeholder="admin@clinica.com"
              icon={<Mail className="w-5 h-5" />}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Input
              type="password"
              label="Senha"
              placeholder="Digite sua senha"
              icon={<Lock className="w-5 h-5" />}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-2 border-[var(--color-border)] text-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20"
                />
                <span className="text-sm text-[var(--color-text-secondary)]">Lembrar-me</span>
              </label>
            </div>

            {backendError && (
              <p className="text-red-500 text-sm text-center">{backendError}</p>
            )}

            <Button type="submit" fullWidth size="lg">
              Acessar Painel
            </Button>
          </form>

          <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <p className="text-sm text-amber-800">
              <strong>Acesso restrito:</strong> Esta área é exclusiva para administradores autorizados do sistema.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
