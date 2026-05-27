const cards = [
  {
    title: "Taxable Gains",
    value: "₹1,25,000",
    color: "text-green-400",
  },
  {
    title: "Tax Losses",
    value: "₹42,000",
    color: "text-red-400",
  },
  {
    title: "Tax Saved",
    value: "₹22,500",
    color: "text-yellow-400",
  },
  {
    title: "Harvesting",
    value: "4 Assets",
    color: "text-blue-400",
  },
];

export default function TaxCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
      {cards.map((card, index) => (
        <div
          key={index}
          className="bg-[#111827] p-5 rounded-xl"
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