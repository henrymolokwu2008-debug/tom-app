import Sidebar from "./Sidebar";
import PostEditor from "./PostEditor";
import { useApp } from "./AppContext";

export default function Dashboard() {
  const { aiCredits, totalScheduled, accounts, posts } = useApp();

  const nextPost = [...posts]
    .filter((p) => p.status === "scheduled")
    .sort(
      (a, b) =>
        new Date(a.scheduledFor).getTime() - new Date(b.scheduledFor).getTime(),
    )[0];

  const nextPostTime = nextPost
    ? new Date(nextPost.scheduledFor).toLocaleString([], {
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "None";

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <main className="flex-1 p-8">
        <header className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-2xl font-serif font-medium text-slate-900">
              Create New Post
            </h1>
            <p className="text-slate-500 text-sm">
              Draft content and schedule across your channels
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <div className="text-sm font-medium text-slate-900">
                Greatstack
              </div>
              <div className="text-xs text-slate-400">
                {accounts.length} Accounts Connected
              </div>
            </div>
            <div className="size-10 rounded-full bg-red-100 border border-red-200 flex items-center justify-center text-red-600 font-bold">
              G
            </div>
          </div>
        </header>

        <PostEditor />

        {/* Status Bar */}
        <div className="mt-12 pt-8 border-t border-slate-200">
          <div className="flex gap-8">
            {[
              {
                label: "AI Credits",
                value: `${aiCredits} / 200`,
                color: "text-red-500",
              },
              {
                label: "Scheduled Posts",
                value: totalScheduled.toString(),
                color: "text-slate-900",
              },
              {
                label: "Next Post",
                value: nextPostTime,
                color: "text-slate-900",
              },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">
                  {stat.label}
                </div>
                <div className={`text-sm font-semibold ${stat.color}`}>
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
