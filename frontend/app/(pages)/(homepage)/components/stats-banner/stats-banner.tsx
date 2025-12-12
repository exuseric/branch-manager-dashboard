import Stat from "./stat";

const stats = [
  {
    title: "6.27 (days)",
    description: "Turn around time",
    detail: "Was 0(min) 31 days ago",
    trend: "down",
  },
  {
    title: "1.06%",
    description: "Conversion Rate",
    detail: "Was 0(%) 31 days ago",
    trend: "up",
  },
  {
    title: "17",
    description: "Total Contacted Leads",
    detail: "No change from 31 days ago",
    trend: "up",
  },
  {
    title: "471",
    description: "Total Leads",
    detail: "No change from 31 days ago",
    trend: "up",
  },
];

export default function StatsBanner() {
  return (
    <div className="stats-banner default-banner  gap-y-8">
      {stats.map((stat, idx) => (
        <Stat idx={idx} data={stat} key={idx} />
      ))}
    </div>
  );
}
