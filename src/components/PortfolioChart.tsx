
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "BTC", value: 40 },
  { name: "ETH", value: 30 },
  { name: "SOL", value: 20 },
  { name: "ADA", value: 10 },
];

const COLORS = ["#3B82F6", "#22C55E", "#F59E0B", "#EF4444"];

export default function PortfolioChart() {
  return (
    <div className="bg-[#111827] rounded-xl p-5 h-[350px]">
      <h2 className="text-xl font-bold mb-4">Portfolio Allocation</h2>

      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={100}
            dataKey="value"
            label
          >
            {data.map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>

          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
