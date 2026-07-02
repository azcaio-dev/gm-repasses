import { BrowserRouter, Routes, Route } from "react-router-dom";

import PublicLayout from "@/layouts/PublicLayout";
import Home from "@/features/public/home/pages/Home";
import StockPage from "@/features/public/stock/pages/Stock";
import CarDetail from "@/features/public/car/pages/CarDetail";

import AdminLayout from "@/layouts/AdminLayout";
import AdminLogin from "@/features/admin/pages/Login";
import AdminDashboard from "@/features/admin/pages/Dashboard";
import AdminCarros from "@/features/admin/pages/Carros";
import AdminNovoVarro from "@/features/admin/pages/NovoCarro";
import AdminConfiguracoes from "@/features/admin/pages/Configuracoes";
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import AdminEditarCarro from "@/features/admin/pages/EditarCarro";

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="estoque" element={<StockPage />} />
          <Route path="carro/:id" element={<CarDetail />} />
        </Route>

        <Route path="/admin/login" element={<AdminLogin />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/carros" element={<AdminCarros />} />
            <Route path="/admin/carros/novo" element={<AdminNovoVarro />} />
            <Route path="/admin/carros/:id" element={<AdminEditarCarro />} />
            <Route path="/admin/configuracoes" element={<AdminConfiguracoes />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}