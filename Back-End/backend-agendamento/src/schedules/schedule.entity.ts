import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToOne, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { Doctor } from '../doctors/doctor.entity';
import { Appointment } from "../appointments/appointment.entity"

@Entity()
export class Schedule {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Doctor, d => d.schedules, { eager: false })
  doctor: Doctor;

  @Column({ type: 'date' })
  date: string;

  @Column()
  startTime: string;

  @Column()
  endTime: string;

  @Column({ default: false })
  isBooked: boolean;

  @OneToMany(() => Appointment, appt => appt.schedule)
  appointments: Appointment[];

  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}