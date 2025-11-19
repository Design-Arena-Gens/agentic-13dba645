import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  title: string;
  value: string;
  description: string;
  trend?: "up" | "down" | "flat";
  icon: LucideIcon;
  tone?: "positive" | "neutral" | "warning";
}

const toneBackground: Record<
  NonNullable<MetricCardProps["tone"]>,
  string
> = {
  positive: "bg-emerald-500/10 border-emerald-400/30",
  neutral: "bg-slate-900/60 border-slate-800",
  warning: "bg-amber-500/10 border-amber-400/30",
};

export function MetricCard({
  title,
  value,
  description,
  trend = "up",
  icon: Icon,
  tone = "neutral",
}: MetricCardProps) {
  const baseTrendColors: Record<
    NonNullable<MetricCardProps["trend"]>,
    string
  > = {
    up: "text-emerald-500",
    down: "text-rose-500",
    flat: "text-zinc-400",
  };

  const resolvedTrendColor =
    tone === "positive" && trend === "down"
      ? "text-emerald-500"
      : tone === "warning" && trend === "up"
        ? "text-rose-500"
        : baseTrendColors[trend];

  return (
    <article
      className={cn(
        "flex flex-col gap-3 rounded-2xl border p-6 shadow-sm transition-transform duration-200 hover:-translate-y-1",
        toneBackground[tone],
      )}
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium uppercase tracking-wide text-slate-300">
          {title}
        </span>
        <Icon className={cn("h-5 w-5", resolvedTrendColor)} />
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-semibold text-slate-100">{value}</span>
        <span className={cn("text-sm font-semibold", resolvedTrendColor)}>
          {trend === "up" ? "▲" : trend === "down" ? "▼" : "■"}
        </span>
      </div>
      <p className="text-sm leading-relaxed text-slate-300">{description}</p>
    </article>
  );
}
