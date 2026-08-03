import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { CreateTaskForm } from "@/components/tasks/create-task-form";
import { TaskFilter } from "@/components/tasks/task-filter";
import { TaskList } from "@/components/tasks/task-list";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { TASK_STATUSES, type TaskStatus } from "@/lib/task-statuses";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    redirect("/sign-in");
  }

  const { status } = await searchParams;
  const activeFilter =
    status && (TASK_STATUSES as readonly string[]).includes(status)
      ? (status as TaskStatus)
      : null;

  const tasks = await prisma.task.findMany({
    where: {
      userId: session.user.id,
      ...(activeFilter ? { status: activeFilter } : {}),
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="flex items-center justify-between border-b px-6 py-3">
        <h1 className="text-lg font-semibold tracking-tight">Task Manager</h1>
        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground">
            {session.user.email}
          </span>
          <SignOutButton />
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 px-4 py-8">
        <section>
          <h2 className="mb-4 text-xl font-semibold tracking-tight">
            New task
          </h2>
          <CreateTaskForm />
        </section>
        <section>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-semibold tracking-tight">My tasks</h2>
            <TaskFilter active={activeFilter} />
          </div>
          <TaskList tasks={tasks} filtered={activeFilter !== null} />
        </section>
      </main>
    </div>
  );
}
