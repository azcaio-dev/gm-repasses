import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";

export default function Carros() {
  const navigate = useNavigate();
  const [carros, setCarros] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function buscarCarros() {
      const { data } = await supabase.from("carros").select("*").order("created_at", { ascending: false });
      setCarros(data || []);
      setLoading(false);
    }
    buscarCarros();
  }, []);

  async function handleDeletar(id) {
    if (!confirm("Tem certeza que deseja deletar este carro?")) return;
    await supabase.from("carros").delete().eq("id", id);
    setCarros((prev) => prev.filter((c) => c.id !== id));
  }

  return (
    <div>
      <div className="admin-header">
        <h1 className="admin-page-title">Carros</h1>
        <button className="admin-btn-salvar" onClick={() => navigate("/admin/carros/novo")}>
          + Novo Carro
        </button>
      </div>

      {loading && <p>Carregando...</p>}

      {!loading && carros.length === 0 && (
        <p style={{ color: "#6b7280" }}>Nenhum carro cadastrado ainda.</p>
      )}

      <div className="carros-lista">
        {carros.map((carro) => (
          <div key={carro.id} className="carro-lista-item">
            <div>
              <p className="carro-lista-nome">{carro.marca} {carro.modelo}</p>
              <p className="carro-lista-detalhe">{carro.versao} • {carro.ano_fabricacao}/{carro.ano_modelo} • {carro.km} km</p>
            </div>
            <div className="carro-lista-acoes">
              <p className="carro-lista-preco">R$ {Number(carro.preco).toLocaleString("pt-BR")}</p>
              {carro.destaque && <span className="carro-badge-destaque">Destaque</span>}
              <button className="btn-editar" onClick={() => navigate(`/admin/carros/${carro.id}`)}>Editar</button>
              <button className="btn-deletar" onClick={() => handleDeletar(carro.id)}>Deletar</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}