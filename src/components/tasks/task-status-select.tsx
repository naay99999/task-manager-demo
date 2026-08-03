"use client";

import { useTransition } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "@/components/ui/toast";
import { updateTaskStatus } from "@/lib/actions/tasks";
import {
  TASK_STATUS_LABELS,
  TASK_STATUSES,
  type TaskStatus,
} from "@/lib/task-statuses";

const items = TASK_STATUSES.map((status) => ({
  label: TASK_STATUS_LABELS[status],
  value: status,
}));

export function TaskStatusSelect({
  taskId,
  status,
}: {
  taskId: number;
  status: string;
}) {
  const [isPending, startTransition] = useTransition();
  // DB stores status as a plain string — narrow it before handing to the Select
  const current = (TASK_STATUSES as readonly string[]).includes(status)
    ? (status as TaskStatus)
    : null;

  function handleChange(value: TaskStatus | null) {
    if (!value || value === status) {
      return;
    }
    startTransition(async () => {
      const result = await updateTaskStatus({ id: taskId, status: value });
      if (result.error) {
        toast.add({
          title: "Could not update status",
          description: result.error,
          type: "error",
        });
      }
    });
  }

  return (
    <Select items={items} value={current} onValueChange={handleChange}>
      <SelectTrigger
        size="sm"
        className="w-32"
        disabled={isPending}
        aria-label="Task status"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {items.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
