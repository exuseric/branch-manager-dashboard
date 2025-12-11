import GlobalFilter from "@/components/global-filter/global-filter";

export default function Home() {
  return (
    <section className="flex flex-col items-center justify-start min-h-screen w-full h-full py-8 isolate container">
      <GlobalFilter />
    </section>
  );
}
