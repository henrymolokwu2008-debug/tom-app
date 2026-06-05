import { useMemo } from "react";
import Sidebar from "./Sidebar";
import { dummyAnalyticsData } from "./assets/assets";
import {
  TrendingUp,
  Users,
  Target,
  MousePointer2,
  ArrowUpRight,
} from "lucide-react";

export default function Analytics() {
  const icons = [Users, Target, TrendingUp, MousePointer2];

  const maxEngagement = useMemo(() => {
    const values = dummyAnalyticsData.engagementHistory.map((d) => d.value);
    return values.length > 0 ? Math.max(...values) : 1;
  }, []);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <main className="flex-1 p-8">
        <header className="mb-10">
          <h1 className="text-2xl font-serif font-medium text-slate-900">
            Performance Analytics
          </h1>
          <p className="text-slate-500 text-sm">
            Measure your growth and engagement across all channels
          </p>
        </header>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {dummyAnalyticsData.summary.map((stat, i) => {
            const Icon = icons[i];
            return (
              <div
                key={stat.label}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="size-10 bg-red-50 text-red-500 rounded-xl flex items-center justify-center">
                    <Icon className="size-5" />
                  </div>
                  <div className="flex items-center gap-1 text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-full text-xs font-bold">
                    <ArrowUpRight className="size-3" />
                    {stat.growth}
                  </div>
                </div>
                <div className="text-2xl font-bold text-slate-900">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-500 font-medium">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Engagement Chart */}
          <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-semibold text-slate-900">
                Weekly Engagement Trend
              </h3>
              <select className="text-xs font-bold text-slate-400 uppercase tracking-wider bg-transparent outline-none">
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
              </select>
            </div>

            <div className="h-64 flex items-end justify-between gap-4">
              {dummyAnalyticsData.engagementHistory.map((day) => (
                <div
                  key={day.date}
                  className="flex-1 flex flex-col items-center gap-3 group"
                >
                  <div className="w-full relative">
                    <div
                      className="w-full bg-red-50 rounded-t-lg group-hover:bg-red-100 transition-colors"
                      style={{
                        height: `${(day.value / maxEngagement) * 200}px`,
                      }}
                    >
                      <div className="opacity-0 group-hover:opacity-100 absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-bold px-2 py-1 rounded whitespace-nowrap transition-opacity">
                        {day.value} interactions
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">
                    {day.date}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Platform Distribution */}
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="font-semibold text-slate-900 mb-8">
              Platform Reach
            </h3>
            <div className="space-y-6">
              {dummyAnalyticsData.platformDistribution.map((platform) => (
                <div key={platform.name}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-700">
                      {platform.name}
                    </span>
                    <span className="text-sm font-bold text-slate-900">
                      {platform.value}%
                    </span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-red-500 rounded-full"
                      style={{ width: `${platform.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 p-5 bg-slate-50 rounded-2xl border border-slate-100">
              <p className="text-xs text-slate-500 leading-relaxed italic text-center">
                "LinkedIn remains your strongest channel this week with a 15%
                increase in impressions."
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
