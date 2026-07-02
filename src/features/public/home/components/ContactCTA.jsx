import { useEffect, useState } from "react";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import { supabase } from "@/lib/supabase";

export default function ContactCTA() {
  const [config, setConfig] = useState(null);

  useEffect(() => {
    async function buscar() {
      const { data } = await supabase.from("configuracoes_loja").select("*").single();
      if (data) setConfig(data);
    }
    buscar();
  }, []);

  return (
    <section className="contact-section" id="contato">
      <div className="section-container">
        <div className="contact-grid">

          <div className="contact-sobre">
            <h2 className="section-title white">Sobre <span>Nós</span></h2>
            <p>A GM REPASSES atua no mercado há mais de 10 anos, oferecendo veiculos com qualidade, procedência garantida e as melhores condições de pagamento. Nosso compromisso é com a sua satisfação.</p>
            <div className="contact-info">
              <p>📍 {config?.endereco || "Carregando..."}</p>
              <p>📱 {config?.whatsapp || "Carregando..."}</p>
              <p>📸 {config?.instagram || "Carregando..."}</p>
            </div>
          </div>

          <div className="contact-cta">
            <h2 className="section-title white">Fale <span>Conosco</span></h2>
            <p>Tire suas dúvidas, agende uma visita ou negocie diretamente pelo WhatsApp. Atendimento rápido e sem burocracia.</p>
            <a href={`https://wa.me/${config?.whatsapp}`} target="_blank" className="whatsapp-cta">
              <FaWhatsapp size={20} /> Chamar no WhatsApp
            </a>
            <a href={`https://instagram.com/${config?.instagram}`} target="_blank" className="instagram-cta">
              <FaInstagram size={20} /> Ver no Instagram
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}