
import { motion } from "framer-motion";
import StatsCard from "../components/StatsCard";
import PortfolioChart from "../components/PortfolioChart";

export default function Dashboard() {
  return (
    <div>
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold mb-8"
      >
        Crypto Tax Dashboard
      </motion.h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
        <StatsCard
          title="Portfolio Value"
          value="₹12,45,000"
          color="text-blue-400"
        />

        <StatsCard
          title="Realized Gain"
          value="₹1,25,000"
          color="text-green-400"
        />

        <StatsCard
          title="Tax Saved"
          value="₹22,000"
          color="text-yellow-400"
        />

        <StatsCard
          title="Loss Assets"
          value="4"
          color="text-red-400"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PortfolioChart />

        <div className="bg-[#111827] rounded-xl p-5">
          <h2 className="text-2xl font-bold mb-4">
            Tax Harvesting Suggestions
          </h2>

          <div className="space-y-4">
            <div className="bg-[#1F2937] p-4 rounded-lg">
              <h3 className="font-bold text-red-400">Sell DOGE</h3>
              <p>Potential Tax Saving: ₹5,000</p>
              <p>Current Loss: -12%</p>
            </div>

            <div className="bg-[#1F2937] p-4 rounded-lg">
              <h3 className="font-bold text-red-400">Sell ADA</h3>
              <p>Potential Tax Saving: ₹3,200</p>
              <p>Current Loss: -8%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
