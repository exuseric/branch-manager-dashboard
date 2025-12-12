"use client";

import { Bar, ResponsiveBar } from "@nivo/bar";

export default function BarChart({
  data,
  legend = true,
  indexKey,
  valueKey,
}: {
  legend: boolean;
  indexKey: string;
  valueKey: string;
}) {
  const TICK_STEP = 10000;
  const DEFAULT_MAX = 70000;
  const maxY = Math.max(...data.map((point) => point.performance), DEFAULT_MAX);
  const ticks = Array.from({ length: Math.ceil(maxY / TICK_STEP) + 1 }, (_, i) => i * TICK_STEP);
  const legendConfig = legend
    ? {
        legends: [
          {
            dataFrom: "",
            anchor: "bottom-right",
            direction: "column",
            translateX: 120,
            itemsSpacing: 3,
            itemWidth: 100,
            itemHeight: 16,
          },
        ],
      }
    : {};
  return (
    <Bar
      width={800}
      height={300}
      data={data}
      indexBy={indexKey}
      keys={[valueKey]}
      groupMode="grouped"
      valueScale={{ type: "linear", nice: true, round: false, min: 0, max: maxY, reverse: false, clamp: false }}
      axisLeft={{ tickSize: 0, tickValues: ticks, format: (v) => `${v / 1000}K` }}
      axisBottom={{ tickSize: 0, tickPadding: 12 }}
      innerPadding={4}
      padding={0.8}
      enableLabel={false}
      colors={() => "var(--chart-5)"}
      margin={{ top: 60, right: 10, bottom: 40, left: 40 }}
      {...legendConfig}
    />
  );
}
