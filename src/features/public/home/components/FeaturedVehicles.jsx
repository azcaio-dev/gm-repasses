import { useEffect, useState } from "react";
import CarCard from "@/shared/CarCard";
import { supabase } from "@/lib/supabase";

export default function FeaturedVehicles() {
  const [carros, setCarros] = useState([]);

  useEffect(() => {
    async function buscar() {
      const { data } = await supabase
        .from("carros")
        .select("*")
        .eq("destaque", true)
        .limit(4);
      setCarros(data || []);
    }
    buscar();
  }, []);

  if (carros.length === 0) return null;

  return (
    <section className="destaques-section">
      <div className="section-container">
        <div className="destaques-header">
          <h2 className="section-title">Veículos em <span>Destaque</span></h2>
          <a href="/estoque" className="ver-todos">Ver todos →</a>
        </div>
        <div className="destaques-grid">
          {carros.map((carro) => (
            <CarCard key={carro.id} carro={carro} />
          ))}
        </div>
      </div>
    </section>
  );
}