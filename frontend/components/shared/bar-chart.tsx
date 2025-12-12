"use client";

import { ResponsiveBar } from "@nivo/bar";

export default function BarChart({ data, indexKey, valueKey }: { indexKey: string; valueKey: string }) {
  const TICK_STEP = 10000;
  const DEFAULT_MAX = 70000;
  const maxY = Math.max(...data.map((point) => point.performance), DEFAULT_MAX);
  const ticks = Array.from({ length: Math.ceil(maxY / TICK_STEP) + 1 }, (_, i) => i * TICK_STEP);
  return (
    <div className="h-75">
      <ResponsiveBar
        defaultHeight={300}
        data={data}
        indexBy={indexKey}
        keys={[valueKey]}
        groupMode="grouped"
        valueScale={{ type: "linear", nice: true, round: false, min: 0, max: maxY, reverse: false, clamp: false }}
        axisLeft={{ tickSize: 0, tickValues: ticks, format: (v) => `${v / 1000}K` }}
        axisBottom={{ tickSize: 0, tickPadding: 12, tickRotation: -45 }}
        innerPadding={4}
        padding={0.8}
        enableLabel={false}
        colors={() => "var(--chart-5)"}
        margin={{ top: 60, right: 10, bottom: 50, left: 40 }}
      />
    </div>
  );
}
