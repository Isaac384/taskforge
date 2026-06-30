import { Task } from "../types/task";
import { taskRepository } from "../repositories/taskRepository";

export const taskService = {
  create(task: Task) {
    taskRepository.create(task);
  },

  getAll(): Task[] {
    return taskRepository.getAll();
  },

  toggle(task: Task) {
    if (!task.id) return;

    taskRepository.toggle(
      task.id,
      task.completed ?? 0
    );
  },

  delete(id: number) {
    taskRepository.delete(id);
  },

  getDashboardStats() {
    const pending = taskRepository.getPendingCount();
    const completed = taskRepository.getCompletedCount();

    const total = pending + completed;

    const productivity =
      total === 0
        ? 0
        : Math.round((completed / total) * 100);

    return {
      pending,
      completed,
      productivity,
    };
  },
};