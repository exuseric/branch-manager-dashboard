"use client";

import { generateTickSteps } from "@/lib/utils";
import { ResponsiveLine } from "@nivo/line";
type chartData = {
  id: string;
  color: string;
  data: {
    x: string;
    y: number;
  }[];
};

export default function LineChart({ data, legend = true }: { data: chartData[]; legend?: boolean }) {
  const maxY = Math.max(...data.flatMap((series) => series.data.map((point) => point.y)));
  const TICK_STEP = generateTickSteps(maxY, 6);
  const ticks = Array.from({ length: Math.ceil(maxY / TICK_STEP) + 1 }, (_, i) => i * TICK_STEP);

  const legendConfig = legend
    ? {
        legends: [
          {
            anchor: "center",
            direction: "row",
            translateX: 0,
            translateY: -132,
            itemWidth: 80,
            itemHeight: 22,
            symbolSize: 10,
            symbolShape: "circle",
          },
        ],
      }
    : {};

  return (
    <div className="h-75">
      <ResponsiveLine
        data={data}
        defaultHeight={300}
        margin={{ top: 60, right: 10, bottom: 40, left: 30 }}
        yScale={{
          type: "linear",
          min: 0,
          max: maxY,
          reverse: false,
        }}
        curve="cardinal"
        axisLeft={{ tickSize: 0, tickPadding: 8, format: (v) => `${v / 1000}K`, tickValues: ticks }}
        enableGridX={false}
        lineWidth={8}
        enablePoints={false}
        enableTouchCrosshair={true}
        useMesh={true}
        colors={(data) => data.color}
        {...legendConfig}
      />
    </div>
  );
}
