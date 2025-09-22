import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from '../../auth/entities/user.entity';


@Entity('tasks')
export class Task {
@PrimaryGeneratedColumn()
id: number;


@Column()
title: string;


@Column({ nullable: true })
description?: string;


@Column({ default: false })
done: boolean;


@ManyToOne(() => User, (user) => user.tasks, { onDelete: 'CASCADE' })
owner: User;


@CreateDateColumn()
createdAt: Date;


@UpdateDateColumn()
updatedAt: Date;
}