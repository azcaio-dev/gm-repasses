import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { FaWhatsapp } from "react-icons/fa";

export default function CarDetail() {
  const { id } = useParams();
  const [carro, setCarro] = useState(null);
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [opcionais, setOpcionais] = useState([]);

  const [fotos, setFotos] = useState([]);
  const [fotoPrincipal, setFotoPrincipal] = useState(0);

useEffect(() => {
  async function buscar() {
    const { data: carroData } = await supabase.from("carros").select("*").eq("id", id).single();
    const { data: opcionaisData } = await supabase.from("opcionais_carro").select("*").eq("carro_id", id);
    const { data: fotosData } = await supabase.from("fotos_carro").select("*").eq("carro_id", id).order("ordem");
    const { data: configData } = await supabase.from("configuracoes_loja").select("*").single();
    setCarro(carroData);
    setOpcionais(opcionaisData || []);
    setFotos(fotosData || []);
    setConfig(configData);
    setLoading(false);
  }
  buscar();
}, [id]);

  if (loading) return <p style={{ padding: "120px 48px" }}>Carregando...</p>;

  if (!carro) return (
    <main className="car-detail-page">
      <div className="section-container">
        <h1 className="section-title">Veiculo <span>nao encontrado</span></h1>
      </div>
    </main>
  );

  return (
    <main className="car-detail-page">
      <div className="section-container">

        <div className="car-detail-grid">
          <div className="car-gallery">
            {fotos.length > 0
              ? <img src={fotos[fotoPrincipal].url} alt={carro.modelo} className="car-main-image" />
              : <div className="car-main-image" />
            }
            <div className="car-thumbnails">
              {fotos.map((foto, i) => (
                <img key={foto.id} src={foto.url} alt={`foto ${i}`} className={`car-thumb ${i === fotoPrincipal ? "ativo" : ""}`} onClick={() => setFotoPrincipal(i)} />
              ))}
            </div>
          </div>

          <div className="car-detail-info">
            <p className="car-detail-marca">{carro.marca} • {carro.carroceria}</p>
            <h1 className="car-detail-nome">{carro.marca} {carro.modelo}</h1>
            <p className="car-detail-versao">{carro.versao}</p>
            <p className="car-detail-preco">R$ {Number(carro.preco).toLocaleString("pt-BR")}</p>
            <div className="car-detail-badges">
              <span>📅 {carro.ano_fabricacao}/{carro.ano_modelo}</span>
              <span>📍 {carro.km} km</span>
              <span>⛽ {carro.combustivel}</span>
              <span>⚙️ {carro.cambio}</span>
            </div>
            <a href={`https://wa.me/${config?.whatsapp}`} target="_blank" className="car-whatsapp-btn">
              <FaWhatsapp size={22} /> Tenho interesse neste veiculo
            </a>
          </div>
        </div>

        <div className="car-specs">
          <h2 className="section-title">Especificacoes <span>Tecnicas</span></h2>
          <div className="specs-grid">
            <div className="spec-item"><p className="spec-label">Motor</p><p className="spec-value">{carro.motor}</p></div>
            <div className="spec-item"><p className="spec-label">Potencia</p><p className="spec-value">{carro.potencia}</p></div>
            <div className="spec-item"><p className="spec-label">Cambio</p><p className="spec-value">{carro.cambio}</p></div>
            <div className="spec-item"><p className="spec-label">Combustivel</p><p className="spec-value">{carro.combustivel}</p></div>
            <div className="spec-item"><p className="spec-label">Tracao</p><p className="spec-value">{carro.tracao}</p></div>
            <div className="spec-item"><p className="spec-label">Portas</p><p className="spec-value">{carro.portas}</p></div>
            <div className="spec-item"><p className="spec-label">Cor</p><p className="spec-value">{carro.cor}</p></div>
            <div className="spec-item"><p className="spec-label">Final da placa</p><p className="spec-value">{carro.final_placa}</p></div>
          </div>
        </div>

        <div className="car-opcionais">
        <h2 className="section-title">Opcionais <span>e Extras</span></h2>
        <div className="opcionais-grid">
            {opcionais.map((op) => (
            <span key={op.id} className="opcional-item">✓ {op.nome}</span>
            ))}
        </div>
        </div>

        <div className="car-descricao">
          <h2 className="section-title">Descricao <span>do Veiculo</span></h2>
          <p>{carro.descricao}</p>
        </div>

      </div>
    </main>
  );
}