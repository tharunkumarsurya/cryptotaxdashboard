
type Props = {
  title: string;
  value: string;
  color?: string;
};

export default function StatsCard({ title, value, color }: Props) {
  return (
    <div className="bg-[#111827] rounded-xl p-5 shadow-lg">
      <h2 className="text-gray-400">{title}</h2>
      <p className={`text-3xl font-bold mt-2 ${color}`}>
        {value}
      </p>
    </div>
  );
}
