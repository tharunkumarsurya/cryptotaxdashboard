const holdings = [
  {
    coin: "BTC",
    amount: "0.5",
    avgBuy: "₹45,00,000",
    current: "₹60,00,000",
    pnl: "+18%",
  },
  {
    coin: "ETH",
    amount: "2",
    avgBuy: "₹2,00,000",
    current: "₹2,50,000",
    pnl: "+12%",
  },
  {
    coin: "DOGE",
    amount: "1000",
    avgBuy: "₹20",
    current: "₹14",
    pnl: "-12%",
  },
];

export default function HoldingsTable() {
  return (
    <div className="bg-[#111827] p-5 rounded-xl">
      <h2 className="text-2xl font-bold mb-4">
        Holdings
      </h2>

      <table className="w-full">
        <thead>
          <tr className="text-left text-gray-400">
            <th className="pb-3">Coin</th>
            <th>Holdings</th>
            <th>Avg Buy</th>
            <th>Current</th>
            <th>P/L</th>
          </tr>
        </thead>

        <tbody>
          {holdings.map((coin, index) => (
            <tr
              key={index}
              className="border-t border-gray-700"
            >
              <td className="py-4">{coin.coin}</td>
              <td>{coin.amount}</td>
              <td>{coin.avgBuy}</td>
              <td>{coin.current}</td>

              <td
                className={
                  coin.pnl.includes("-")
                    ? "text-red-400"
                    : "text-green-400"
                }
              >
                {coin.pnl}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}