import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", tax: 12000 },
  { month: "Feb", tax: 18000 },
  { month: "Mar", tax: 9000 },
  { month: "Apr", tax: 22000 },
];

export default function TaxChart() {
  return (
    <div className="bg-[#111827] p-5 rounded-xl h-[400px]">
      <h2 className="text-2xl font-bold mb-4">
        Monthly Tax Analytics
      </h2>

      <div className="w-full h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />

            <Bar
              dataKey="tax"
              fill="#3B82F6"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}