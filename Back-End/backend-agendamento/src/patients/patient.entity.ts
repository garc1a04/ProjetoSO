import { Entity, PrimaryGeneratedColumn, Column, OneToMany, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Appointment } from '../appointments/appointment.entity';

@Entity()
export class Patient {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  fullName: string;

  @Column({ unique: true })
  email: string;

  @Column({ type: 'varchar', length:'255'})
  password: string;
  
  @Column({ type: 'varchar', length:'255'})
  phone: string;

  @Column({ type: 'date' })
  birthdate: string;

  @OneToMany(() => Appointment, a => a.patient, {onDelete: 'CASCADE'})
  appointments: Appointment[];

  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}