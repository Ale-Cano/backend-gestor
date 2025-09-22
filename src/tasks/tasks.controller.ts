import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { GetUser } from '../common/decorators/get-user.decorator';


@Controller('tasks')
@UseGuards(JwtAuthGuard)
export class TasksController {
constructor(private readonly tasksService: TasksService) {}


@Post()
create(@GetUser() user: any, @Body() dto: CreateTaskDto) {
return this.tasksService.create(user.id, dto);
}


@Get()
findAll(@GetUser() user: any) {
return this.tasksService.findAll(user.id);
}


@Get(':id')
findOne(@GetUser() user: any, @Param('id') id: string) {
return this.tasksService.findOne(user.id, +id);
}


@Patch(':id')
update(@GetUser() user: any, @Param('id') id: string, @Body() dto: UpdateTaskDto) {
return this.tasksService.update(user.id, +id, dto);
}


@Delete(':id')
remove(@GetUser() user: any, @Param('id') id: string) {
return this.tasksService.remove(user.id, +id);
}
}