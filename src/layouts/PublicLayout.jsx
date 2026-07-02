import { Outlet, useLocation } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function PublicLayout() {
  const location = useLocation();

  return (
    <>
      <Navbar />
      <div key={location.pathname} className="page-fade">
        <Outlet />
      </div>
      <Footer />
    </>
  );
}