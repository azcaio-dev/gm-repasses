import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";

export default function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ total: 0, destaques: 0, marcas: 0 });

  useEffect(() => {
    async function buscar() {
      const { count: total } = await supabase.from("carros").select("*", { count: "exact", head: true });
      const { count: destaques } = await supabase.from("carros").select("*", { count: "exact", head: true }).eq("destaque", true);
      const { data: marcasData } = await supabase.from("carros").select("marca");
      const marcasUnicas = new Set(marcasData?.map((c) => c.marca)).size;
      setStats({ total: total || 0, destaques: destaques || 0, marcas: marcasUnicas });
    }
    buscar();
  }, []);

  return (
    <div>
      <div className="admin-header">
        <h1 className="admin-page-title">Dashboard</h1>
        <button className="admin-btn-salvar" onClick={() => navigate("/admin/carros/novo")}>
          + Novo Carro
        </button>
      </div>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <p className="dashboard-card-label">Total de carros</p>
          <p className="dashboard-card-value">{stats.total}</p>
        </div>
        <div className="dashboard-card">
          <p className="dashboard-card-label">Carros em destaque</p>
          <p className="dashboard-card-value">{stats.destaques}</p>
        </div>
        <div className="dashboard-card">
          <p className="dashboard-card-label">Marcas cadastradas</p>
          <p className="dashboard-card-value">{stats.marcas}</p>
        </div>
      </div>
    </div>
  );
}