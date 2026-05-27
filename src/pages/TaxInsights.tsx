
import TaxCards from "../components/TaxCards";
import TaxChart from "../components/TaxChart";
import TaxTable from "../components/TaxTable";
import TaxSuggestions from "../components/TaxSuggestions";
import TaxAI from "../components/TaxAI";
import Watchlist from "../components/Watchlist";

export default function TaxInsights() {
  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-bold">
        Tax Insights
      </h1>

      <TaxCards />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TaxChart />
        <TaxSuggestions />
      </div>


      <div className="mt-8">
        <TaxTable />
        </div>
      

      <div className="mt-8">
        <TaxAI />
        </div>

      <div className="mt-8">
        <Watchlist />
        </div>
    </div>
  );
}