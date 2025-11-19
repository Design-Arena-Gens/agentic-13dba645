"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { FinancialSnapshot } from "@/data/financials";

interface TrendChartProps {
  snapshots: FinancialSnapshot[];
}

export function TrendChart({ snapshots }: TrendChartProps) {
  const data = snapshots.map((snapshot) => ({
    year: snapshot.year,
    Activos: Math.round(snapshot.assets / 1_000_000),
    Cartera: Math.round(snapshot.loanPortfolio / 1_000_000),
    Depósitos: Math.round(snapshot.deposits / 1_000_000),
  }));

  return (
    <ResponsiveContainer width="100%" height={320}>
      <AreaChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="colorActivos" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#0891b2" stopOpacity={0.5} />
            <stop offset="95%" stopColor="#0891b2" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="colorCartera" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#10b981" stopOpacity={0.5} />
            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="colorDepositos" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.5} />
            <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis dataKey="year" tickLine={false} axisLine={false} />
        <YAxis
          tickFormatter={(value: number) => `${value} MM`}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip
          cursor={{ strokeDasharray: "3 3" }}
          formatter={(value: number) => `${value} millones`}
        />
        <Area
          type="monotone"
          dataKey="Activos"
          stroke="#0e7490"
          strokeWidth={2}
          fillOpacity={1}
          fill="url(#colorActivos)"
        />
        <Area
          type="monotone"
          dataKey="Cartera"
          stroke="#047857"
          strokeWidth={2}
          fillOpacity={1}
          fill="url(#colorCartera)"
        />
        <Area
          type="monotone"
          dataKey="Depósitos"
          stroke="#4338ca"
          strokeWidth={2}
          fillOpacity={1}
          fill="url(#colorDepositos)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
