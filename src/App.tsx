import { useState, useEffect } from "react";
import { supabase } from "./lib/supabase";
import HomePage from "./pages/HomePage";
import AdminDashboard from "./components/AdminDashboard";
import LimpiezaDashboard from "./components/LimpiezaDashboard";

export interface UserSession {
  id: string;
  email: string;
  rol: "administrador" | "recepcionista" | "limpieza" | "cliente";
  nombre?: string;
  telefono?: string;
  avatar_url?: string;
  documento?: string;
}

export default function App() {
  const [currentUser, setCurrentUser] = useState<UserSession | null>(null);
  const [cargando, setCargando] = useState(true);

  // Personal (admin/recepción/limpieza) en perfiles; Clientes SOLO en huespedes
  const obtenerPerfil = async (authUserId: string, authEmail: string) => {
    try {
      const emailLimpio = authEmail.trim().toLowerCase();
      const {
        data: { user: authUser },
      } = await supabase.auth.getUser();
      const metaNombre =
        authUser?.user_metadata?.nombre || emailLimpio.split("@")[0];
      const metaTel = authUser?.user_metadata?.telefono || "";

      const { data: perfil } = await supabase
        .from("perfiles")
        .select("*")
        .eq("id", authUserId)
        .maybeSingle();

      // Si pertenece al personal del hotel
      if (perfil && perfil.rol !== "cliente") {
        if (perfil.activo === false) {
          await supabase.auth.signOut();
          setCurrentUser(null);
          alert(
            "Tu cuenta ha sido desactivada. Comunícate con administración.",
          );
          return;
        }
        setCurrentUser({
          id: authUserId,
          email: emailLimpio,
          rol: perfil.rol,
          nombre: perfil.nombre || metaNombre,
          telefono: perfil.telefono || metaTel || "",
          avatar_url: perfil.avatar_url || "",
        });
        return;
      }

      // Si un trigger de Supabase metió al cliente en perfiles, moverlo y eliminarlo de perfiles
      if (perfil && perfil.rol === "cliente") {
        try {
          await supabase
            .from("perfiles")
            .delete()
            .eq("id", authUserId)
            .eq("rol", "cliente");
        } catch (e) {
          console.warn("No se pudo limpiar cliente de perfiles:", e);
        }
      }

      // Buscar o crear al cliente directamente en la tabla huespedes
      let { data: huesped } = await supabase
        .from("huespedes")
        .select("*")
        .or(`profile_id.eq.${authUserId},email.eq.${emailLimpio}`)
        .maybeSingle();

      if (!huesped) {
        const nombreInicial = perfil?.nombre || metaNombre;
        const telInicial = perfil?.telefono || metaTel || "Sin teléfono";
        const { data: nuevoH } = await supabase
          .from("huespedes")
          .insert({
            profile_id: authUserId,
            codigo: `HU-${authUserId.slice(0, 4).toUpperCase()}`,
            nombre: nombreInicial,
            nombres: nombreInicial,
            email: emailLimpio,
            contacto: telInicial,
            documento: "Pendiente en Check-in",
            estadias_total: 0,
            monto_acumulado: 0,
          })
          .select("*")
          .maybeSingle();
        huesped = nuevoH;
      }

      setCurrentUser({
        id: authUserId,
        email: emailLimpio,
        rol: "cliente",
        nombre: huesped?.nombre || huesped?.nombres || metaNombre,
        telefono: huesped?.contacto || metaTel || "",
        avatar_url: huesped?.avatar_url || "",
        documento: huesped?.documento || "",
      });
    } catch (e) {
      console.error("Error cargando perfil:", e);
      setCurrentUser({
        id: authUserId,
        email: authEmail,
        rol: "cliente",
        nombre: authEmail.split("@")[0],
      });
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    const verificarYObtenerPerfil = async (user: any) => {
      const email = (user.email || "").toLowerCase();
      const esPersonal =
        email.includes("tamfranco") ||
        email.includes("leonel") ||
        email.includes("grim");
      const emailConfirmado = !!(user.email_confirmed_at || user.confirmed_at);

      if (!esPersonal && !emailConfirmado) {
        await supabase.auth.signOut();
        setCurrentUser(null);
        setCargando(false);
        return;
      }

      obtenerPerfil(user.id, email);
    };

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        verificarYObtenerPerfil(session.user);
      } else {
        setCargando(false);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        verificarYObtenerPerfil(session.user);
      } else {
        setCurrentUser(null);
        setCargando(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setCurrentUser(null);
  };

  if (cargando) {
    return (
      <div className="min-h-screen bg-[#1E140C] flex items-center justify-center text-[#E0A526] font-['Young_Serif',serif] text-xl">
        Cargando Hotel Asiri...
      </div>
    );
  }

  if (
    currentUser &&
    (currentUser.rol === "administrador" || currentUser.rol === "recepcionista")
  ) {
    return <AdminDashboard user={currentUser} onLogout={handleLogout} />;
  }

  if (currentUser && currentUser.rol === "limpieza") {
    return <LimpiezaDashboard user={currentUser} onLogout={handleLogout} />;
  }

  return (
    <HomePage
      user={currentUser}
      onLogout={handleLogout}
      onLoginSuccess={(u) => obtenerPerfil(u.id, u.email)}
    />
  );
}
