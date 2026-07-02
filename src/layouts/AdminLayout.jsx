import { Outlet, useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import logo from "@/assets/logos/logo.png";

export default function AdminLayout() {
  const navigate = useNavigate();

  async function handleLogout() {
    await supabase.auth.signOut();
    navigate("/admin/login");
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
       <img src={logo} alt="Logo" style={{ width: "140px", marginBottom: "40px" }} />
        <nav className="admin-nav">
          <a href="/admin" className="admin-nav-link">Dashboard</a>
          <a href="/admin/carros" className="admin-nav-link">Carros</a>
          <a href="/admin/configuracoes" className="admin-nav-link">Configuracoes</a>
        </nav>
        <button className="admin-logout" onClick={handleLogout}>Sair</button>
      </aside>
      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  );
}