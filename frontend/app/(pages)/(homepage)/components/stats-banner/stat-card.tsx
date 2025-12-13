import { AgentStatsFormatted } from "@/types";
import { CaretDownIcon, CaretUpIcon } from "@phosphor-icons/react/dist/ssr";

const theme: Record<string, string> = {
  "0": "bg-blue-500/20 text-blue-500",
  "1": "bg-red-500/20 text-red-500",
  "2": "bg-yellow-500/20 text-yellow-500",
  "3": "bg-green-500/20 text-green-500",
};

export default function StatCard({ data, idx }: { data: AgentStatsFormatted; idx: number }) {
  return (
    <div className="flex flex-row items-center justify-start gap-x-4">
      <div
        className={`pulse ${theme[String(idx)]} size-9 rounded-full relative before:bg-current before:content-[''] before:rounded-full before:absolute before:inset-x-0 before:size-3 before:top-1/2 before:left-1/2 before:-translate-1/2`}
      ></div>
      <div className="flex flex-col items-start justify-center">
        <h2 className="text-2xl font-bold text-primary flex flex-row items-end justify-start">
          <span>{data.title}</span>
          {data.trend == "up" ? (
            <CaretUpIcon weight="fill" className="fill-badge-green" size={16} />
          ) : data.trend == "down" ? (
            <CaretDownIcon weight="fill" className="fill-red-500" size={16} />
          ) : null}
        </h2>
        <p className="text-xs  text-neutral-500 font-medium">{data.description}</p>
        <p className="text-xs text-neutral-500 mt-2">{data.detail}</p>
      </div>
    </div>
  );
}
