import { Injectable, NotFoundException } from '@nestjs/common';
import type { Task } from './interfaces/task.interface';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';


@Injectable()
export class TasksService {
    // Almacenamiento en memoria
    private tasks: Task[] = [];
    private idCounter = 1;

    // Obtener todas las tareas
    findAll(): Task[] {
        return this.tasks;
    }

    // Obtener una tarea por ID
    findOne(id: number): Task {
        const task = this.tasks.find((task) => task.id == id);

        if (!task) {
            throw new NotFoundException(`Tarea con ID ${id} no encontrada`);
        }

        return task;
    }

    // Crear nueva tarea
    create(createTaskDto: CreateTaskDto): Task {
        const newTask: Task = {
            id: this.idCounter++,
            title: createTaskDto.title,
            description: createTaskDto.description,
            completed: false,
            createdAt: new Date(),
        };

        this.tasks.push(newTask);
        return newTask;
    }

    // Actualizar una tarea existente 
    update(id: number, updateTaskDto: UpdateTaskDto): Task {
        const task = this.findOne(id);

        if (updateTaskDto.title !== undefined) {
            task.title = updateTaskDto.title;
        }

        if (updateTaskDto.description !== undefined) {
            task.description = updateTaskDto.description;
        }

        if (updateTaskDto.completed !== undefined) {
            task.completed = updateTaskDto.completed;
        }

        return task;
    }

    // Eliminar una tarea
    remove(id: number): { message: string } {
        const taskIndex = this.tasks.findIndex((task) => task.id === id);

        if (taskIndex === -1) {
            throw new NotFoundException(`Tarea con Id ${id} no encontrada`)
        }

        this.tasks.splice(taskIndex, 1);
        return { message: `Tarea con ID ${id} eliminada correctamente` }
    }
}
