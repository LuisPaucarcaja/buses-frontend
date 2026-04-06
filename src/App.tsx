import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import { BusListPage } from "./pages/BusListPage";
import { BusDetailPage } from "./pages/BusDetailPage";

export default function App() {
  return (
    <BrowserRouter>
      <div className="container mt-4">
        <ul className="nav nav-tabs mb-4">
          <li className="nav-item">
            <NavLink className="nav-link" to="/bus">
              Buses
            </NavLink>
          </li>
        </ul>

        <Routes>
          <Route path="/bus" element={<BusListPage />} />
          <Route path="/bus/:id" element={<BusDetailPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}