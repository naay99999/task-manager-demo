"use client";

import { usePathname, useRouter } from "next/navigation";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  TASK_STATUS_LABELS,
  TASK_STATUSES,
  type TaskStatus,
} from "@/lib/task-statuses";

const ALL = "ALL";

export function TaskFilter({ active }: { active: TaskStatus | null }) {
  const router = useRouter();
  const pathname = usePathname();

  function handleChange(value: string[]) {
    const next = value[0];
    if (!next || next === ALL) {
      router.replace(pathname);
      return;
    }
    router.replace(`${pathname}?status=${next}`);
  }

  return (
    <ToggleGroup
      value={[active ?? ALL]}
      onValueChange={handleChange}
      spacing={2}
      aria-label="Filter tasks by status"
    >
      <ToggleGroupItem value={ALL}>All</ToggleGroupItem>
      {TASK_STATUSES.map((status) => (
        <ToggleGroupItem key={status} value={status}>
          {TASK_STATUS_LABELS[status]}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
