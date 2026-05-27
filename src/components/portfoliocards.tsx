const cards = [
  {
    title: "Total Balance",
    value: "₹12,45,000",
    color: "text-blue-400",
  },
  {
    title: "Today's Profit",
    value: "+₹12,450",
    color: "text-green-400",
  },
  {
    title: "Tax Saved",
    value: "₹22,000",
    color: "text-yellow-400",
  },
  {
    title: "Assets",
    value: "12 Coins",
    color: "text-red-400",
  },
];

export default function portfolioCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
      {cards.map((card, index) => (
        <div
          key={index}
          className="bg-[#111827] p-5 rounded-xl shadow-lg"
        >
          <h2 className="text-gray-400">
            {card.title}
          </h2>

          <p className={`text-3xl font-bold mt-3 ${card.color}`}>
            {card.value}
          </p>
        </div>
      ))}
    </div>
  );
}