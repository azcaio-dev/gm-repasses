import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CarCard from "@/shared/CarCard";
import { supabase } from "@/lib/supabase";

const categorias = ["Todos", "Hatch", "Sedan", "SUV", "Picape", "Utilitario"];

export default function Stock() {
  const navigate = useNavigate();
  const [carros, setCarros] = useState([]);
  const [categoriaAtiva, setCategoriaAtiva] = useState("Todos");

  useEffect(() => {
    async function buscar() {
      const { data } = await supabase.from("carros").select("*").limit(4);
      setCarros(data || []);
    }
    buscar();
  }, []);

  const carrosFiltrados = categoriaAtiva === "Todos"
    ? carros
    : carros.filter((c) => c.carroceria === categoriaAtiva);

  return (
    <section className="stock-section">
      <div className="section-container">
        <div className="stock-header">
          <h2 className="section-title">Estoque <span>Completo</span></h2>
          <a href="/estoque" className="ver-todos">Ver todos os veículos →</a>
        </div>
        <div className="stock-categorias">
          {categorias.map((cat) => (
            <button
              key={cat}
              className={`categoria-btn ${categoriaAtiva === cat ? "ativo" : ""}`}
              onClick={() => cat === "Todos" ? setCategoriaAtiva("Todos") : navigate(`/estoque?categoria=${cat}`)}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="destaques-grid">
          {carrosFiltrados.map((carro) => (
            <CarCard key={carro.id} carro={carro} />
          ))}
        </div>
      </div>
    </section>
  );
}