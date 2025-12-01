import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, Navigate, useParams } from 'react-router-dom';
import { AppointmentProvider, useAppointment } from './Context/AppointmentContext';

// Entry
import { SelectAccessTypePage } from './pages/SelectAccessTypePage';

// User
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { UserHomePage } from './pages/UserHomePage';
import { SelectDoctorPage } from './pages/SelectDoctorPage';
import { SelectTimePage } from './pages/SelectTimePage';
import { DescribeProblemPage } from './pages/DescribeProblemPage';
import { ConfirmationPage } from './pages/ConfirmationPage';

// Admin
import { AdminLoginPage } from './pages/AdminLoginPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

import { ListDoctorsPage } from './pages/admin/ListDoctorsPage';
import { AddDoctorPage } from './pages/admin/AddDoctorPage';
import { EditDoctorPage } from './pages/admin/EditDoctorPage';

import { ListSchedulesPage } from './pages/admin/ListSchedulesPage';
import { AddSchedulePage } from './pages/admin/AddSchedulePage';
import { EditSchedulePage } from './pages/admin/EditSchedulePage';

import { ListAppointmentsPage, ViewAppointmentPage } from './pages/admin/ListAppointmentPage';

import { ListPatientsPage } from './pages/admin/ListPatientsPage';
import { AddPatientPage } from './pages/admin/AddPatientPage';
import { EditPatientPage } from './pages/admin/EditPatientPage';

import { DesignSystemPage } from './pages/DesignSystemPage';
import { EditAppointmentPage } from './pages/admin/EditAppointment';

export default function App() {
  return (
    <BrowserRouter>
      {/* O Provider envolve as rotas para salvar os dados */}
      <AppointmentProvider>
        <MainRouter />
      </AppointmentProvider>
    </BrowserRouter>
  );
}

// --- WRAPPER PARA A PÁGINA DE HORÁRIOS ---
// Esse componente serve para pegar o ID da URL e passar como prop para a página
function SelectTimePageWrapper() {
  const { doctorId } = useParams(); // Pega o :doctorId da URL
  const navigate = useNavigate();
  const { updateData } = useAppointment();

  return (
    <SelectTimePage 
      doctorId={Number(doctorId)} // Converte string para number
      onBack={() => navigate('/user/select-doctor')}
      onNext={(date, time, scheduleId) => {
        updateData({doctorId: Number(doctorId), date, time, scheduleId});
        navigate('/user/describe-problem');
      }}
    />
  );
}

function MainRouter() {
  const navigate = useNavigate();
  const { data, updateData, resetData } = useAppointment();

  return (
    <Routes>
      <Route 
        path="/" 
        element={
          <SelectAccessTypePage 
            onSelectAdmin={() => navigate('/admin/login')} 
            onSelectUser={() => navigate('/user/login')}
          />
        } 
      />

      <Route 
        path="/user/login" 
        element={
          <LoginPage 
            onLogin={() => navigate('/user/home')} 
            onNavigateToRegister={() => navigate('/user/register')} 
            onBack={() => navigate('/')} 
          />
        } 
      />
      <Route 
        path="/user/register" 
        element={
          <RegisterPage 
            onNavigateToLogin={() => navigate('/user/login')} 
            onRegister={() => navigate('/user/home')} 
            onBack={() => navigate('/')} 
          />
        } 
      />

      {/* --- HOME DO USUÁRIO --- */}
      <Route 
        path="/user/home" 
        element={
          <UserHomePage 
            onEditProfile={() => console.log('Ir para perfil')} 
            onLogout={() => {
              resetData();
              navigate('/');
            }} 
            onNewAppointment={() => {
              resetData();
              navigate('/user/select-doctor');
            }}
          />
        } 
      />
      
      {/* --- FLUXO DE AGENDAMENTO (WIZARD) --- */}
      
      {/* Passo 1: Selecionar Médico */}
      <Route 
        path="/user/select-doctor" 
        element={
          <SelectDoctorPage 
            onBack={() => navigate('/user/home')} 
            onNext={(doctorId) => {

              updateData({ doctorId });
              navigate(`/user/schedule/${doctorId}`);
            }} 
          />
        } 
      />

      {/* Passo 2: Selecionar Horário (Usa o Wrapper criado acima) */}
      <Route 
        path="/user/schedule/:doctorId" 
        element={<SelectTimePageWrapper />} 
      />
      
      {/* Passo 3: Descrever Problema */}
      <Route 
        path="/user/describe-problem" 
        element={
          <DescribeProblemPage 
            onBack={() => navigate(-1)} // Volta 1 página (para o calendário)
            onConfirm={(problem, medicalHistory) => {
              updateData({ problem, medicalHistory });

              console.log(problem,medicalHistory);
              navigate('/user/confirmation');
            }} 
          />
        } 
      />

      {/* Passo 4: Confirmação Final */}
      <Route 
        path="/user/confirmation" 
        element={
          <ConfirmationPage 
            date={data.date || ''} 
            time={data.time || ''}
            doctorName={data.doctorName || 'Médico Selecionado'} 
            onGoHome={() => navigate('/user/home')} 
          />
        } 
      />

      <Route 
        path="/admin/login" 
        element={
          <AdminLoginPage 
            onBack={() => navigate('/')} 
            onLogin={() => navigate('/admin/dashboard')} 
          />
        } 
      />
      
      <Route 
        path="/admin/dashboard" 
        element={
          <AdminDashboardPage 
            onLogout={() => navigate('/')} 
            onManageAppointments={() => navigate('/admin/appointments')} 
            onManageDoctors={() => navigate('/admin/doctors')} 
            onManagePatients={() => navigate('/admin/patients')} 
            onManageSchedules={() => navigate('/admin/schedules')} 
          />
        } 
      />
      
      <Route 
        path="/admin/doctors" 
        element={
          <ListDoctorsPage 
            onAdd={() => navigate('/admin/doctors/add')} 
            onBack={() => navigate('/admin/dashboard')} 
            onDelete={(id) => console.log('Deletar médico', id)} 
            onEdit={(id) => navigate(`/admin/doctors/edit/${id}`)} 
          />
        } 
      />

      <Route 
        path="/admin/doctors/add" 
        element={
          <AddDoctorPage
            onSave={() => navigate('/admin/dashboard')}
            onBack={() => navigate('/admin/dashboard')} 
          />
        } 
      />

      <Route 
        path="/admin/doctors/edit/:id" 
        element={
          <EditDoctorPage
            doctorId=''
            onSave={() => navigate('/admin/dashboard')}
            onBack={() => navigate('/admin/dashboard')} 
          />
        }
      />

      <Route 
        path="/admin/schedules" 
        element={
          <ListSchedulesPage
            onAdd={() => navigate('/admin/schedules/add')}
            onDelete={() => navigate('/admin/schedules')}
            onEdit={(id) => navigate(`/admin/schedules/edit/${id}`)}
            onBack={() => navigate('/admin/dashboard')} 
          />
        }
      />

        <Route 
          path="/admin/schedules/add" 
          element={
            <AddSchedulePage 
              onBack={() => navigate('/admin/schedules')}
              onSave={() => navigate('/admin/schedules')}
            />
          }
        />

        <Route 
          path="/admin/schedules/edit/:id" 
          element={
            <EditSchedulePage 
              onBack={() => navigate('/admin/schedules')}
              onSave={() => navigate('/admin/schedules')}
            />
          }
        />

      <Route 
        path="/admin/patients" 
        element={
          <ListPatientsPage
            onAdd={() => navigate('/admin/patients/add')} 
            onDelete={() => navigate('/admin/patients')}
            onEdit={(id) => navigate(`/admin/patients/edit/${id}`)}
            onBack={() => navigate('/admin/dashboard')}
          />
        }
      />      

      <Route 
      path="/admin/patients/add" 
      element={
        <AddPatientPage 
          onBack={() => navigate('/admin/patients')}
          onSave={() => navigate('/admin/patients')}
        />
      }
      />

      <Route 
        path="/admin/patients/edit/:id" 
        element={
          <EditPatientPage 
            onBack={() => navigate('/admin/patients')}
            onSave={() => navigate('/admin/patients')}
          />
        }
      />

      <Route 
        path="/admin/appointments" 
        element={
          <ListAppointmentsPage 
            onBack={() => navigate('/admin/dashboard')}
            onEdit={(id) => navigate(`/admin/appointments/${id}`)}
          />
        }
      />

      <Route 
        path="/admin/appointments/:id" 
        element={
          <EditAppointmentPage 
            appointmentId=''
            onBack={() => navigate('/admin/appointments')}
            onSave={() => navigate('/admin/appointments')}
          />
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}