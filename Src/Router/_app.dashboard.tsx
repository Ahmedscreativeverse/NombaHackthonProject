import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Wallet,
  Users,
  UsersRound,
  TrendingUp,
  Clock,
  CalendarClock,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { PageHeader, StatusBadge } from "@/components/app-ui";
import {
  monthly,
  memberGrowth,
  completion,
  contributions,
  members,
  naira,
} from "@/lib/mock-data";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

export const Route = createFileRoute("/_app/dashboard")({
  component: Dashboard,
});

const kpis = [
  { label: "Total Savings", value: naira(142_800_000), delta: "+12.4%", icon: Wallet, accent: "bg-brand text-ink" },
  { label: "Active Groups", value: "1,284", delta: "+48", icon: UsersRound, accent: "bg-white text-ink border border-border" },
  { label: "Total Members", value: "38,921", delta: "+1,204", icon: Users, accent: "bg-white text-ink border border-border" },
  { label: "Monthly Contributions", value: naira(24_600_000), delta: "+9.1%", icon: TrendingUp, accent: "bg-white text-ink border border-border" },
  { label: "Outstanding", value: naira(3_450_000), delta: "-2.1%", icon: Clock, accent: "bg-white text-ink border border-border" },
  { label: "Upcoming Payouts", value: "12", delta: "This week", icon: CalendarClock, accent: "bg-ink text-white" },
];

function Dashboard() {
  return (
    <div>
      <PageHeader
        title="Good morning, Ada 👋"
        subtitle="Here's what's happening with your cooperative today."
      />

      {/* KPI cards */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
        {kpis.map((k) => (
          <div key={k.label} className={`rounded-2xl p-5 shadow-soft ${k.accent}`}>
            <div className="flex items-center justify-between">
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-black/10">
                <k.icon className="h-4 w-4" />
              </div>
              <span className="text-xs opacity-70">{k.delta}</span>
            </div>
            <p className="mt-4 text-xs opacity-80">{k.label}</p>
            <p className="mt-1 text-2xl font-bold tracking-tight">{k.value}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="card-soft p-6 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold">Monthly contributions</p>
              <p className="text-xs text-muted-foreground">₦ millions collected across all groups</p>
            </div>
            <select className="rounded-lg border border-border bg-muted px-3 py-1.5 text-xs">
              <option>Last 7 months</option>
              <option>This year</option>
            </select>
          </div>
          <div className="h-64">
            <ResponsiveContainer>
              <AreaChart data={monthly}>
                <defs>
                  <linearGradient id="fillYellow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FFC72C" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="#FFC72C" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#eee" vertical={false} />
                <XAxis dataKey="m" tickLine={false} axisLine={false} fontSize={12} stroke="#6B7280" />
                <YAxis tickLine={false} axisLine={false} fontSize={12} stroke="#6B7280" />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #eee" }} />
                <Area
                  type="monotone"
                  dataKey="contributions"
                  stroke="#111111"
                  strokeWidth={2.5}
                  fill="url(#fillYellow)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card-soft p-6">
          <div className="mb-4">
            <p className="text-sm font-semibold">Contribution completion</p>
            <p className="text-xs text-muted-foreground">Across all groups this cycle</p>
          </div>
          <div className="h-48">
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={completion}
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {completion.map((c, i) => (
                    <Cell key={i} fill={["#22C55E", "#F59E0B", "#EF4444", "#FFC72C"][i]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #eee" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 space-y-2 text-xs">
            {completion.map((c, i) => (
              <div key={c.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ background: ["#22C55E", "#F59E0B", "#EF4444", "#FFC72C"][i] }}
                  />
                  <span className="text-muted-foreground">{c.name}</span>
                </div>
                <span className="font-semibold">{c.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className="card-soft p-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold">Collection trend</p>
              <p className="text-xs text-muted-foreground">Weekly on-time rate</p>
            </div>
            <span className="rounded-full bg-success/10 px-2.5 py-1 text-xs font-semibold text-success">
              <ArrowUpRight className="mr-1 inline h-3 w-3" /> 94% on-time
            </span>
          </div>
          <div className="h-56">
            <ResponsiveContainer>
              <LineChart data={monthly}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eee" vertical={false} />
                <XAxis dataKey="m" tickLine={false} axisLine={false} fontSize={12} stroke="#6B7280" />
                <YAxis tickLine={false} axisLine={false} fontSize={12} stroke="#6B7280" domain={[70, 100]} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #eee" }} />
                <Line
                  type="monotone"
                  dataKey="collection"
                  stroke="#FFC72C"
                  strokeWidth={3}
                  dot={{ r: 4, fill: "#111" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card-soft p-6">
          <div className="mb-4">
            <p className="text-sm font-semibold">Member growth</p>
            <p className="text-xs text-muted-foreground">Total members onboarded</p>
          </div>
          <div className="h-56">
            <ResponsiveContainer>
              <BarChart data={memberGrowth}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eee" vertical={false} />
                <XAxis dataKey="m" tickLine={false} axisLine={false} fontSize={12} stroke="#6B7280" />
                <YAxis tickLine={false} axisLine={false} fontSize={12} stroke="#6B7280" />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #eee" }} />
                <Bar dataKey="members" fill="#111111" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Activity */}
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <div className="card-soft p-6 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm font-semibold">Recent payments</p>
            <Link to="/transactions" className="text-xs font-semibold text-ink hover:text-brand">
              View all <ArrowRight className="ml-0.5 inline h-3 w-3" />
            </Link>
          </div>
          <div className="divide-y divide-border">
            {contributions.slice(0, 6).map((c) => (
              <div key={c.id} className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <Avatar className="h-9 w-9">
                    <AvatarImage
                      src={`https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(c.member)}&backgroundColor=FFC72C`}
                    />
                    <AvatarFallback>{c.member[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">{c.member}</p>
                    <p className="text-xs text-muted-foreground">
                      {c.method} · {c.ref}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">{naira(c.amount)}</p>
                  <StatusBadge status={c.status} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="card-soft p-6">
            <p className="text-sm font-semibold">New members</p>
            <div className="mt-4 space-y-3">
              {members.slice(0, 4).map((m) => (
                <div key={m.id} className="flex items-center gap-3">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={m.avatar} />
                    <AvatarFallback>{m.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{m.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{m.group}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-ink p-6 text-white shadow-elevated">
            <p className="text-sm font-semibold">Upcoming due dates</p>
            <div className="mt-4 space-y-3">
              {[
                { g: "Balogun Market Traders", d: "Fri, 04 Jul", a: "₦210k" },
                { g: "Grace Chapel Thrift", d: "Mon, 01 Jul", a: "₦1.36M" },
                { g: "Wuse Market Union", d: "Thu, 03 Jul", a: "₦880k" },
              ].map((u) => (
                <div key={u.g} className="flex items-center justify-between rounded-xl bg-white/5 p-3">
                  <div>
                    <p className="text-sm font-medium">{u.g}</p>
                    <p className="text-xs text-white/60">{u.d}</p>
                  </div>
                  <span className="rounded-lg bg-brand px-2.5 py-1 text-xs font-semibold text-ink">
                    {u.a}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
