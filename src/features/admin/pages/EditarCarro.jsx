import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "@/lib/supabase";

const opcionaisDisponiveis = [
  "Ar condicionado", "Direcao eletrica", "Multimidia", "Camera de re",
  "Sensor de estacionamento", "Rodas de liga leve", "Vidros eletricos",
  "Trava eletrica", "Teto solar", "Bancos de couro", "Piloto automatico",
  "Farol de neblina", "Alarme", "Bluetooth", "GPS", "Controle de tracao",
];

export default function EditarCarro() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");
  const [opcionaisSelecionados, setOpcionaisSelecionados] = useState([]);

  const [fotosExistentes, setFotosExistentes] = useState([]);
  const [novasFotos, setNovasFotos] = useState([]);
  const [previews, setPreviews] = useState([]);                                  

  const [form, setForm] = useState({
    marca: "", modelo: "", versao: "", ano_fabricacao: "", ano_modelo: "",
    preco: "", km: "", combustivel: "", cambio: "", motor: "", potencia: "",
    tracao: "", portas: "", cor: "", final_placa: "", carroceria: "", preco_custo: "", descricao: "", destaque: false,
  });

  useEffect(() => {
  async function buscar() {
    const { data: carroData } = await supabase.from("carros").select("*").eq("id", id).single();
    const { data: opcionaisData } = await supabase.from("opcionais_carro").select("*").eq("carro_id", id);
    const { data: fotosData } = await supabase.from("fotos_carro").select("*").eq("carro_id", id).order("ordem");
    if (carroData) setForm(carroData);
    if (opcionaisData) setOpcionaisSelecionados(opcionaisData.map((o) => o.nome));
    if (fotosData) setFotosExistentes(fotosData);
    setLoading(false);
  }
  buscar();
}, [id]);
  
function handleNovasFotos(e) {
  const arquivos = Array.from(e.target.files);
  const total = fotosExistentes.length + novasFotos.length + arquivos.length;
  const permitidos = arquivos.slice(0, 10 - fotosExistentes.length - novasFotos.length);
  setNovasFotos((prev) => [...prev, ...permitidos]);
  setPreviews((prev) => [...prev, ...permitidos.map((f) => URL.createObjectURL(f))]);
}

async function handleRemoverFoto(fotoId) {
  await supabase.from("fotos_carro").delete().eq("id", fotoId);
  setFotosExistentes((prev) => prev.filter((f) => f.id !== fotoId));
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
  setSalvando(true);
  setErro("");
  const { error } = await supabase.from("carros").update(form).eq("id", id);
  if (error) { setErro(error.message); setSalvando(false); return; }

  await supabase.from("opcionais_carro").delete().eq("carro_id", id);
  if (opcionaisSelecionados.length > 0) {
    const opcionaisParaInserir = opcionaisSelecionados.map((op) => ({ carro_id: id, nome: op }));
    await supabase.from("opcionais_carro").insert(opcionaisParaInserir);
  }

  for (let i = 0; i < novasFotos.length; i++) {
    const foto = novasFotos[i];
    const caminho = `${id}/${Date.now()}-${foto.name}`;
    const { data: uploadData } = await supabase.storage.from("fotos-carros").upload(caminho, foto);
    if (uploadData) {
      const { data: urlData } = supabase.storage.from("fotos-carros").getPublicUrl(caminho);
      await supabase.from("fotos_carro").insert([{ carro_id: id, url: urlData.publicUrl, ordem: fotosExistentes.length + i }]);
    }
  }

  navigate("/admin/carros");
  setSalvando(false);
}

  if (loading) return <p>Carregando...</p>;

  return (
    <div>
      <h1 className="admin-page-title">Editar Carro</h1>

      <div className="form-grid">
        <div className="form-field">
          <label>Marca</label>
          <input name="marca" value={form.marca} onChange={handleChange} />
        </div>
        <div className="form-field">
          <label>Modelo</label>
          <input name="modelo" value={form.modelo} onChange={handleChange} />
        </div>
        <div className="form-field">
          <label>Versao</label>
          <input name="versao" value={form.versao} onChange={handleChange} />
        </div>
        <div className="form-field">
          <label>Ano Fabricacao</label>
          <input name="ano_fabricacao" value={form.ano_fabricacao} onChange={handleChange} />
        </div>
        <div className="form-field">
          <label>Ano Modelo</label>
          <input name="ano_modelo" value={form.ano_modelo} onChange={handleChange} />
        </div>
        <div className="form-field">
          <label>Preco</label>
          <input name="preco" value={form.preco} onChange={handleChange} />
        </div>
        <div className="form-field">
          <label>Kilometragem</label>
          <input name="km" value={form.km} onChange={handleChange} />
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
          <input name="motor" value={form.motor} onChange={handleChange} />
        </div>
        <div className="form-field">
          <label>Potencia</label>
          <input name="potencia" value={form.potencia} onChange={handleChange} />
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
          <input name="cor" value={form.cor} onChange={handleChange} />
        </div>
        <div className="form-field">
          <label>Final da Placa</label>
          <input name="final_placa" value={form.final_placa} onChange={handleChange} />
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
        <textarea name="descricao" value={form.descricao} onChange={handleChange} rows={4} />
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
        <label>Fotos do veiculo</label>
        {fotosExistentes.length > 0 && (
          <div className="fotos-preview">
            {fotosExistentes.map((foto) => (
              <div key={foto.id} style={{ position: "relative" }}>
                <img src={foto.url} alt="foto" className="foto-preview-thumb" />
                <button type="button" onClick={() => handleRemoverFoto(foto.id)} className="foto-remover-btn">×</button>
              </div>
            ))}
          </div>
        )}
        {fotosExistentes.length < 10 && (
          <>
            <div className="upload-area" onClick={() => document.getElementById("upload-fotos").click()}>
              <p><span>Clique aqui</span> para adicionar mais fotos</p>
              <p>JPG, PNG ou WEBP • {10 - fotosExistentes.length} slots disponíveis</p>
            </div>
            <input
              id="upload-fotos"
              type="file"
              accept="image/*"
              multiple
              className="upload-input"
              onChange={handleNovasFotos}
            />
          </>
        )}
        {previews.length > 0 && (
          <div className="fotos-preview">
            {previews.map((src, i) => (
              <img key={i} src={src} alt={`nova foto ${i}`} className="foto-preview-thumb" />
            ))}
          </div>
        )}
      </div>

      <div className="form-checkbox">
        <input type="checkbox" name="destaque" checked={form.destaque} onChange={handleChange} id="destaque" />
        <label htmlFor="destaque">Marcar como destaque na home</label>
      </div>

      {erro && <p className="login-erro">{erro}</p>}

      <button className="admin-btn-salvar" onClick={handleSalvar} disabled={salvando}>
        {salvando ? "Salvando..." : "Salvar alteracoes"}
      </button>
    </div>
  );
}