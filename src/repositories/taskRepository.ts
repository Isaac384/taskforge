import { db } from "../database/database";
import { Task } from "../types/task";

export const taskRepository = {
  create(task: Task) {
    db.runSync(
      `INSERT INTO tasks (title, description, completed, created_at)
       VALUES (?, ?, ?, ?)`,
      [
        task.title,
        task.description ?? "",
        0,
        new Date().toISOString(),
      ]
    );
  },

  getAll(): Task[] {
    return db.getAllSync(
      `SELECT * FROM tasks ORDER BY created_at DESC`
    ) as Task[];
  },

  toggle(id: number, completed: number) {
    db.runSync(
      `UPDATE tasks
       SET completed = ?
       WHERE id = ?`,
      [completed ? 0 : 1, id]
    );
  },

  delete(id: number) {
    db.runSync(
      `DELETE FROM tasks
       WHERE id = ?`,
      [id]
    );
  },

  getPendingCount(): number {
    const result = db.getFirstSync<{ total: number }>(
      `SELECT COUNT(*) AS total
       FROM tasks
       WHERE completed = 0`
    );

    return result?.total ?? 0;
  },

  getCompletedCount(): number {
    const result = db.getFirstSync<{ total: number }>(
      `SELECT COUNT(*) AS total
       FROM tasks
       WHERE completed = 1`
    );

    return result?.total ?? 0;
  },
};