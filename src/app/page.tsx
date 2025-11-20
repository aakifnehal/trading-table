import { TokenTable } from "@/components/trading/TokenTable";
import { Header } from "@/components/layout/Header";

export default function Home() {
  return (
    <main className="h-screen flex flex-col bg-black text-white overflow-hidden">
      <Header />
      <div className="flex-1 overflow-hidden">
        <TokenTable />
      </div>
    </main>
  );
}
