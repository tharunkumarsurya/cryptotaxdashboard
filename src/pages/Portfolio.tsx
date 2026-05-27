import PortfolioCards from "../components/portfoliocards";
import GrowthChart from "../components/Growthchart";
import HoldingsTable from "../components/HoldingsTable";
import Watchlist from "../components/Watchlist";
import AIInsights from "../components/AIinsights";

export default function Portfolio() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">
        Portfolio
      </h1>

      <PortfolioCards />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <GrowthChart />
        <Watchlist />
      </div>

      <div className="mt-8">
        <HoldingsTable />
      </div>

      <div className="mt-8">
        <AIInsights />
      </div>
    </div>
  );
}