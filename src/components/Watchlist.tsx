const watchlist = [
  {
    coin: "BTC",
    price: "₹60,00,000",
    change: "+2.5%",
  },
  {
    coin: "ETH",
    price: "₹2,50,000",
    change: "+1.2%",
  },
  {
    coin: "SOL",
    price: "₹14,000",
    change: "-3.2%",
  },
];

export default function Watchlist() {
  return (
    <div className="bg-[#111827] p-5 rounded-xl">
      <h2 className="text-2xl font-bold mb-4">
        Watchlist
      </h2>

      <div className="space-y-4">
        {watchlist.map((coin, index) => (
          <div
            key={index}
            className="flex justify-between bg-[#1F2937] p-4 rounded-lg"
          >
            <div>
              <h3 className="font-bold">
                {coin.coin}
              </h3>

              <p className="text-gray-400">
                {coin.price}
              </p>
            </div>

            <p
              className={
                coin.change.includes("-")
                  ? "text-red-400"
                  : "text-green-400"
              }
            >
              {coin.change}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}