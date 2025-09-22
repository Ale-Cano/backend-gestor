import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './entities/task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';


@Injectable()
export class TasksService {
constructor(
@InjectRepository(Task) private repo: Repository<Task>,
) {}


async create(userId: number, dto: CreateTaskDto) {
const task = this.repo.create({ ...dto, owner: { id: userId } as any });
return this.repo.save(task);
}


findAll(userId: number) {
return this.repo.find({ where: { owner: { id: userId } }, order: { createdAt: 'DESC' } });
}


async findOne(userId: number, id: number) {
const task = await this.repo.findOne({ where: { id, owner: { id: userId } } });
if (!task) throw new NotFoundException('Task no encontrada');
return task;
}


async update(userId: number, id: number, dto: UpdateTaskDto) {
const task = await this.repo.findOne({ where: { id }, relations: { owner: true } });
if (!task) throw new NotFoundException('Task no encontrada');
if (task.owner.id !== userId) throw new ForbiddenException('Sin permiso');


Object.assign(task, dto);
return this.repo.save(task);
}


async remove(userId: number, id: number) {
const task = await this.repo.findOne({ where: { id }, relations: { owner: true } });
if (!task) throw new NotFoundException('Task no encontrada');
if (task.owner.id !== userId) throw new ForbiddenException('Sin permiso');


await this.repo.remove(task);
return { message: 'Eliminada' };
}
}