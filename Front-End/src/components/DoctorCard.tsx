import React from 'react';
import { Card } from './Card';

interface DoctorCardProps {
  id: string;
  name: string;
  specialty: string;
  image: string;
  selected?: boolean;
  onClick?: () => void;
}

export function DoctorCard({ name, specialty, image, selected = false, onClick }: DoctorCardProps) {
  return (
    <Card 
      padding="md" 
      hover 
      className={`transition-all duration-200 border-2 ${
        selected 
          ? 'ring-4 ring-blue-100 border-[var(--color-primary)] bg-blue-50' 
          : 'border-transparent'
      }`}
      onClick={onClick}
    >
      <div className="flex items-center gap-4">
        <div className="relative">
          <div className={`w-16 h-16 rounded-full overflow-hidden ${selected ? 'ring-2 ring-[var(--color-primary)] ring-offset-2' : ''}`}>
            <img 
              src={image} 
              alt={name}
              className="w-full h-full object-cover"
            />

          </div>
          {selected && (
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-[var(--color-primary)] rounded-full flex items-center justify-center shadow-md">
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                <path d="M1 5L5 9L13 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          )}
        </div>
        <div className="flex-1">
          <h4 className={`mb-1 ${selected ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-primary)]'}`}>
            {name}
          </h4>
          <p className="text-[var(--color-text-secondary)] text-sm">{specialty}</p>
        </div>
      </div>
    </Card>
  );
}