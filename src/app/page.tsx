import { prisma } from "@/lib/prisma";

export default async function Home() {
  const taskCount = await prisma.task.count();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
        Task Manager
      </h1>
      <p className="text-lg text-zinc-600 dark:text-zinc-400">
        {taskCount} tasks in database
      </p>
    </div>
  );
}
