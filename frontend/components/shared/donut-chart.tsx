"use client";
import { Pie } from "@nivo/pie";

type PieDatum = {
  id: string;
  label: string;
  value: number;
  color: string;
};

export default function DonutChart({ data }: { data: PieDatum[] }) {
  return (
    <Pie
      data={data}
      height={300}
      width={350}
      margin={{ top: 8, bottom: 8, left: 10, right: 170 }}
      innerRadius={0.7}
      activeOuterRadiusOffset={8}
      enableArcLinkLabels={false}
      enableArcLabels={false}
      colors={{ datum: "data.color" }}
      fit={true}
      legends={[
        {
          anchor: "right",
          direction: "column",
          itemWidth: 100,
          itemHeight: 12,
          itemsSpacing: 4,
          symbolSize: 8,
          translateX: 130,
          itemTextColor: "var(--foreground)",
          symbolShape: "circle",
          data: data.map((d) => ({
            id: d.id,
            label: `${d.value} ${d.label}`,
            color: d.color,
          })),
        },
      ]}
    />
  );
}
