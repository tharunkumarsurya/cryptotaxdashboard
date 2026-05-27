const taxData = [
  {
    coin: "BTC",
    gain: "₹50,000",
    tax: "₹15,000",
  },
  {
    coin: "ETH",
    gain: "₹25,000",
    tax: "₹7,500",
  },
  {
    coin: "DOGE",
    gain: "-₹10,000",
    tax: "₹0",
  },
];

export default function TaxTable() {
  return (
    <div className="bg-[#111827] p-5 rounded-xl">
      <h2 className="text-2xl font-bold mb-4">
        Tax Breakdown
      </h2>

      <table className="w-full">
        <thead>
          <tr className="text-left text-gray-400">
            <th className="pb-3">Coin</th>
            <th>Gain/Loss</th>
            <th>Tax</th>
          </tr>
        </thead>

        <tbody>
          {taxData.map((coin, index) => (
            <tr
              key={index}
              className="border-t border-gray-700"
            >
              <td className="py-4">
                {coin.coin}
              </td>

              <td
                className={
                  coin.gain.includes("-")
                    ? "text-red-400"
                    : "text-green-400"
                }
              >
                {coin.gain}
              </td>

              <td>{coin.tax}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}