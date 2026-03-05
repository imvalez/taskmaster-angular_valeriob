import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

type TaskStatus = 'todo' | 'in_progress' | 'done';
type TaskPriority = 'low' | 'medium' | 'high';

interface TaskItem {
  id: number;
  title: string;
  project: string;
  status: TaskStatus;
  priority: TaskPriority;
  createdAt: string;
}

interface TaskState {
  projects: string[];
  tasks: TaskItem[];
}

const STORAGE_KEY = 'taskmaster-angular.state';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'TaskMaster Angular';

  projects: string[] = ['Personal'];
  tasks: TaskItem[] = [];

  newProjectName = '';
  selectedProject = 'Personal';
  newTaskTitle = '';
  newTaskPriority: TaskPriority = 'medium';

  filterStatus: 'all' | TaskStatus = 'all';
  searchTerm = '';

  constructor() {
    this.loadState();
  }

  addProject(): void {
    const cleaned = this.newProjectName.trim();
    if (!cleaned || this.projects.includes(cleaned)) {
      return;
    }

    this.projects = [...this.projects, cleaned];
    this.selectedProject = cleaned;
    this.newProjectName = '';
    this.saveState();
  }

  addTask(): void {
    const cleanedTitle = this.newTaskTitle.trim();
    if (!cleanedTitle) {
      return;
    }

    const task: TaskItem = {
      id: Date.now(),
      title: cleanedTitle,
      project: this.selectedProject,
      status: 'todo',
      priority: this.newTaskPriority,
      createdAt: new Date().toISOString(),
    };

    this.tasks = [task, ...this.tasks];
    this.newTaskTitle = '';
    this.newTaskPriority = 'medium';
    this.saveState();
  }

  cycleStatus(task: TaskItem): void {
    const map: Record<TaskStatus, TaskStatus> = {
      todo: 'in_progress',
      in_progress: 'done',
      done: 'todo',
    };

    this.tasks = this.tasks.map((item) =>
      item.id === task.id ? { ...item, status: map[item.status] } : item,
    );
    this.saveState();
  }

  removeTask(taskId: number): void {
    this.tasks = this.tasks.filter((task) => task.id !== taskId);
    this.saveState();
  }

  getFilteredTasks(): TaskItem[] {
    return this.tasks.filter((task) => {
      const matchesStatus =
        this.filterStatus === 'all' || task.status === this.filterStatus;
      const term = this.searchTerm.trim().toLowerCase();
      const matchesTerm =
        term.length === 0 ||
        task.title.toLowerCase().includes(term) ||
        task.project.toLowerCase().includes(term);

      return matchesStatus && matchesTerm;
    });
  }

  getStatusLabel(status: TaskStatus): string {
    if (status === 'todo') return 'To do';
    if (status === 'in_progress') return 'In progress';
    return 'Done';
  }

  getPriorityLabel(priority: TaskPriority): string {
    if (priority === 'low') return 'Low';
    if (priority === 'medium') return 'Medium';
    return 'High';
  }

  getCountByStatus(status: TaskStatus): number {
    return this.tasks.filter((task) => task.status === status).length;
  }

  private loadState(): void {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return;
    }

    try {
      const parsed = JSON.parse(stored) as TaskState;
      if (Array.isArray(parsed.projects) && parsed.projects.length > 0) {
        this.projects = parsed.projects;
        this.selectedProject = parsed.projects[0];
      }
      if (Array.isArray(parsed.tasks)) {
        this.tasks = parsed.tasks;
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  private saveState(): void {
    const state: TaskState = {
      projects: this.projects,
      tasks: this.tasks,
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }
}
