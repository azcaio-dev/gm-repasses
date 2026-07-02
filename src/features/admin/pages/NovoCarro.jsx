import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";

const opcionaisDisponiveis = [
  "Ar condicionado", "Direcao eletrica", "Multimidia", "Camera de re",
  "Sensor de estacionamento", "Rodas de liga leve", "Vidros eletricos",
  "Trava eletrica", "Teto solar", "Bancos de couro", "Piloto automatico",
  "Farol de neblina", "Alarme", "Bluetooth", "GPS", "Controle de tracao",
];

export default function NovoCarro() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");
  const [opcionaisSelecionados, setOpcionaisSelecionados] = useState([]);
  const [fotos, setFotos] = useState([]);
  const [previews, setPreviews] = useState([]);

  const [form, setForm] = useState({
    marca: "", modelo: "", versao: "", ano_fabricacao: "", ano_modelo: "",
    preco: "", km: "", combustivel: "", cambio: "", motor: "", potencia: "",
    tracao: "", portas: "", cor: "", final_placa: "", carroceria: "", preco_custo: "", descricao: "", destaque: false,
  });

 function handleFotos(e) {
  const arquivos = Array.from(e.target.files);
  const permitidos = arquivos.slice(0, 10 - fotos.length);
  setFotos((prev) => [...prev, ...permitidos]);
  setPreviews((prev) => [...prev, ...permitidos.map((f) => URL.createObjectURL(f))]);
}

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  }

  function handleOpcional(op) {
    setOpcionaisSelecionados((prev) =>
      prev.includes(op) ? prev.filter((o) => o !== op) : [...prev, op]
    );
  }

  async function handleSalvar() {
  setLoading(true);
  setErro("");
  const { data, error } = await supabase.from("carros").insert([form]).select().single();
  if (error) { setErro(error.message); setLoading(false); return; }

  if (opcionaisSelecionados.length > 0) {
    const opcionaisParaInserir = opcionaisSelecionados.map((op) => ({ carro_id: data.id, nome: op }));
    await supabase.from("opcionais_carro").insert(opcionaisParaInserir);
  }

  for (let i = 0; i < fotos.length; i++) {
    const foto = fotos[i];
    const caminho = `${data.id}/${i}-${foto.name}`;
    const { data: uploadData } = await supabase.storage.from("fotos-carros").upload(caminho, foto);
    if (uploadData) {
      const { data: urlData } = supabase.storage.from("fotos-carros").getPublicUrl(caminho);
      await supabase.from("fotos_carro").insert([{ carro_id: data.id, url: urlData.publicUrl, ordem: i }]);
    }
  }

  navigate("/admin/carros");
  setLoading(false);
}

  return (
    <div>
      <h1 className="admin-page-title">Cadastrar Novo Carro</h1>

      <div className="form-grid">
        <div className="form-field">
          <label>Marca</label>
          <input name="marca" value={form.marca} onChange={handleChange} placeholder="Ex: Toyota" />
        </div>
        <div className="form-field">
          <label>Modelo</label>
          <input name="modelo" value={form.modelo} onChange={handleChange} placeholder="Ex: Corolla" />
        </div>
        <div className="form-field">
          <label>Versao</label>
          <input name="versao" value={form.versao} onChange={handleChange} placeholder="Ex: 2.0 XEI Flex" />
        </div>
        <div className="form-field">
          <label>Ano Fabricacao</label>
          <input name="ano_fabricacao" value={form.ano_fabricacao} onChange={handleChange} placeholder="Ex: 2021" />
        </div>
        <div className="form-field">
          <label>Ano Modelo</label>
          <input name="ano_modelo" value={form.ano_modelo} onChange={handleChange} placeholder="Ex: 2022" />
        </div>
        <div className="form-field">
          <label>Preco</label>
          <input name="preco" value={form.preco} onChange={handleChange} placeholder="Ex: 129900" />
        </div>
        <div className="form-field">
          <label>Kilometragem</label>
          <input name="km" value={form.km} onChange={handleChange} placeholder="Ex: 32000" />
        </div>
        <div className="form-field">
          <label>Combustivel</label>
          <select name="combustivel" value={form.combustivel} onChange={handleChange}>
            <option value="">Selecione</option>
            <option>Flex</option>
            <option>Gasolina</option>
            <option>Diesel</option>
            <option>Eletrico</option>
            <option>Hibrido</option>
          </select>
        </div>
        <div className="form-field">
          <label>Cambio</label>
          <select name="cambio" value={form.cambio} onChange={handleChange}>
            <option value="">Selecione</option>
            <option>Automatico</option>
            <option>Manual</option>
            <option>CVT</option>
          </select>
        </div>
        <div className="form-field">
          <label>Motor</label>
          <input name="motor" value={form.motor} onChange={handleChange} placeholder="Ex: 2.0" />
        </div>
        <div className="form-field">
          <label>Potencia</label>
          <input name="potencia" value={form.potencia} onChange={handleChange} placeholder="Ex: 177 cv" />
        </div>
        <div className="form-field">
          <label>Tracao</label>
          <select name="tracao" value={form.tracao} onChange={handleChange}>
            <option value="">Selecione</option>
            <option>4x2</option>
            <option>4x4</option>
            <option>AWD</option>
          </select>
        </div>
        <div className="form-field">
          <label>Portas</label>
          <select name="portas" value={form.portas} onChange={handleChange}>
            <option value="">Selecione</option>
            <option>2</option>
            <option>4</option>
          </select>
        </div>
        <div className="form-field">
          <label>Cor</label>
          <input name="cor" value={form.cor} onChange={handleChange} placeholder="Ex: Preto" />
        </div>
        <div className="form-field">
          <label>Final da Placa</label>
          <input name="final_placa" value={form.final_placa} onChange={handleChange} placeholder="Ex: 7" />
        </div>
        <div className="form-field">
          <label>Carroceria</label>
          <select name="carroceria" value={form.carroceria} onChange={handleChange}>
            <option value="">Selecione</option>
            <option>Hatch</option>
            <option>Sedan</option>
            <option>SUV</option>
            <option>Picape</option>
            <option>Utilitario</option>
          </select>
        </div>
        <div className="form-field">
          <label>Preco de Custo</label>
          <input name="preco_custo" value={form.preco_custo} onChange={handleChange} placeholder="Ex: 95000" />
        </div>
      </div>

      <div className="form-field full">
        <label>Descricao</label>
        <textarea name="descricao" value={form.descricao} onChange={handleChange} rows={4} placeholder="Descreva o veiculo..." />
      </div>

      <div className="form-opcionais">
        <label>Opcionais</label>
        <div className="opcionais-check-grid">
          {opcionaisDisponiveis.map((op) => (
            <div key={op} className="opcional-check" onClick={() => handleOpcional(op)}>
              <input type="checkbox" readOnly checked={opcionaisSelecionados.includes(op)} />
              <span>{op}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="form-fotos">
        <label>Fotos do veiculo (ate 10)</label>
        <div className="upload-area" onClick={() => document.getElementById("upload-fotos").click()}>
          <p><span>Clique aqui</span> para selecionar as fotos</p>
          <p>JPG, PNG ou WEBP • Ate 10 fotos</p>
        </div>
        <input
          id="upload-fotos"
          type="file"
          accept="image/*"
          multiple
          className="upload-input"
          onChange={handleFotos}
        />
        {previews.length > 0 && (
          <div className="fotos-preview">
            {previews.map((src, i) => (
              <img key={i} src={src} alt={`foto ${i}`} className="foto-preview-thumb" />
            ))}
          </div>
        )}
      </div>

      <div className="form-checkbox">
        <input type="checkbox" name="destaque" checked={form.destaque} onChange={handleChange} id="destaque" />
        <label htmlFor="destaque">Marcar como destaque na home</label>
      </div>

      {erro && <p className="login-erro">{erro}</p>}

      <button className="admin-btn-salvar" onClick={handleSalvar} disabled={loading}>
        {loading ? "Salvando..." : "Salvar Carro"}
      </button>
    </div>
  );
}