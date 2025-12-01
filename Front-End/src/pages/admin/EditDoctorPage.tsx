import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { PageHeader } from '../../components/PageHeader';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Select } from '../../components/Select';
import { Textarea } from '../../components/Textarea';
import { Card } from '../../components/Card';
import { useParams } from 'react-router-dom';

interface EditDoctorPageProps {
  onBack: () => void;
  onSave: () => void;
}

export function EditDoctorPage({ onBack, onSave }: EditDoctorPageProps) {
  // Pega o ID da URL (ex: /admin/doctors/edit/1)
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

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

  // 1. Buscar dados do médico ao carregar a página
  useEffect(() => {
    async function fetchDoctor() {
      if (!id) return;
      
      try {
        setLoading(true);
        const response = await axios.get(`http://localhost:8080/doctors/${id}`);
        const doc = response.data;

        // Preenche o formulário com os dados vindos do Back-end
        setFormData({
          name: doc.fullName || '', // Mapeia fullName -> name
          specialty: doc.specialty || '',
          crm: doc.crm || '',
          phone: doc.phone || '',
          email: doc.email || '',
          imageUrl: doc.image || '', // Mapeia image -> imageUrl
          notes: doc.notes || '', // Caso sua API não tenha notes, virá vazio
          status: doc.status || 'active',
        });
      } catch (error) {
        console.error('Erro ao buscar médico:', error);
        alert('Erro ao carregar os dados do médico.');
        onBack();
      } finally {
        setLoading(false);
      }
    }

    fetchDoctor();
  }, [id, onBack]);

  // 2. Enviar alterações (PUT/PATCH)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const payload = {
        fullName: formData.name,
        specialty: formData.specialty,
      };

      await axios.patch(`http://localhost:8080/doctors/${id}`, payload);
      
      alert('Médico atualizado com sucesso!');
      onSave();

    } catch (error) {
      console.error('Erro ao atualizar médico:', error);
      alert('Ocorreu um erro ao salvar as alterações.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Carregando dados do médico...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4 bg-[var(--color-background)]">
      <div className="max-w-4xl mx-auto">
        <PageHeader title="Editar Médico" onBack={onBack} />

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
                required
              />

              <Input
                label="CRM"
                type="text"
                placeholder="CRM/UF 123456"
                value={formData.crm}
                onChange={(e) => setFormData({ ...formData, crm: e.target.value })}
              />

              <Input
                label="Telefone"
                type="tel"
                placeholder="(11) 98765-4321"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />

              <Input
                label="E-mail"
                type="email"
                placeholder="medico@clinica.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />

              <Select
                label="Status"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                options={statusOptions}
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
              <Button type="button" variant="outline" onClick={onBack} fullWidth disabled={saving}>
                Cancelar
              </Button>
              <Button type="submit" fullWidth disabled={saving}>
                {saving ? 'Salvando...' : 'Salvar Alterações'}
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}