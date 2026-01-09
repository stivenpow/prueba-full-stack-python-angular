import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from './services/task';
import { Task } from './models/task';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  // Activamos OnPush para mejorar el rendimiento
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App implements OnInit {
  // Fuente de verdad de las tareas
  private tasksSubject = new BehaviorSubject<Task[]>([]);
  // Observable que usaremos en el HTML con el pipe | async
  tasks$: Observable<Task[]> = this.tasksSubject.asObservable();

  taskForm: FormGroup;
  editingTaskId: number | null = null;

  constructor(private taskService: TaskService, private fb: FormBuilder) {
    this.taskForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: [''],
    });
  }

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.taskService.getTasks().subscribe((data) => {
      this.tasksSubject.next(data);
    });
  }

  // CREATE
  onSubmit() {
    if (this.taskForm.valid) {
      const newTask: Task = {
        title: this.taskForm.value.title,
        description: this.taskForm.value.description,
        completed: false,
      };

      this.taskService.createTask(newTask).subscribe({
        next: (response) => {
          this.taskForm.reset();
          // Añadimos la nueva tarea al inicio del flujo
          const currentTasks = [response, ...this.tasksSubject.value];
          this.tasksSubject.next(currentTasks);
        },
        error: (err) => console.error('Error al crear:', err),
      });
    }
  }

  // UPDATE (Estado)
  toggleComplete(task: Task) {
    if (task.id) {
      const nuevoEstado = !task.completed;
      this.taskService.updateTask(task.id, { completed: nuevoEstado }).subscribe({
        next: () => {
          const updatedTasks = this.tasksSubject.value.map((t) =>
            t.id === task.id ? { ...t, completed: nuevoEstado } : t
          );
          this.tasksSubject.next(updatedTasks);
        },
      });
    }
  }

  // MODO EDICIÓN
  startEdit(task: Task) {
    this.editingTaskId = task.id ?? null;
  }

  cancelEdit() {
    this.editingTaskId = null;
  }

  // UPDATE (Contenido)
  saveEdit(task: Task, newTitle: string, newDesc: string) {
    if (task.id && newTitle.trim().length >= 3) {
      this.taskService.updateTask(task.id, { title: newTitle, description: newDesc }).subscribe({
        next: () => {
          const updatedTasks = this.tasksSubject.value.map((t) =>
            t.id === task.id ? { ...t, title: newTitle, description: newDesc } : t
          );
          this.tasksSubject.next(updatedTasks);
          this.editingTaskId = null;
        },
        error: (err) => console.error('Error al editar:', err),
      });
    }
  }

  // DELETE
  deleteTask(id?: number) {
    if (id && confirm('¿Estás seguro de eliminar esta tarea?')) {
      this.taskService.deleteTask(id).subscribe({
        next: () => {
          const filteredTasks = this.tasksSubject.value.filter((t) => t.id !== id);
          this.tasksSubject.next(filteredTasks);
        },
      });
    }
  }
}
