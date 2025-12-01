import { Entity, PrimaryGeneratedColumn, Column, OneToMany, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Schedule } from "../schedules/schedule.entity"
import { Appointment } from "../appointments/appointment.entity";

@Entity()
export class Doctor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  fullName: string;

  @Column()
  specialty: string;

  @OneToMany(() => Schedule, s => s.doctor, { cascade: true })
  schedules: Schedule[];

  @OneToMany(() => Appointment, a => a.doctor)
  appointments: Appointment[];

  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}