import { useState } from "react";
import { useNavigate } from "react-router-dom";
import heroBg from "@/assets/images/hero.png";

export default function Hero() {
  const navigate = useNavigate();
  const [marca, setMarca] = useState("");
  const [categoria, setCategoria] = useState("");
  const [preco, setPreco] = useState("");
  const [ano, setAno] = useState("");

  function handleBuscar() {
  const params = new URLSearchParams();
  if (marca) params.set("marca", marca);
  if (categoria) params.set("categoria", categoria);
  if (preco) params.set("preco", preco);
  if (ano) params.set("ano", ano);
  navigate(`/estoque?${params.toString()}`);
}

  return (
    <section className="hero" >
      <div className="hero-overlay" />

      <div className="hero-content">
        <h1 className="hero-title">
          Encontre <br /> o carro ideal <br />
          <span>para você.</span>
        </h1>

        <p className="hero-subtitle">
          Os melhores seminovos com qualidade, procedência e o melhor atendimento.
        </p>

        <div className="hero-filter">
          <div className="filter-group">
            <p>Marca</p>
            <select onChange={(e) => setMarca(e.target.value)}>
              <option value="">Todas as marcas</option>
              <option>Toyota</option>
              <option>Volkswagen</option>
              <option>Chevrolet</option>
              <option>Honda</option>
              <option>Jeep</option>
              <option>Fiat</option>
              <option>Hyundai</option>
              <option>Nissan</option>
              <option>Ford</option>
              <option>Renault</option>
              <option>Peugeot</option>
            </select>
          </div>
          <div className="filter-group">
            <p>Categoria</p>
            <select onChange={(e) => setCategoria(e.target.value)}>
              <option value="">Todas</option>
              <option>Hatch</option>
              <option>Sedan</option>
              <option>SUV</option>
              <option>Picape</option>
              <option>Utilitario</option>
            </select>
          </div>
          <div className="filter-group">
        <p>Preco</p>
        <select onChange={(e) => setPreco(e.target.value)}>
            <option value="">Faixa de preco</option>
            <option value="0-50000">Ate R$ 50.000</option>
            <option value="50000-100000">R$ 50.000 a R$ 100.000</option>
            <option value="100000-150000">R$ 100.000 a R$ 150.000</option>
            <option value="150000-999999">Acima de R$ 150.000</option>
        </select>
        </div>
          <div className="filter-group">
        <p>Ano</p>
        <select onChange={(e) => setAno(e.target.value)}>
            <option value="">Todos os anos</option>
            <option>2008</option>
            <option>2009</option>
            <option>2010</option>
            <option>2011</option>
            <option>2012</option>
            <option>2013</option>
            <option>2014</option>
            <option>2015</option>
            <option>2016</option>
            <option>2017</option>
            <option>2018</option>
            <option>2019</option>
            <option>2020</option>
            <option>2021</option>
            <option>2022</option>
            <option>2023</option>
            <option>2024</option>
            <option>2025</option>
            <option>2026</option>
            <option>2027</option>
        </select>
        </div>
          <button className="filter-btn" onClick={handleBuscar}>
            Buscar veículos
          </button>
        </div>
      </div>
    </section>
  );
}