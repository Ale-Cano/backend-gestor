import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { Task } from '../../tasks/entities/task.entity';


@Entity('users')
export class User {
@PrimaryGeneratedColumn()
id: number;


@Column({ unique: true })
email: string;


@Column()
password: string; // hash


@CreateDateColumn()
createdAt: Date;


@UpdateDateColumn()
updatedAt: Date;


@OneToMany(() => Task, (task) => task.owner)
tasks: Task[];
}