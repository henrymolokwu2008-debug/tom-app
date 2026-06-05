import { useState, useMemo } from "react";
import Sidebar from "./Sidebar";
import { PLATFORMS } from "./assets/assets";
import type { Post } from "./assets/assets";
import { useApp } from "./AppContext";
import { Calendar, Clock, MoreHorizontal, Filter } from "lucide-react";

export default function Schedule() {
  const { posts } = useApp();

  const [platformFilter, setPlatformFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredPosts = useMemo<Post[]>(() => {
    return posts.filter((post: Post) => {
      const matchesPlatform =
        platformFilter === "all" || post.platforms.includes(platformFilter);
      const matchesStatus =
        statusFilter === "all" || post.status === statusFilter;
      return matchesPlatform && matchesStatus;
    });
  }, [platformFilter, statusFilter, posts]);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <main className="flex-1 p-8">
        <header className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-2xl font-serif font-medium text-slate-900">
              Content Schedule
            </h1>
            <p className="text-slate-500 text-sm">
              Manage your upcoming and published posts
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white p-1.5 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2 px-3 py-1.5 border-r border-slate-100">
              <Filter className="size-3.5 text-slate-400" />
              <span className="text-xs font-medium text-slate-500">
                Filter:
              </span>
            </div>
            <select
              value={platformFilter}
              onChange={(e) => setPlatformFilter(e.target.value)}
              className="text-xs font-medium text-slate-600 bg-transparent outline-none cursor-pointer px-2"
            >
              <option value="all">All Platforms</option>
              {PLATFORMS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="text-xs font-medium text-slate-600 bg-transparent outline-none cursor-pointer px-2 border-l border-slate-100"
            >
              <option value="all">All Status</option>
              <option value="published">Published</option>
              <option value="scheduled">Scheduled</option>
            </select>
          </div>
        </header>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Post Content
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Platforms
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Schedule
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredPosts.map((post: Post) => (
                  <tr
                    key={post._id}
                    className="hover:bg-slate-50/50 transition-colors"
                  >
                    <td className="px-6 py-5">
                      <p className="text-sm text-slate-900 line-clamp-1 max-w-[300px]">
                        {post.content}
                      </p>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex gap-2">
                        {post.platforms.map((platformId: string) => {
                          const platform = PLATFORMS.find(
                            (p) => p.id === platformId,
                          );
                          const Icon = platform?.icon;
                          return Icon ? (
                            <Icon
                              key={platformId}
                              className="size-4 text-slate-400"
                            />
                          ) : null;
                        })}
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex flex-col">
                        <div className="flex items-center gap-1.5 text-sm text-slate-700 font-medium">
                          <Calendar className="size-3.5 text-slate-400" />
                          {new Date(post.scheduledFor).toLocaleDateString()}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-0.5">
                          <Clock className="size-3.5" />
                          {new Date(post.scheduledFor).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                          post.status === "published"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                            : post.status === "scheduled"
                              ? "bg-amber-50 text-amber-700 border border-amber-100"
                              : "bg-slate-100 text-slate-600 border border-slate-200"
                        }`}
                      >
                        {post.status.charAt(0).toUpperCase() +
                          post.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <button className="text-slate-400 hover:text-slate-600 transition-colors">
                        <MoreHorizontal className="size-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredPosts.length === 0 && (
              <div className="p-12 text-center">
                <div className="size-12 bg-slate-50 text-slate-300 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Filter className="size-6" />
                </div>
                <p className="text-slate-500 text-sm">
                  No posts match your current filters.
                </p>
                <button
                  onClick={() => {
                    setPlatformFilter("all");
                    setStatusFilter("all");
                  }}
                  className="mt-4 text-xs font-bold text-red-500 hover:text-red-600 uppercase tracking-wider"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
