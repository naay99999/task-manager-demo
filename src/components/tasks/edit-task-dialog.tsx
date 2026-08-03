"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import type { Task } from "@/generated/prisma/client";
import { updateTask } from "@/lib/actions/tasks";

const formSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(200),
  description: z.string().trim().max(2000),
  dueDate: z.string(),
});

function toDateInputValue(date: Date | null): string {
  return date ? date.toISOString().slice(0, 10) : "";
}

type FormValues = z.infer<typeof formSchema>;

export function EditTaskDialog({ task }: { task: Task }) {
  const [open, setOpen] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: task.title,
      description: task.description ?? "",
      dueDate: toDateInputValue(task.dueDate),
    },
  });

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (nextOpen) {
      reset({
        title: task.title,
        description: task.description ?? "",
        dueDate: toDateInputValue(task.dueDate),
      });
    }
  }

  async function onSubmit(values: FormValues) {
    const result = await updateTask({
      id: task.id,
      title: values.title,
      description: values.description || undefined,
      dueDate: values.dueDate || undefined,
    });
    if (result.error) {
      toast.add({
        title: "Could not update task",
        description: result.error,
        type: "error",
      });
      return;
    }
    setOpen(false);
    toast.add({ title: "Task updated", type: "success" });
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger render={<Button variant="ghost" size="sm" />}>
        Edit
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit task</DialogTitle>
          <DialogDescription>
            Update the title or description of this task.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)}>
          <FieldGroup>
            <Field data-invalid={errors.title ? true : undefined}>
              <FieldLabel htmlFor={`edit-title-${task.id}`}>Title</FieldLabel>
              <Input
                id={`edit-title-${task.id}`}
                aria-invalid={!!errors.title}
                {...register("title")}
              />
              <FieldError errors={[errors.title]} />
            </Field>
            <Field data-invalid={errors.description ? true : undefined}>
              <FieldLabel htmlFor={`edit-description-${task.id}`}>
                Description
              </FieldLabel>
              <Textarea
                id={`edit-description-${task.id}`}
                rows={3}
                aria-invalid={!!errors.description}
                {...register("description")}
              />
              <FieldError errors={[errors.description]} />
            </Field>
            <Field data-invalid={errors.dueDate ? true : undefined}>
              <FieldLabel htmlFor={`edit-due-${task.id}`}>Due date</FieldLabel>
              <Input
                id={`edit-due-${task.id}`}
                type="date"
                className="w-fit"
                aria-invalid={!!errors.dueDate}
                {...register("dueDate")}
              />
              <FieldError errors={[errors.dueDate]} />
            </Field>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting && <Spinner data-icon="inline-start" />}
                Save changes
              </Button>
            </DialogFooter>
          </FieldGroup>
        </form>
      </DialogContent>
    </Dialog>
  );
}
