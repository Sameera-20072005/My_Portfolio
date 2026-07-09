"use client";
import { useMemo } from "react";
import { motion } from "framer-motion";
import { Github, Star, GitFork, GitCommit, Code2 } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  RadialBarChart, RadialBar,
} from "recharts";
import { SectionHeading } from "@/components/ui/SectionHeading";

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

// Fixed data — avoids Math.random() at module level which causes hydration mismatch
const CONTRIBUTION_DATA = [
  { month: "Jan", commits: 45, prs: 8 },
  { month: "Feb", commits: 62, prs: 12 },
  { month: "Mar", commits: 78, prs: 15 },
  { month: "Apr", commits: 55, prs: 9 },
  { month: "May", commits: 88, prs: 18 },
  { month: "Jun", commits: 72, prs: 14 },
  { month: "Jul", commits: 94, prs: 20 },
  { month: "Aug", commits: 67, prs: 11 },
  { month: "Sep", commits: 83, prs: 17 },
  { month: "Oct", commits: 91, prs: 22 },
  { month: "Nov", commits: 76, prs: 16 },
  { month: "Dec", commits: 59, prs: 13 },
];

const LANGUAGE_DATA = [
  { name: "Python", value: 35, fill: "#8b5cf6" },
  { name: "TypeScript", value: 28, fill: "#3b82f6" },
  { name: "JavaScript", value: 18, fill: "#10b981" },
  { name: "Java", value: 10, fill: "#f59e0b" },
  { name: "Other", value: 9, fill: "#ec4899" },
];

const REPO_STATS = [
  { label: "Public Repos", value: "45+", icon: Code2, color: "from-violet-600 to-purple-600" },
  { label: "Total Stars", value: "120+", icon: Star, color: "from-yellow-500 to-orange-500" },
  { label: "Total Forks", value: "35+", icon: GitFork, color: "from-blue-600 to-cyan-500" },
  { label: "Contributions", value: "800+", icon: GitCommit, color: "from-green-600 to-teal-500" },
];

interface TooltipPayloadItem {
  name: string;
  value: number;
  color: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card p-3 text-xs">
      <p className="text-foreground font-medium mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }}>{p.name}: {p.value}</p>
      ))}
    </div>
  );
}

export function GithubSection() {
  return (
    <section id="github" className="section-padding relative">
      <div className="container-max">
        <SectionHeading
          eyebrow="GitHub"
          title="Open Source"
          highlight="Activity"
          subtitle="My contribution patterns, language distribution, and repository statistics."
        />

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {REPO_STATS.map(({ label, value, icon: Icon, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass-card p-5 text-center group hover:border-violet-500/20 transition-all duration-300"
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                <Icon className="w-4 h-4 text-white" />
              </div>
              <div className="text-2xl font-bold gradient-text mb-1">{value}</div>
              <div className="text-xs text-muted-foreground">{label}</div>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Contribution chart */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-6 lg:col-span-2"
          >
            <h3 className="font-semibold text-foreground mb-6 flex items-center gap-2">
              <GitCommit className="w-4 h-4 text-violet-400" /> Contribution Activity
            </h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={CONTRIBUTION_DATA} barSize={8}>
                <XAxis
                  dataKey="month"
                  tick={{ fill: "#6b7280", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis hide />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="commits" fill="#8b5cf6" radius={[4, 4, 0, 0]} opacity={0.9} name="Commits" />
                <Bar dataKey="prs" fill="#3b82f6" radius={[4, 4, 0, 0]} opacity={0.7} name="PRs" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Language distribution */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-card p-6"
          >
            <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <Code2 className="w-4 h-4 text-violet-400" /> Languages
            </h3>
            <ResponsiveContainer width="100%" height={160}>
              <RadialBarChart
                innerRadius="30%"
                outerRadius="90%"
                data={LANGUAGE_DATA}
                startAngle={90}
                endAngle={-270}
              >
                <RadialBar background dataKey="value" cornerRadius={4} />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-2">
              {LANGUAGE_DATA.map((l) => (
                <div key={l.name} className="flex items-center gap-2 text-xs">
                  <div className="w-2 h-2 rounded-full shrink-0" style={{ background: l.fill }} />
                  <span className="text-muted-foreground flex-1">{l.name}</span>
                  <span className="text-foreground font-medium">{l.value}%</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* GitHub link */}
        <div className="text-center mt-10">
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-hover
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass border border-white/10 text-foreground hover:border-violet-500/40 transition-colors text-sm font-medium"
          >
            <Github className="w-4 h-4" /> View GitHub Profile
          </a>
        </div>
      </div>
    </section>
  );
}
