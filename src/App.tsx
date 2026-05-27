
// import { Routes, Route } from "react-router-dom";
// import Dashboard from "./pages/Dashboard";
// import Sidebar from "./components/Sidebar";

// export default function App() {
//   return (
//     <div className="flex min-h-screen bg-[#0B0F19] text-white">
//       <Sidebar />
//       <div className="flex-1 p-6">
//         <Routes>
//           <Route path="/" element={<Dashboard />} />
//         </Routes>
//       </div>
//     </div>
//   );
// }


import { Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Portfolio from "./pages/Portfolio";
import TaxInsights from "./pages/TaxInsights";

import Sidebar from "./components/Sidebar";

export default function App() {
  return (
    <div className="flex min-h-screen bg-[#0B0F19] text-white">
      <Sidebar />

      <div className="flex-1 p-6">
        <Routes>
          <Route path="/" element={<Dashboard />} />

          <Route
            path="/Portfolio"
            element={<Portfolio />}
          />

          <Route
            path="/Tax-Insights"
            element={<TaxInsights />}
          />
        </Routes>
      </div>
    </div>
  );
}