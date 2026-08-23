import { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

interface Overview {
  activeUsers: number;
  sessions: number;
  screenPageViews: number;
  averageSessionDuration: number;
}

interface Location {
  country: string;
  region: string;
  city: string;
  users: number;
}

interface TrafficSource {
  source: string;
  medium: string;
  users: number;
  sessions: number;
}

interface RealtimePage {
  page: string;
  activeUsers: number;
}

interface RealtimeLocation {
  country: string;
  city: string;
  activeUsers: number;
}

interface Realtime {
  activeUsers: number;
  screenPageViews: number;
  topPages: RealtimePage[];
  locations: RealtimeLocation[];
}

// NEW — one point per day, used to draw the growth chart and compute % change.
// Add this to your backend's /api/analytics response: an array like
// [{ date: "2026-07-25", users: 12 }, { date: "2026-07-26", users: 18 }, ...]
interface TrendPoint {
  date: string;
  users: number;
}

// NEW — visitors per page/route over the reporting period (not just live).
// Add this to your backend response as an array like
// [{ page: "/wedding-photographer-gangapur", users: 40 }, ...]
interface PageVisitors {
  page: string;
  users: number;
}

interface AnalyticsData {
  realtime: Realtime;
  overview: Overview;
  locations: Location[];
  trafficSources: TrafficSource[];
  trend?: TrendPoint[];
  pages?: PageVisitors[];
}

const formatDuration = (seconds: number) => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.round(seconds % 60);
  return `${minutes}m ${remainingSeconds}s`;
};

const formatDateShort = (iso: string) => {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
};

// Simple, readable stat card — numbers in a plain sans font, not the display script.
const StatCard = ({
  label,
  value,
  isEmpty,
}: {
  label: string;
  value: string;
  isEmpty: boolean;
}) => (
  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
    <p className="text-[11px] uppercase tracking-wide text-white/45">{label}</p>
    <p
      className={`mt-2 text-2xl sm:text-3xl font-semibold tabular-nums ${
        isEmpty ? "text-white/25" : "text-[#f2e8d5]"
      }`}
    >
      {value}
    </p>
  </div>
);

// % change chip — computed from the first vs. last point in the trend array.
const ChangeChip = ({ trend }: { trend: TrendPoint[] }) => {
  if (trend.length < 2) return null;
  const first = trend[0].users;
  const last = trend[trend.length - 1].users;
  if (first === 0) return null;
  const pct = Math.round(((last - first) / first) * 100);
  const up = pct >= 0;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
        up ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"
      }`}
    >
      {up ? "▲" : "▼"} {Math.abs(pct)}% vs start of period
    </span>
  );
};

const Insights = () => {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadAnalytics = async () => {
      try {
        setLoading(true);
        const response = await fetch("/api/analytics");
        if (!response.ok) throw new Error("Failed to load analytics");
        const result = await response.json();
        setData(result);
        setError("");
      } catch (err) {
        console.error(err);
        setError("Unable to load Google Analytics data.");
      } finally {
        setLoading(false);
      }
    };

    loadAnalytics();
    const interval = setInterval(loadAnalytics, 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading && !data) {
    return (
      <div className="min-h-[70vh] flex justify-center items-center bg-[#0d0d0d]">
        <div className="w-8 h-8 border-2 border-[#C9A227] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="min-h-[70vh] bg-[#0d0d0d] px-4 py-10">
        <div className="max-w-6xl mx-auto rounded-xl border border-red-500/20 bg-red-500/[0.06] p-4 text-red-300 text-sm">
          {error}
        </div>
      </div>
    );
  }

  if (!data) return null;

  const overviewIsEmpty =
    data.overview.activeUsers === 0 &&
    data.overview.sessions === 0 &&
    data.overview.screenPageViews === 0;

  const trend = data.trend ?? [];
  const pages = data.pages ?? [];

  return (
    <div className="min-h-screen bg-[#0d0d0d] font-sans">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {/* Header — brand font kept small, everything else plain */}
        <div className="mb-6 sm:mb-8">
          <h1 className="font-[Tillana] text-2xl sm:text-3xl text-[#f2e8d5]">
            Website Insights
          </h1>
          <p className="text-white/45 mt-1 text-sm">
            Traffic and engagement for lagngatha.in
          </p>
        </div>

        {/* Live now */}
        <div className="rounded-xl border border-[#C9A227]/25 bg-gradient-to-br from-[#C9A227]/[0.08] to-transparent p-5 sm:p-6 mb-5 sm:mb-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C9A227] opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C9A227]" />
            </span>
            <p className="text-[11px] uppercase tracking-wide text-[#C9A227]/90">
              Live · last 30 minutes
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:gap-10">
            <div>
              <p className="text-3xl sm:text-4xl font-semibold tabular-nums text-[#f2e8d5]">
                {data.realtime.activeUsers}
              </p>
              <p className="text-white/45 text-sm mt-1">
                {data.realtime.activeUsers === 1 ? "person" : "people"} on site now
              </p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-semibold tabular-nums text-[#f2e8d5]">
                {data.realtime.screenPageViews}
              </p>
              <p className="text-white/45 text-sm mt-1">page views</p>
            </div>
          </div>
        </div>

        {/* 30-day overview */}
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="text-xs uppercase tracking-wide text-white/45">
            Last 30 days
          </h2>
          {overviewIsEmpty && (
            <span className="text-xs text-white/35">Still gathering data</span>
          )}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5 sm:mb-6">
          <StatCard
            label="Visitors"
            value={overviewIsEmpty ? "—" : data.overview.activeUsers.toLocaleString()}
            isEmpty={overviewIsEmpty}
          />
          <StatCard
            label="Sessions"
            value={overviewIsEmpty ? "—" : data.overview.sessions.toLocaleString()}
            isEmpty={overviewIsEmpty}
          />
          <StatCard
            label="Page Views"
            value={overviewIsEmpty ? "—" : data.overview.screenPageViews.toLocaleString()}
            isEmpty={overviewIsEmpty}
          />
          <StatCard
            label="Avg. Session"
            value={overviewIsEmpty ? "—" : formatDuration(data.overview.averageSessionDuration)}
            isEmpty={overviewIsEmpty}
          />
        </div>

        {overviewIsEmpty && (
          <p className="text-white/35 text-xs mb-6">
            New properties can take a day or two before historical reports populate.
          </p>
        )}

        {/* Growth chart */}
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5 sm:p-6 mb-5 sm:mb-6">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <h2 className="text-sm font-medium text-[#f2e8d5]">Visitor growth</h2>
            <ChangeChip trend={trend} />
          </div>

          {trend.length < 2 ? (
            <p className="text-white/35 text-sm py-8 text-center">
              Growth chart needs daily history from the API — add a{" "}
              <code className="text-white/50">trend</code> array to{" "}
              <code className="text-white/50">/api/analytics</code>.
            </p>
          ) : (
            <div className="h-56 sm:h-64 -ml-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trend} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="visitorFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#C9A227" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="#C9A227" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                  <XAxis
                    dataKey="date"
                    tickFormatter={formatDateShort}
                    tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }}
                    axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    width={32}
                  />
                  <Tooltip
                    labelFormatter={(v) => formatDateShort(String(v))}
                    contentStyle={{
                      background: "#171717",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 8,
                      fontSize: 12,
                    }}
                    labelStyle={{ color: "rgba(255,255,255,0.6)" }}
                    itemStyle={{ color: "#f2e8d5" }}
                  />
                  <Area
                    type="monotone"
                    dataKey="users"
                    stroke="#C9A227"
                    strokeWidth={2}
                    fill="url(#visitorFill)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Users by page/route */}
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5 sm:p-6 mb-5 sm:mb-6">
          <h2 className="text-sm font-medium text-[#f2e8d5] mb-4">Visitors by page</h2>

          {pages.length === 0 ? (
            data.realtime.topPages.length === 0 ? (
              <p className="text-white/35 text-sm py-4">
                No per-page data yet. Add a <code className="text-white/50">pages</code> array
                to <code className="text-white/50">/api/analytics</code> for a 30-day breakdown.
              </p>
            ) : (
              <>
                <p className="text-white/35 text-xs mb-3">
                  Showing live visitors only — add a 30-day <code className="text-white/50">pages</code>{" "}
                  array to the API for historical breakdown.
                </p>
                <div className="divide-y divide-white/[0.06]">
                  {data.realtime.topPages.map((p, i) => (
                    <div key={`${p.page}-${i}`} className="flex items-center justify-between py-2.5 text-sm">
                      <span className="text-white/75 truncate pr-3 font-mono text-[13px]">
                        {p.page || "/"}
                      </span>
                      <span className="text-[#f2e8d5] font-medium tabular-nums shrink-0">
                        {p.activeUsers}
                      </span>
                    </div>
                  ))}
                </div>
              </>
            )
          ) : (
            <div className="divide-y divide-white/[0.06]">
              {pages
                .slice()
                .sort((a, b) => b.users - a.users)
                .map((p, i) => (
                  <div key={`${p.page}-${i}`} className="flex items-center justify-between py-2.5 text-sm">
                    <span className="text-white/75 truncate pr-3 font-mono text-[13px]">
                      {p.page || "/"}
                    </span>
                    <span className="text-[#f2e8d5] font-medium tabular-nums shrink-0">
                      {p.users.toLocaleString()}
                    </span>
                  </div>
                ))}
            </div>
          )}
        </div>

        {/* Locations + Traffic */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
            <h2 className="text-sm font-medium text-[#f2e8d5] mb-4">Visitor locations</h2>
            {data.locations.length === 0 ? (
              <p className="text-white/35 text-sm">No location data yet.</p>
            ) : (
              <div className="divide-y divide-white/[0.06]">
                {data.locations.map((location, index) => (
                  <div
                    key={`${location.country}-${location.city}-${index}`}
                    className="flex items-center justify-between py-2.5"
                  >
                    <div className="min-w-0 pr-3">
                      <p className="text-white/85 text-sm font-medium truncate">
                        {location.city || "Unknown"}
                      </p>
                      <p className="text-xs text-white/40 truncate">
                        {location.region || "Unknown"}, {location.country || "Unknown"}
                      </p>
                    </div>
                    <p className="text-[#f2e8d5] text-sm font-medium tabular-nums shrink-0">
                      {location.users.toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
            <h2 className="text-sm font-medium text-[#f2e8d5] mb-4">Traffic sources</h2>
            {data.trafficSources.length === 0 ? (
              <p className="text-white/35 text-sm">No traffic source data yet.</p>
            ) : (
              <div className="divide-y divide-white/[0.06]">
                {data.trafficSources.map((source, index) => (
                  <div
                    key={`${source.source}-${source.medium}-${index}`}
                    className="flex items-center justify-between py-2.5"
                  >
                    <div className="min-w-0 pr-3">
                      <p className="text-white/85 text-sm font-medium truncate">
                        {source.source || "Direct"}
                      </p>
                      <p className="text-xs text-white/40 truncate">
                        {source.medium || "none"}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-[#f2e8d5] text-sm font-medium tabular-nums">
                        {source.users.toLocaleString()} users
                      </p>
                      <p className="text-xs text-white/40">
                        {source.sessions.toLocaleString()} sessions
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Insights;