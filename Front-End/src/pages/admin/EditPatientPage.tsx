import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { PageHeader } from '../../components/PageHeader';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Textarea } from '../../components/Textarea';
import { Card } from '../../components/Card';

interface EditPatientPageProps {
  onBack: () => void;
  onSave: () => void;
}

export function EditPatientPage({ onBack, onSave }: EditPatientPageProps) {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    birthdate: '',
  });

  // 1. Carregar dados do paciente
  useEffect(() => {
    async function fetchPatient() {
      if (!id) return;

      try {
        setLoading(true);
        const response = await axios.get(`http://localhost:8080/patients/${id}`);
        const patient = response.data;

        const formattedDate = patient.birthDate 
          ? (patient.birthDate.includes('T') ? patient.birthDate.split('T')[0] : patient.birthDate)
          : '';

        setFormData({
          fullName: patient.fullName || '',
          email: patient.email || '',
          phone: patient.phone || '',
          birthdate: formattedDate,
        });
      } catch (error) {
        console.error('Erro ao carregar paciente:', error);
        alert('Erro ao carregar dados do paciente.');
        onBack();
      } finally {
        setLoading(false);
      }
    }
    fetchPatient();
  }, [id, onBack]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      console.log(formData)
      await axios.patch(`http://localhost:8080/patients/${id}`, formData);
      alert('Paciente atualizado com sucesso!');
      onSave();
    } catch (error) {
      console.error('Erro ao atualizar:', error);
      alert('Erro ao salvar alterações.');
    }
  };

  if (loading) {
    return <div className="text-center py-12">Carregando dados do paciente...</div>;
  }

  return (
    <div className="min-h-screen py-8 px-4 bg-[var(--color-background)]">
      <div className="max-w-4xl mx-auto">
        <PageHeader title="Editar Paciente" onBack={onBack} />

        <Card padding="lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <h3 className="text-[var(--color-text-primary)] mb-4">Dados Pessoais</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Nome Completo"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  required
                />

                <Input
                  label="Data de Nascimento"
                  type="date"
                  value={formData.birthdate}
                  onChange={(e) => setFormData({ ...formData, birthdate: e.target.value })}
                />

                <Input
                  label="Telefone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />

                <Input
                  label="E-mail"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <Button type="button" variant="outline" onClick={onBack} fullWidth>
                Cancelar
              </Button>
              <Button type="submit" fullWidth>
                Salvar Alterações
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}