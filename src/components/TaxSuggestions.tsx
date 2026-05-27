const suggestions = [
  {
    coin: "DOGE",
    saving: "₹5,000",
    loss: "-12%",
  },
  {
    coin: "ADA",
    saving: "₹3,500",
    loss: "-8%",
  },
];

export default function TaxSuggestions() {
  return (
    <div className="bg-[#111827] p-5 rounded-xl">
      <h2 className="text-2xl font-bold mb-4">
        Tax Suggestions
      </h2>

      <div className="space-y-4">
        {suggestions.map((item, index) => (
          <div
            key={index}
            className="bg-[#1F2937] p-4 rounded-lg"
          >
            <h3 className="text-red-400 font-bold">
              Sell {item.coin}
            </h3>

            <p>
              Tax Saving: {item.saving}
            </p>

            <p>
              Current Loss: {item.loss}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}