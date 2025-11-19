"use client";

import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { FundingMix } from "@/data/financials";

const COLORS = ["#6366f1", "#0ea5e9", "#f97316", "#22c55e", "#a855f7"];

interface FundingChartProps {
  data: FundingMix[];
}

export function FundingChart({ data }: FundingChartProps) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Pie
          data={data}
          dataKey="percentage"
          nameKey="source"
          innerRadius={70}
          outerRadius={110}
          paddingAngle={4}
        >
          {data.map((entry, index) => (
            <Cell
              key={entry.source}
              fill={COLORS[index % COLORS.length]}
              stroke="transparent"
            />
          ))}
        </Pie>
        <Tooltip formatter={(value: number) => `${value.toFixed(1)}%`} />
      </PieChart>
    </ResponsiveContainer>
  );
}
