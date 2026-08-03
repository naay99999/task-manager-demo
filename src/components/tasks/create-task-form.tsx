"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { createTask } from "@/lib/actions/tasks";

const formSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(200),
  description: z.string().trim().max(2000),
  dueDate: z.string(),
});

type FormValues = z.infer<typeof formSchema>;

export function CreateTaskForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { title: "", description: "", dueDate: "" },
  });

  async function onSubmit(values: FormValues) {
    const result = await createTask({
      title: values.title,
      description: values.description || undefined,
      dueDate: values.dueDate || undefined,
    });
    if (result.error) {
      toast.add({
        title: "Could not create task",
        description: result.error,
        type: "error",
      });
      return;
    }
    reset();
    toast.add({ title: "Task created", type: "success" });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <FieldGroup>
        <Field data-invalid={errors.title ? true : undefined}>
          <FieldLabel htmlFor="title">Title</FieldLabel>
          <Input
            id="title"
            placeholder="What needs to be done?"
            aria-invalid={!!errors.title}
            {...register("title")}
          />
          <FieldError errors={[errors.title]} />
        </Field>
        <Field data-invalid={errors.description ? true : undefined}>
          <FieldLabel htmlFor="description">Description</FieldLabel>
          <Textarea
            id="description"
            placeholder="Optional details"
            rows={2}
            aria-invalid={!!errors.description}
            {...register("description")}
          />
          <FieldError errors={[errors.description]} />
        </Field>
        <Field data-invalid={errors.dueDate ? true : undefined}>
          <FieldLabel htmlFor="dueDate">Due date</FieldLabel>
          <Input
            id="dueDate"
            type="date"
            className="w-fit"
            aria-invalid={!!errors.dueDate}
            {...register("dueDate")}
          />
          <FieldError errors={[errors.dueDate]} />
        </Field>
        <div>
          <Button type="submit">Add task</Button>
        </div>
      </FieldGroup>
    </form>
  );
}
