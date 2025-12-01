import { Entity, PrimaryGeneratedColumn, ManyToOne, Column, CreateDateColumn, UpdateDateColumn, OneToOne, JoinColumn } from 'typeorm';
import { Patient } from '../patients/patient.entity';
import { Doctor } from '../doctors/doctor.entity';
import { Schedule } from '../schedules/schedule.entity';

@Entity()
export class Appointment {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => Patient, patient => patient.appointments, { eager: true })
    @JoinColumn({ name: 'patient_id' })
    patient: Patient;

    @ManyToOne(() => Doctor, doctor => doctor.appointments, { eager: true })
    @JoinColumn({ name: 'doctor_id' })
    doctor: Doctor;

    @ManyToOne(() => Schedule, schedule => schedule.appointments, { eager: true, onDelete: 'CASCADE', })
    @JoinColumn({ name: 'schedule_id' })
    schedule: Schedule;


    @Column({ type: 'varchar', length: 200, nullable: true })
    reason: string | null;

    @Column({
        type: 'enum',
        enum: ['SCHEDULED', 'CANCELED', 'COMPLETED'],
        default: 'SCHEDULED',
    })
    status: 'SCHEDULED' | 'CANCELED' | 'COMPLETED';
}
