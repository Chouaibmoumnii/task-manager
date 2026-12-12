import { Request, Response } from "express";
import { createTaskSchema, updateTaskStatusSchema } from "../utils/validation";
import * as taskService from "../services/tasks.service";

export const getTasks = (req: Request, res: Response): void => {
  res.json(taskService.getAllTasks());
};

export const addTask = (req: Request, res: Response): void => {
  const result = createTaskSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ error: result.error.errors });
    return;
  }

  const { title, description } = result.data;
  const task = taskService.createTask(title, description);
  res.status(201).json(task);
};

export const removeTask = (req: Request, res: Response): void => {
  const success = taskService.deleteTask(req.params.id);
  if (!success) {
    res.status(404).json({ error: "Task not found" });
    return;
  }
  res.status(204).send();
};

export const updateStatus = (req: Request, res: Response): void => {
  const result = updateTaskStatusSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ error: result.error.errors });
    return;
  }

  const success = taskService.updateTaskStatus(
    req.params.id,
    result.data.status
  );
  if (!success) {
    res.status(404).json({ error: "Task not found" });
    return;
  }

  res.status(204).send();
};
