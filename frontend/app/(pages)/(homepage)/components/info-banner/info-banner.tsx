import Link from "next/link";
import { Button } from "@/components/ui/button";

const info = [
  {
    title: "improve your turn around time",
    content: "Increase your turn around time by 2% by calling your clients between 8:30am - 12:00pm",
  },
  {
    title: "Increase conversion rate",
    content: "Increase your conversion rate by 2% by calling your clients between 8:30am - 12:00pm",
  },
];

const actions = [
  {
    title: "93",
    content: "Branch Ranking",
  },
  {
    title: "493",
    content: "Country Ranking",
  },
];

export default function InfoBanner() {
  return (
    <div className="info-banner default-banner bg-linear-to-r from-gradient-stop-1 to-gradient-stop-2 text-white gap-x-8 py-12! md:py-8! gap-y-12">
      <div className="pr-12 flex flex-col md:flex-row items-start gap-y-8 md:gap-x-12">
        {info.map((data, idx) => (
          <article className="max-w-[40ch]" key={idx}>
            <h3 className="capitalize font-bold text-lg mb-3">{data.title}</h3>
            <p>{data.content} </p>
          </article>
        ))}
      </div>

      <div className="actions-section flex flex-row items-center justify-between gap-x-12">
        {actions.map((action, idx) => (
          <div className="flex flex-col justify-between items-center gap-y-3 w-max" key={idx}>
            <h3 className="text-2xl">{action.title}</h3>
            <p>{action.content}</p>
            <Button variant="secondary" className="w-full text-primary" asChild>
              <Link href="#">View All</Link>
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
