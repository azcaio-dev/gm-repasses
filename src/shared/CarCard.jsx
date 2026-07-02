import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";

export default function CarCard({ carro }) {
  const navigate = useNavigate();
  const [foto, setFoto] = useState(null);

  useEffect(() => {
    async function buscarFoto() {
      const { data } = await supabase
        .from("fotos_carro")
        .select("url")
        .eq("carro_id", carro.id)
        .order("ordem")
        .limit(1);
      if (data && data.length > 0) setFoto(data[0].url);
    }
    buscarFoto();
  }, [carro.id]);

  return (
    <div className="carro-card" onClick={() => navigate(`/carro/${carro.id}`)} style={{ cursor: "pointer" }}>
      {foto
        ? <img src={foto} alt={carro.modelo} className="carro-imagem" style={{ objectFit: "cover" }} />
        : <div className="carro-imagem" />
      }
      <div className="carro-info">
        <h3>{carro.marca} {carro.modelo}</h3>
        <p className="carro-versao">{carro.versao}</p>
        <div className="carro-detalhes">
          <span>📅 {carro.ano_fabricacao}/{carro.ano_modelo}</span>
          <span>📍 {carro.km} km</span>
        </div>
        <p className="carro-preco">R$ {Number(carro.preco).toLocaleString("pt-BR")}</p>
      </div>
    </div>
  );
}