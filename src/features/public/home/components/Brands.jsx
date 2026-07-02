import { useNavigate } from "react-router-dom";

import toyota from "@/assets/marcas/toyota.png";
import volkswagen from "@/assets/marcas/volkswagen.png";
import chevrolet from "@/assets/marcas/chevrolet.png";
import honda from "@/assets/marcas/honda.png";
import jeep from "@/assets/marcas/jeep.png";
import fiat from "@/assets/marcas/fiat.png";
import hyundai from "@/assets/marcas/hyundai.png";
import nissan from "@/assets/marcas/nissan.png";
import ford from "@/assets/marcas/ford.png";
import renault from "@/assets/marcas/renault.png";
import peugeot from "@/assets/marcas/peugeot.png";

const marcas = [
  { nome: "Toyota", logo: toyota },
  { nome: "Volkswagen", logo: volkswagen },
  { nome: "Chevrolet", logo: chevrolet },
  { nome: "Honda", logo: honda },
  { nome: "Jeep", logo: jeep },
  { nome: "Fiat", logo: fiat },
  { nome: "Hyundai", logo: hyundai },
  { nome: "Nissan", logo: nissan },
  { nome: "Ford", logo: ford },
  { nome: "Renault", logo: renault },
  { nome: "Peugeot", logo: peugeot },
];

export default function Brands() {
  const navigate = useNavigate();

  return (
    <section className="marcas-section">
      <div className="section-container">
        <h2 className="section-title">Nossas <span>Marcas</span></h2>
        <div className="marcas-grid">
          {marcas.map((marca) => (
            <div key={marca.nome} className="marca-item" onClick={() => navigate(`/estoque?marca=${marca.nome}`)}>
              <img src={marca.logo} alt={marca.nome} className="marca-logo-img" />
              <p>{marca.nome}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}