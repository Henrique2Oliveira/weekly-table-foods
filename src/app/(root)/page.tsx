import Hero from "@/components/hero/Hero";
import Table from "@/components/table/Table";

export default function Home() {
  return (
    <div className="flex justify-center flex-col gap-1 ">
      <Hero />
      <Table />
    </div>
  );
}
