import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", value: 4000 },
  { month: "Feb", value: 7000 },
  { month: "Mar", value: 5000 },
  { month: "Apr", value: 9000 },
  { month: "May", value: 12000 },
];

export default function GrowthChart() {
  return (
    <div className="bg-[#111827] p-5 rounded-xl h-[350px]">
      <h2 className="text-2xl font-bold mb-4">
        Portfolio Growth
      </h2>

      <ResponsiveContainer width="100%" height="90%">
        <LineChart data={data}>
          <XAxis dataKey="month" stroke="#888" />
          <YAxis stroke="#888" />
          <Tooltip />

          <Line
            type="monotone"
            dataKey="value"
            stroke="#3B82F6"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}