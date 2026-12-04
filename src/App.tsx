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

  // Personal -> tabla perfiles. Clientes -> SOLO tabla huespedes (nunca en perfiles).
  const obtenerPerfil = async (authUserId: string, authEmail: string) => {
    try {
      const {
        data: { user: authUser },
      } = await supabase.auth.getUser();
      const metaNombre =
        authUser?.user_metadata?.nombre || authEmail.split("@")[0];
      const metaTel = authUser?.user_metadata?.telefono || "";

      // 1. ¿Existe en perfiles con rol de personal?
      const { data: perfil } = await supabase
        .from("perfiles")
        .select("*")
        .eq("id", authUserId)
        .maybeSingle();

      const rolesPersonal = ["administrador", "recepcionista", "limpieza"];
      if (perfil && rolesPersonal.includes(perfil.rol)) {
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
          email: authEmail,
          rol: perfil.rol,
          nombre: perfil.nombre || metaNombre,
          telefono: perfil.telefono || "",
          avatar_url: perfil.avatar_url || "",
        });
        return;
      }

      // 2. Es cliente: respetar si estaba desactivado y limpiar cualquier fila de cliente en perfiles
      if (perfil && perfil.rol === "cliente") {
        if (perfil.activo === false) {
          await supabase.auth.signOut();
          setCurrentUser(null);
          alert(
            "Tu cuenta ha sido desactivada. Comunícate con administración.",
          );
          return;
        }
        await supabase
          .from("perfiles")
          .delete()
          .eq("id", authUserId)
          .eq("rol", "cliente");
      }

      // 3. Leer o crear la ficha directamente en huespedes
      let { data: huesped } = await supabase
        .from("huespedes")
        .select("*")
        .or(`profile_id.eq.${authUserId},email.eq.${authEmail}`)
        .maybeSingle();

      if (!huesped) {
        const { data: nuevo } = await supabase
          .from("huespedes")
          .insert({
            profile_id: authUserId,
            codigo: `HU-${authUserId.slice(0, 4).toUpperCase()}`,
            nombre: metaNombre,
            nombres: metaNombre,
            email: authEmail,
            contacto: metaTel || "Sin teléfono",
            documento: "Pendiente en Check-in",
            estadias_total: 0,
            monto_acumulado: 0,
          })
          .select("*")
          .maybeSingle();
        huesped = nuevo;
      } else if (!huesped.profile_id) {
        await supabase
          .from("huespedes")
          .update({ profile_id: authUserId })
          .eq("id", huesped.id);
      }

      const tel =
        huesped?.contacto && huesped.contacto !== "Sin teléfono"
          ? huesped.contacto
          : metaTel;

      setCurrentUser({
        id: authUserId,
        email: authEmail,
        rol: "cliente",
        nombre: huesped?.nombre || huesped?.nombres || metaNombre,
        telefono: tel || "",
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

      // Si es un cliente y su correo aún no ha sido confirmado, cerramos sesión
      if (!esPersonal && !emailConfirmado) {
        await supabase.auth.signOut();
        setCurrentUser(null);
        setCargando(false);
        return;
      }

      obtenerPerfil(user.id, email);
    };

    // 1. Sesión actual al abrir la web
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        verificarYObtenerPerfil(session.user);
      } else {
        setCargando(false);
      }
    });

    // 2. Escuchar cambios de login / logout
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

  // 1. PANEL ADMINISTRADOR Y RECEPCIONISTA (Comparten AdminDashboard con condicionales)
  if (
    currentUser &&
    (currentUser.rol === "administrador" || currentUser.rol === "recepcionista")
  ) {
    return <AdminDashboard user={currentUser} onLogout={handleLogout} />;
  }

  // 2. PANEL LIMPIEZA (Pantalla exclusiva para personal de limpieza)
  if (currentUser && currentUser.rol === "limpieza") {
    return <LimpiezaDashboard user={currentUser} onLogout={handleLogout} />;
  }

  // 3. PÁGINA WEB PÚBLICA (Para clientes logueados y visitantes)
  return (
    <HomePage
      user={currentUser}
      onLogout={handleLogout}
      onLoginSuccess={(u) => obtenerPerfil(u.id, u.email)}
    />
  );
}
