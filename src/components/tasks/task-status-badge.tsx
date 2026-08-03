import { Badge } from "@/components/ui/badge";

const STATUS_LABELS: Record<string, string> = {
  TODO: "To do",
  IN_PROGRESS: "In progress",
  DONE: "Done",
};

const STATUS_VARIANTS: Record<
  string,
  React.ComponentProps<typeof Badge>["variant"]
> = {
  TODO: "outline",
  IN_PROGRESS: "secondary",
  DONE: "default",
};

export function TaskStatusBadge({ status }: { status: string }) {
  return (
    <Badge variant={STATUS_VARIANTS[status] ?? "outline"}>
      {STATUS_LABELS[status] ?? status}
    </Badge>
  );
}
