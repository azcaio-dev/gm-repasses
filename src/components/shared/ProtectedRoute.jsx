import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { supabase } from "@/lib/supabase";

export default function ProtectedRoute() {
  const [sessao, setSessao] = useState(undefined);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSessao(data.session);
    });
  }, []);

  if (sessao === undefined) return null;
  if (!sessao) return <Navigate to="/admin/login" />;
  return <Outlet />;
}