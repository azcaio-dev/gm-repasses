import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

export default function Configuracoes() {
  const [loading, setLoading] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState(false);
  const [id, setId] = useState(null);

  const [form, setForm] = useState({
    nome_loja: "",
    whatsapp: "",
    instagram: "",
    endereco: "",
    horario: "",
  });

  useEffect(() => {
    async function buscar() {
      const { data } = await supabase.from("configuracoes_loja").select("*").single();
      if (data) { setForm(data); setId(data.id); }
      setLoading(false);
    }
    buscar();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSalvar() {
    setSalvando(true);
    setErro("");
    setSucesso(false);
    let error;
    if (id) {
      ({ error } = await supabase.from("configuracoes_loja").update(form).eq("id", id));
    } else {
      const { data, error: insertError } = await supabase.from("configuracoes_loja").insert([form]).select().single();
      error = insertError;
      if (data) setId(data.id);
    }
    if (error) setErro(error.message);
    else setSucesso(true);
    setSalvando(false);
  }

  if (loading) return <p>Carregando...</p>;

  return (
    <div>
      <h1 className="admin-page-title">Configuracoes da Loja</h1>

      <div className="form-grid">
        <div className="form-field">
          <label>Nome da Loja</label>
          <input name="nome_loja" value={form.nome_loja} onChange={handleChange} placeholder="Ex: Ideal Auto Car" />
        </div>
        <div className="form-field">
          <label>WhatsApp</label>
          <input name="whatsapp" value={form.whatsapp} onChange={handleChange} placeholder="Ex: 5581999999999" />
        </div>
        <div className="form-field">
          <label>Instagram</label>
          <input name="instagram" value={form.instagram} onChange={handleChange} placeholder="Ex: @idealautocar" />
        </div>
        <div className="form-field">
          <label>Endereco</label>
          <input name="endereco" value={form.endereco} onChange={handleChange} placeholder="Ex: Av. Exemplo, 1234 - Recife, PE" />
        </div>
        <div className="form-field">
          <label>Horario de Funcionamento</label>
          <input name="horario" value={form.horario} onChange={handleChange} placeholder="Ex: Seg a Sex 8h-18h" />
        </div>
      </div>

      {erro && <p className="login-erro">{erro}</p>}
      {sucesso && <p style={{ color: "#16a34a", marginBottom: "16px" }}>Configuracoes salvas com sucesso!</p>}

      <button className="admin-btn-salvar" onClick={handleSalvar} disabled={salvando}>
        {salvando ? "Salvando..." : "Salvar Configuracoes"}
      </button>
    </div>
  );
}