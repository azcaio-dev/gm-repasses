import { useState, useEffect, useRef, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import CarCard from "@/shared/CarCard";

const categorias = ["Todos", "Hatch", "Sedan", "SUV", "Picape", "Utilitario"];
const POR_PAGINA = 8;
const anos = ["2019", "2020", "2021", "2022", "2023", "2024"];
const faixasPreco = [
  { label: "Ate R$ 50.000", min: 0, max: 50000 },
  { label: "R$ 50.000 a R$ 100.000", min: 50000, max: 100000 },
  { label: "R$ 100.000 a R$ 150.000", min: 100000, max: 150000 },
  { label: "Acima de R$ 150.000", min: 150000, max: 9999999 },
];

export default function StockPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [carros, setCarros] = useState([]);
  const [categoriaAtiva, setCategoriaAtiva] = useState("Todos");
  const [marcaAtiva, setMarcaAtiva] = useState(null);
  const [anoAtivo, setAnoAtivo] = useState("");
  const [precoAtivo, setPrecoAtivo] = useState("");
  const [pagina, setPagina] = useState(0);
  const [temMais, setTemMais] = useState(true);
  const [loading, setLoading] = useState(false);
  const observerRef = useRef(null);

  function resetar() {
    setCarros([]);
    setPagina(0);
    setTemMais(true);
  }

  useEffect(() => {
  const cat = searchParams.get("categoria");
  setCategoriaAtiva(cat || "Todos");
  resetar();
}, [searchParams]);

  useEffect(() => {
    async function buscar() {
      if (!temMais || loading) return;
      setLoading(true);

      const cat = searchParams.get("categoria");
      const marca = searchParams.get("marca");

      let query = supabase.from("carros").select("*").range(pagina * POR_PAGINA, (pagina + 1) * POR_PAGINA - 1);
      if (marca) query = query.eq("marca", marca);
      else if (cat && cat !== "Todos") query = query.eq("carroceria", cat);
      if (anoAtivo) query = query.eq("ano_modelo", anoAtivo);
      if (precoAtivo) {
        const faixa = faixasPreco.find((f) => f.label === precoAtivo);
        if (faixa) query = query.gte("preco", faixa.min).lte("preco", faixa.max);
      }
      const { data } = await query;
      if (!data || data.length < POR_PAGINA) setTemMais(false);
      if (pagina === 0) setCarros(data || []);
      else setCarros((prev) => [...prev, ...(data || [])]);
      setLoading(false);
    }
    buscar();
  }, [pagina, searchParams, anoAtivo, precoAtivo]);

  const ultimoCard = useCallback((node) => {
    if (loading) return;
    if (observerRef.current) observerRef.current.disconnect();
    observerRef.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && temMais) setPagina((prev) => prev + 1);
    });
    if (node) observerRef.current.observe(node);
  }, [loading, temMais]);

  function handleCategoria(cat) {
    setCategoriaAtiva(cat);
    setMarcaAtiva(null);
    resetar();
    if (cat === "Todos") setSearchParams({});
    else setSearchParams({ categoria: cat });
  }

  function handleAno(e) {
    setAnoAtivo(e.target.value);
    resetar();
  }

  function handlePreco(e) {
    setPrecoAtivo(e.target.value);
    resetar();
  }

  return (
    <main className="stock-page">
      <div className="section-container">
        <div className="stock-header">
          <h1 className="section-title">Estoque <span>Completo</span></h1>
        </div>

        <div className="stock-filtros">
          <div className="stock-categorias">
            {categorias.map((cat) => (
              <button
                key={cat}
                className={`categoria-btn ${categoriaAtiva === cat ? "ativo" : ""}`}
                onClick={() => handleCategoria(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="stock-selects">
            <select className="stock-select" value={anoAtivo} onChange={handleAno}>
              <option value="">Todos os anos</option>
              {anos.map((ano) => <option key={ano}>{ano}</option>)}
            </select>
            <select className="stock-select" value={precoAtivo} onChange={handlePreco}>
              <option value="">Faixa de preco</option>
              {faixasPreco.map((f) => <option key={f.label}>{f.label}</option>)}
            </select>
          </div>
        </div>

        <div className="destaques-grid">
          {carros.map((carro, index) => {
            const isUltimo = index === carros.length - 1;
            return (
              <div key={carro.id} ref={isUltimo ? ultimoCard : null}>
                <CarCard carro={carro} />
              </div>
            );
          })}
        </div>
        {loading && <p style={{ textAlign: "center", padding: "24px", color: "#6b7280" }}>Carregando...</p>}
        {!temMais && carros.length > 0 && <p style={{ textAlign: "center", padding: "24px", color: "#6b7280" }}>Todos os veiculos carregados.</p>}
        {!loading && carros.length === 0 && <p style={{ color: "#6b7280" }}>Nenhum veiculo encontrado.</p>}
      </div>
    </main>
  );
}