import { Controller, Get, Post, Put, Delete, Body, Param, ParseIntPipe } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import type { Task } from './interfaces/task.interface';

@Controller('tasks')
export class TasksController {
    // Inyección de dependencias
    constructor(private readonly taskService: TasksService) { }

    // GET /tasks - Obtener todas las tareas
    @Get()
    findAll(): Task[] {
        return this.taskService.findAll();
    }

    // GET /tasks/:id - Obtener una tarea por ID
    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number): Task {
        return this.taskService.findOne(id);
    }

    // POST /tasks - Crear una nueva tarea
    @Post()
    create(@Body() createTaskDto: CreateTaskDto): Task {
        return this.taskService.create(createTaskDto);
    }

    // PUT /tasks/:id - Actualiza una tarea 
    @Put(':id')
    update(@Param('id', ParseIntPipe) id: number, @Body() UpdateTaskDto: UpdateTaskDto): Task {
        return this.taskService.update(id, UpdateTaskDto);
    }

    // DELETE /tasks/:id - Elimina una tarea
    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number): { message: string } {
        return this.taskService.remove(id);
    }

}
