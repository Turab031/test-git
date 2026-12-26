import { Router, Request, Response } from "express";
import mongoose, { Schema, Document } from "mongoose";

export interface ITask extends Document {
  title: string;
  done: boolean;
}

const taskSchema = new Schema<ITask>(
  { title: { type: String, required: true }, done: { type: Boolean, default: false } },
  { timestamps: true }
);

export const Task = mongoose.model<ITask>("Task", taskSchema);

export async function createTask(req: Request, res: Response) {
  const task = await Task.create({ title: req.body.title });
  res.status(201).json(task);
}

export async function listTasks(_req: Request, res: Response) {
  res.json(await Task.find().sort({ createdAt: -1 }));
}

export async function getTask(req: Request, res: Response) {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json(task);
}

export async function updateTask(req: Request, res: Response) {
  const changes = { title: req.body.title, done: req.body.done };
  const task = await Task.findByIdAndUpdate(req.params.id, changes, { new: true });
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json(task);
}

export async function deleteTask(req: Request, res: Response) {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.status(204).end();
}

export const taskRouter = Router();
taskRouter.post("/", createTask);
taskRouter.get("/", listTasks);
taskRouter.get("/:id", getTask);
taskRouter.put("/:id", updateTask);
taskRouter.delete("/:id", deleteTask);