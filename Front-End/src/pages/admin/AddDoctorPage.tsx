import React, { useState } from 'react';
import axios from 'axios';
import { PageHeader } from '../../components/PageHeader';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Select } from '../../components/Select';
import { Textarea } from '../../components/Textarea';
import { Card } from '../../components/Card';

interface AddDoctorPageProps {
  onBack: () => void;
  onSave: () => void;
}

export function AddDoctorPage({ onBack, onSave }: AddDoctorPageProps) {
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    specialty: '',
    crm: '',
    phone: '',
    email: '',
    imageUrl: '',
    notes: '',
    status: 'active',
  });

  const specialties = [
    { value: 'Cardiologia', label: 'Cardiologia' },
    { value: 'Dermatologia', label: 'Dermatologia' },
    { value: 'Ortopedia', label: 'Ortopedia' },
    { value: 'Ginecologia', label: 'Ginecologia' },
    { value: 'Pediatria', label: 'Pediatria' },
    { value: 'Clínica Geral', label: 'Clínica Geral' },
    { value: 'Oftalmologia', label: 'Oftalmologia' },
    { value: 'Psiquiatria', label: 'Psiquiatria' },
  ];

  const statusOptions = [
    { value: 'active', label: 'Ativo' },
    { value: 'inactive', label: 'Inativo' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Mapear dados do formulário para o formato que a API espera
      const payload = {
        fullName: formData.name, // Front usa 'name', Back usa 'fullName'
        specialty: formData.specialty,
        crm: formData.crm,
        phone: formData.phone,
        email: formData.email,
        image: formData.imageUrl,
        // notes: formData.notes, // Verifique se sua Entity Doctor tem esse campo
        status: formData.status
      };

      await axios.post('http://localhost:8080/doctors', payload);
      
      alert('Médico cadastrado com sucesso!');
      onSave(); // Volta para a lista

    } catch (error) {
      console.error('Erro ao salvar médico:', error);
      alert('Ocorreu um erro ao salvar o médico. Verifique os dados.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-8 px-4 bg-[var(--color-background)]">
      <div className="max-w-4xl mx-auto">
        <PageHeader title="Adicionar Novo Médico" onBack={onBack} />

        <Card padding="lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Nome Completo"
                type="text"
                placeholder="Dr. Nome do Médico"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />

              <Select
                label="Especialidade"
                value={formData.specialty}
                onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                options={specialties}
                placeholder="Selecione a especialidade"
                required
              />

              <Input
                label="Telefone"
                type="tel"
                placeholder="(11) 98765-4321"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
              />

              <Input
                label="E-mail"
                type="email"
                placeholder="medico@clinica.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>

            <Input
              label="URL da Foto (opcional)"
              type="url"
              placeholder="https://exemplo.com/foto.jpg"
              value={formData.imageUrl}
              onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
            />

            <Textarea
              label="Observações (opcional)"
              placeholder="Informações adicionais sobre o médico..."
              rows={4}
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            />

            <div className="flex gap-4 pt-4">
              <Button type="button" variant="outline" onClick={onBack} fullWidth disabled={loading}>
                Cancelar
              </Button>
              <Button type="submit" fullWidth disabled={loading}>
                {loading ? 'Salvando...' : 'Salvar Médico'}
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}