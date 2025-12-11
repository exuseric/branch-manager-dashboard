import GlobalFilter from "@/components/global-filter/global-filter";
import StatsBanner from "@/components/stats-banner/stats-banner";

export default function Home() {
  return (
    <section className="flex flex-col items-center justify-start gap-y-4 min-h-screen w-full h-full py-8 isolate container">
      <GlobalFilter />
      <StatsBanner />
    </section>
  );
}
