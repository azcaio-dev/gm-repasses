import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import logo from "@/assets/logos/logo.png";
import Container from "./Container";
import { FaWhatsapp, FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [whatsapp, setWhatsapp] = useState("");
  const [menuAberto, setMenuAberto] = useState(false);
  const [fechando, setFechando] = useState(false);

  function fecharMenu() {
    setFechando(true);
    setTimeout(() => {
      setMenuAberto(false);
      setFechando(false);
    }, 300);
  }

  useEffect(() => {
    async function buscar() {
      const { data } = await supabase.from("configuracoes_loja").select("whatsapp").single();
      if (data) setWhatsapp(data.whatsapp);
    }
    buscar();
  }, []);

  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-black border-b border-neutral-800">
      <Container>
        <nav className="flex h-16 items-center justify-between relative">

          <button className="menu-hamburguer" onClick={() => setMenuAberto(true)}>
            <FaBars size={20} color="white" />
          </button>

          <Link to="/" className="navbar-logo">
            <img src={logo} alt="Logo" className="h-10 w-auto" />
          </Link>

          <ul className="hidden items-center gap-12 lg:flex">
            <li><Link to="/" className="nav-link">Início</Link></li>
            <li><Link to="/estoque" className="nav-link">Estoque</Link></li>
            <li><a href="/#contato" className="nav-link">Contato</a></li>
          </ul>

          <a href={`https://wa.me/${whatsapp}`} target="_blank" className="whatsapp-btn">
            <FaWhatsapp size={20} /> <span>WhatsApp</span>
          </a>

        </nav>
      </Container>

      {menuAberto && (
        <>
          <div className={`menu-overlay ${fechando ? "fechando" : ""}`} onClick={fecharMenu} />
          <div className={`menu-drawer ${fechando ? "fechando" : ""}`}>
            <button className="menu-fechar" onClick={fecharMenu}>
              <FaTimes size={20} />
            </button>
            <ul className="menu-drawer-links">
              <li><Link to="/" onClick={fecharMenu}>Início</Link></li>
              <li><Link to="/estoque" onClick={fecharMenu}>Estoque</Link></li>
              <li><a href="/#contato" onClick={fecharMenu}>Contato</a></li>
            </ul>
          </div>
        </>
      )}
    </header>
  );
}