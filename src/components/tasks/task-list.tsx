import { DeleteTaskButton } from "@/components/tasks/delete-task-button";
import { EditTaskDialog } from "@/components/tasks/edit-task-dialog";
import { TaskStatusSelect } from "@/components/tasks/task-status-select";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@/components/ui/item";
import type { Task } from "@/generated/prisma/client";

export function TaskList({
  tasks,
  filtered = false,
}: {
  tasks: Task[];
  filtered?: boolean;
}) {
  if (tasks.length === 0) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyTitle>
            {filtered ? "No tasks match this filter" : "No tasks yet"}
          </EmptyTitle>
          <EmptyDescription>
            {filtered
              ? "Try a different status or switch back to All."
              : "Your tasks will show up here once you create them."}
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  return (
    <ItemGroup className="gap-2">
      {tasks.map((task) => (
        <Item key={task.id} variant="outline">
          <ItemContent>
            <ItemTitle>{task.title}</ItemTitle>
            {task.description && (
              <ItemDescription>{task.description}</ItemDescription>
            )}
          </ItemContent>
          <ItemActions>
            <TaskStatusSelect taskId={task.id} status={task.status} />
            <EditTaskDialog task={task} />
            <DeleteTaskButton taskId={task.id} taskTitle={task.title} />
          </ItemActions>
        </Item>
      ))}
    </ItemGroup>
  );
}
