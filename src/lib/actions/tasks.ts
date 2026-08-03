"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

import { TASK_STATUSES } from "@/lib/task-statuses";

const createTaskSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(200),
  description: z.string().trim().max(2000).optional(),
  dueDate: z.iso.date("Invalid date").optional(),
});

export type CreateTaskInput = z.infer<typeof createTaskSchema>;

export async function createTask(input: CreateTaskInput) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return { error: "You must be signed in to create a task." };
  }

  const parsed = createTaskSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  await prisma.task.create({
    data: {
      title: parsed.data.title,
      description: parsed.data.description || null,
      dueDate: parsed.data.dueDate ? new Date(parsed.data.dueDate) : null,
      userId: session.user.id,
    },
  });

  revalidatePath("/");
  return { success: true };
}

const updateTaskSchema = z.object({
  id: z.number().int(),
  title: z.string().trim().min(1, "Title is required").max(200),
  description: z.string().trim().max(2000).optional(),
  dueDate: z.iso.date("Invalid date").optional(),
});

export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;

export async function updateTask(input: UpdateTaskInput) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return { error: "You must be signed in to update a task." };
  }

  const parsed = updateTaskSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  // updateMany + userId in the filter enforces ownership in a single query
  const { count } = await prisma.task.updateMany({
    where: { id: parsed.data.id, userId: session.user.id },
    data: {
      title: parsed.data.title,
      description: parsed.data.description || null,
      dueDate: parsed.data.dueDate ? new Date(parsed.data.dueDate) : null,
    },
  });
  if (count === 0) {
    return { error: "Task not found." };
  }

  revalidatePath("/");
  return { success: true };
}

const deleteTaskSchema = z.object({
  id: z.number().int(),
});

export type DeleteTaskInput = z.infer<typeof deleteTaskSchema>;

export async function deleteTask(input: DeleteTaskInput) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return { error: "You must be signed in to delete a task." };
  }

  const parsed = deleteTaskSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  const { count } = await prisma.task.deleteMany({
    where: { id: parsed.data.id, userId: session.user.id },
  });
  if (count === 0) {
    return { error: "Task not found." };
  }

  revalidatePath("/");
  return { success: true };
}

const updateTaskStatusSchema = z.object({
  id: z.number().int(),
  status: z.enum(TASK_STATUSES),
});

export type UpdateTaskStatusInput = z.infer<typeof updateTaskStatusSchema>;

export async function updateTaskStatus(input: UpdateTaskStatusInput) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return { error: "You must be signed in to update a task." };
  }

  const parsed = updateTaskStatusSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  // updateMany + userId in the filter enforces ownership in a single query
  const { count } = await prisma.task.updateMany({
    where: { id: parsed.data.id, userId: session.user.id },
    data: { status: parsed.data.status },
  });
  if (count === 0) {
    return { error: "Task not found." };
  }

  revalidatePath("/");
  return { success: true };
}
