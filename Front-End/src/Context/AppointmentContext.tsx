import React, { createContext, useContext, useState, ReactNode } from 'react';

interface AppointmentData {
  doctorId: number | null;
  scheduleId: number | null;
  doctorName?: string;
  date: string | null;
  time: string | null;
  problem: string;
  medicalHistory?: string;
}

interface AppointmentContextType {
  data: AppointmentData;
  updateData: (newData: Partial<AppointmentData>) => void;
  resetData: () => void;
}

const AppointmentContext = createContext<AppointmentContextType | undefined>(undefined);

export function AppointmentProvider({ children }: { children: ReactNode }) {
  const initialState: AppointmentData = {
    doctorId: null,
    scheduleId: null,
    date: null,
    time: null,
    problem: '',
    medicalHistory: ''
  };

  const [data, setData] = useState<AppointmentData>(initialState);

  const updateData = (newData: Partial<AppointmentData>) => {
    setData((prev) => ({ ...prev, ...newData }));
  };

  const resetData = () => {
    setData(initialState);
  };

  return (
    <AppointmentContext.Provider value={{ data, updateData, resetData }}>
        {children}
    </AppointmentContext.Provider>
  );
}

export const useAppointment = () => {
  const context = useContext(AppointmentContext);
  if (!context) {
    throw new Error('useAppointment deve ser usado dentro de um AppointmentProvider');
  }
  return context;
};