import {
  LayoutDashboard,
  Wallet,
  BarChart3,
} from "lucide-react";

import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 min-h-screen bg-[#111827] p-5">
      <h1 className="text-3xl font-bold mb-10">
        CryptoTax
      </h1>

      <nav className="space-y-6">
        <Link
          to="/"
          className="flex items-center gap-3 text-white hover:text-blue-400 transition"
        >
          <LayoutDashboard size={22} />
          <span className="text-2xl">
            Dashboard
          </span>
        </Link>

        <Link
          to="/portfolio"
          className="flex items-center gap-3 text-white hover:text-blue-400 transition"
        >
          <Wallet size={22} />
          <span className="text-2xl">
            Portfolio
          </span>
        </Link>

        <Link
          to="/tax-insights"
          className="flex items-center gap-3 text-white hover:text-blue-400 transition"
        >
          <BarChart3 size={22} />
          <span className="text-2xl">
            Tax Insights
          </span>
        </Link>
      </nav>
    </div>
  );
}