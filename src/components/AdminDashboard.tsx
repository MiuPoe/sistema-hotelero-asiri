import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";

interface AdminDashboardProps {
  user: {
    email: string;
    rol: string;
    nombre?: string;
  };
  onLogout: () => void;
}

// -------------------------------------------------------------
// ICONOS VECTORIALES SVG PUROS
// -------------------------------------------------------------

function LogoAsiriIsotipo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <div
      className={`${className} rounded-full bg-white p-1 flex items-center justify-center flex-shrink-0 shadow-md border border-[#E0A526] overflow-hidden`}
    >
      <img
        src="/logo.png"
        alt="Hotel Asiri"
        className="w-full h-full object-contain"
        onError={(e) => {
          (e.target as HTMLElement).style.display = "none";
        }}
      />
    </div>
  );
}

function IconPanel({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="7" height="9" rx="1" />
      <rect x="14" y="3" width="7" height="5" rx="1" />
      <rect x="14" y="12" width="7" height="9" rx="1" />
      <rect x="3" y="16" width="7" height="5" rx="1" />
    </svg>
  );
}

function IconKey({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m21 2-2 2m-1.5 1.5L14 9l-1.5-1.5-2 2 1.5 1.5L9 14" />
      <circle cx="7.5" cy="16.5" r="5.5" />
      <path d="m15.5 4.5 4 4" />
    </svg>
  );
}

function IconAmbientes({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9" />
    </svg>
  );
}

function IconReservas({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
      <path d="m9 16 2 2 4-4" />
    </svg>
  );
}

function IconHuespedes({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="7" r="4" />
      <path d="M6 21v-2a6 6 0 0 1 12 0v2" />
    </svg>
  );
}

function IconCheckInOut({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 11l3 3L22 4" />
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </svg>
  );
}

function IconCaja({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="6" width="20" height="12" rx="2" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M6 12h.01M18 12h.01" />
    </svg>
  );
}

function IconLimpieza({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m3 21 8.5-8.5" />
      <path d="M12.5 11 17 6.5a2.12 2.12 0 0 1 3 3L15.5 14" />
      <path d="m10 14 4 4" />
      <path d="M14 18l-6 3-3-3 3-6" />
    </svg>
  );
}

function IconAtencion({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}
function IconEdit({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
      <path d="m15 5 4 4" />
    </svg>
  );
}

function IconSearch({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}
// -------------------------------------------------------------
// MODELOS
// -------------------------------------------------------------

interface PersonalUsuario {
  id: string;
  nombre: string;
  email: string;
  rol: "administrador" | "recepcionista" | "limpieza";
  activo: boolean;
  ultimoAcceso: string;
}

interface Ambiente {
  id: string;
  codigo: string;
  nombre: string;
  tipo: string;
  capacidad: number;
  tarifa_base: number;
  estado: "disponible" | "ocupada" | "pendiente" | "pagada" | "limpieza";
  huespedActual?: string;
  codigoEstadia?: string;
}

interface Huesped {
  id: string;
  codigo: string;
  nombre: string;
  email?: string;
  documento: string;
  contacto: string;
  estadiasTotal: number;
  montoAcumulado: number;
  codigoEstadiaActiva?: string;
  fotocopiaRecibida: boolean;
  fotocopiaUrl?: string;
}

interface Estadia {
  id: string;
  codigoEstadia: string;
  huespedNombre: string;
  documento: string;
  contacto: string;
  ambienteCodigo: string;
  fechaEntrada: string;
  fechaSalida: string;
  personas: number;
  saldoPendiente: number;
  estado: "confirmada" | "en_curso" | "finalizada";
  fotocopiaRecibida: boolean;
  fotocopiaUrl?: string;
  motivoFueraHorario?: string;
}

interface Reserva {
  id: string;
  codigo?: string;
  ambienteId?: string;
  ambienteCodigo: string;
  huespedId?: string;
  huespedNombre: string;
  documento?: string;
  contacto?: string;
  fechaEntrada: string;
  fechaSalida: string;
  estado: "pendiente" | "confirmada" | "en_curso" | "finalizada";
  estadoPago: "pendiente" | "confirmada";
  montoTotal: number;
}

interface TareaLimpieza {
  id: string;
  ambienteCodigo: string;
  tarea: string;
  responsable: string;
  origen: "checkout" | "manual";
  estado: "pendiente" | "realizada";
}

interface MovimientoCaja {
  id: string;
  tipo: "ingreso" | "egreso";
  fecha: string;
  categoria: string;
  detalle: string;
  monto: number;
  metodo: "Efectivo" | "Pago QR (Presencial)" | "Tarjeta" | "Transferencia";
  comprobanteUrl?: string;
  estadiaVinculada?: string;
}

interface SolicitudReserva {
  id: string;
  clienteId?: string;
  nombre: string;
  telefono: string;
  email?: string;
  ambienteCodigo: string;
  fechaEntrada: string;
  fechaSalida: string;
  personas: number;
  estado: "pendiente" | "confirmada" | "rechazada";
  createdAt: string;
}

interface TareaAtencion {
  id: string;
  ambienteCodigo: string;
  huespedNombre: string;
  tipo:
    | "Petición especial"
    | "Requerimiento"
    | "Queja"
    | "Toallas / Amenities"
    | "Mantenimiento"
    | "Otro";
  descripcion: string;
  prioridad: "Baja" | "Normal" | "Alta" | "Urgente";
  responsable: string;
  estado: "pendiente" | "en_proceso" | "resuelta";
  fecha: string;
}

export default function AdminDashboard({
  user,
  onLogout,
}: AdminDashboardProps) {
  const esAdmin = user.rol === "administrador";

  const [seccionActiva, setSeccionActiva] = useState<
    | "panel"
    | "ambientes"
    | "reservas"
    | "huespedes"
    | "checkin_out"
    | "caja"
    | "limpieza"
    | "usuarios"
    | "atencion"
  >("panel");

  const [tabPanel, setTabPanel] = useState<"modulos" | "resumen">("modulos");
  const [vistaReservas, setVistaReservas] = useState<
    "calendario" | "lista" | "solicitudes"
  >("calendario");

  // Notificación flotante
  const [notificacion, setNotificacion] = useState<string | null>(null);
  const mostrarNotificacion = (msg: string) => {
    setNotificacion(msg);
    setTimeout(() => setNotificacion(null), 4000);
  };

  // Datos dinámicos de Supabase
  const [ambientes, setAmbientes] = useState<Ambiente[]>([]);
  const [reservas, setReservas] = useState<Reserva[]>([]);
  const [solicitudes, setSolicitudes] = useState<SolicitudReserva[]>([]);
  const [huespedes, setHuespedes] = useState<Huesped[]>([]);
  const [estadias, setEstadias] = useState<Estadia[]>([]);
  const [tareasLimpieza, setTareasLimpieza] = useState<TareaLimpieza[]>([]);
  const [cajaMovimientos, setCajaMovimientos] = useState<MovimientoCaja[]>([]);
  const [personal, setPersonal] = useState<PersonalUsuario[]>([]);
  const [guardandoReserva, setGuardandoReserva] = useState(false);

  // Filtros y Métricas Rápidas
  const [filtroAmbienteEstado, setFiltroAmbienteEstado] =
    useState<string>("todos");
  // Estados de Búsqueda en tiempo real
  const [busquedaAmbientes, setBusquedaAmbientes] = useState("");
  const [busquedaHuespedes, setBusquedaHuespedes] = useState("");
  const [busquedaReservas, setBusquedaReservas] = useState("");
  const [busquedaUsuarios, setBusquedaUsuarios] = useState("");
  const [busquedaAtencion, setBusquedaAtencion] = useState("");
  const [busquedaEstadias, setBusquedaEstadias] = useState("");
  const [filtroFechaEstadias, setFiltroFechaEstadias] = useState("");
  const [busquedaCaja, setBusquedaCaja] = useState("");
  const [filtroFechaCaja, setFiltroFechaCaja] = useState("");
  const [busquedaLimpieza, setBusquedaLimpieza] = useState("");
  const [filtroLimpiezaEstado, setFiltroLimpiezaEstado] = useState<
    "todas" | "pendiente" | "realizada"
  >("todas");
  const solicitudesPendientes = solicitudes.filter(
    (s) => s.estado === "pendiente",
  ).length;

  // Modales
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [showCheckInModal, setShowCheckInModal] = useState<{
    reservaId?: string;
    estadiaId?: string;
    huespedNombre: string;
    documento: string;
    contacto: string;
    ambienteCodigo: string;
    fechaEntrada: string;
    fechaSalida: string;
    saldoPendiente: number;
  } | null>(null);
  const [showCheckOutWarning, setShowCheckOutWarning] =
    useState<Estadia | null>(null);
  const [formCheckInDoc, setFormCheckInDoc] = useState("");
  const [formCheckInFotocopia, setFormCheckInFotocopia] = useState(true);
  const [formCheckInObs, setFormCheckInObs] = useState("");
  const [formCheckInPago, setFormCheckInPago] = useState<
    "pendiente" | "Efectivo" | "Pago QR (Presencial)"
  >("pendiente");
  const [formCheckInComprobante, setFormCheckInComprobante] = useState("");
  const [formCheckOutLlave, setFormCheckOutLlave] = useState(true);
  const [formCheckOutHabitacionOk, setFormCheckOutHabitacionOk] =
    useState(true);
  const [checkoutErrorPago, setCheckoutErrorPago] = useState(false);
  const [mostrarPagoEnCheckout, setMostrarPagoEnCheckout] = useState(false);
  const [formCheckoutMetodo, setFormCheckoutMetodo] = useState<
    "Efectivo" | "Pago QR (Presencial)"
  >("Efectivo");
  const [formCheckoutComprobante, setFormCheckoutComprobante] = useState("");
  const [formCheckoutMonto, setFormCheckoutMonto] = useState("");

  // Modal Nueva Estadía Directa (Walk-in)
  const [showNuevaEstadiaModal, setShowNuevaEstadiaModal] = useState(false);
  const [estDirectaAmbienteId, setEstDirectaAmbienteId] = useState("");
  const [estDirectaHuesped, setEstDirectaHuesped] = useState("");
  const [estDirectaDoc, setEstDirectaDoc] = useState("");
  const [estDirectaTel, setEstDirectaTel] = useState("");
  const [estDirectaEntrada, setEstDirectaEntrada] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [estDirectaSalida, setEstDirectaSalida] = useState(
    new Date(Date.now() + 86400000).toISOString().split("T")[0],
  );
  const [estDirectaPersonas, setEstDirectaPersonas] = useState(1);
  const [estDirectaFotocopia, setEstDirectaFotocopia] = useState(true);
  const [estDirectaPago, setEstDirectaPago] = useState<
    "pendiente" | "Efectivo" | "Pago QR (Presencial)"
  >("pendiente");
  const [estDirectaComprobante, setEstDirectaComprobante] = useState("");
  const [estDirectaMonto, setEstDirectaMonto] = useState("300");
  const [showNuevaTareaModal, setShowNuevaTareaModal] = useState(false);
  const [showNuevoIngresoModal, setShowNuevoIngresoModal] = useState(false);
  const [showNuevoEgresoModal, setShowNuevoEgresoModal] = useState(false);
  const [showCierreCajaModal, setShowCierreCajaModal] = useState(false);
  const [showNuevaReservaModal, setShowNuevaReservaModal] = useState(false);

  // Estados de Atención al Cliente (Tareas y requerimientos)
  const [tareasAtencion, setTareasAtencion] = useState<TareaAtencion[]>([
    {
      id: "tat-1",
      ambienteCodigo: "HAB-101",
      huespedNombre: "Carlos Mendoza",
      tipo: "Toallas / Amenities",
      descripcion:
        "Solicita 2 toallas adicionales y jabón extra para la tarde.",
      prioridad: "Normal",
      responsable: "Recepción",
      estado: "pendiente",
      fecha: new Date().toISOString().split("T")[0],
    },
    {
      id: "tat-2",
      ambienteCodigo: "HAB-203",
      huespedNombre: "Valeria Quispe",
      tipo: "Petición especial",
      descripcion: "Pide secadora de cabello y cobija extra por frío.",
      prioridad: "Alta",
      responsable: "Limpieza",
      estado: "en_proceso",
      fecha: new Date().toISOString().split("T")[0],
    },
  ]);
  const [showNuevaTareaAtencionModal, setShowNuevaTareaAtencionModal] =
    useState(false);
  const [tareaAtencionAEditar, setTareaAtencionAEditar] =
    useState<TareaAtencion | null>(null);
  const [filtroAtencionEstado, setFiltroAtencionEstado] = useState<
    "todos" | "pendiente" | "en_proceso" | "resuelta"
  >("todos");

  // Form Tarea Atención
  const [formAtencionAmbiente, setFormAtencionAmbiente] = useState("HAB-101");
  const [formAtencionHuesped, setFormAtencionHuesped] = useState("");
  const [formAtencionTipo, setFormAtencionTipo] = useState<
    | "Petición especial"
    | "Requerimiento"
    | "Queja"
    | "Toallas / Amenities"
    | "Mantenimiento"
    | "Otro"
  >("Petición especial");
  const [formAtencionDesc, setFormAtencionDesc] = useState("");
  const [formAtencionPrioridad, setFormAtencionPrioridad] = useState<
    "Baja" | "Normal" | "Alta" | "Urgente"
  >("Normal");
  const [formAtencionResponsable, setFormAtencionResponsable] =
    useState("Recepción");
  const [formAtencionEstado, setFormAtencionEstado] = useState<
    "pendiente" | "en_proceso" | "resuelta"
  >("pendiente");

  // Modales de Ambientes (CRUD)
  const [showNuevoAmbienteModal, setShowNuevoAmbienteModal] = useState(false);
  const [ambienteAEditar, setAmbienteAEditar] = useState<Ambiente | null>(null);
  const [formAmbCategoria, setFormAmbCategoria] = useState<
    "Habitacion" | "Coworking" | "Otro"
  >("Habitacion");
  const [formAmbCodigo, setFormAmbCodigo] = useState("");
  const [formAmbNombre, setFormAmbNombre] = useState("");
  const [formAmbTipo, setFormAmbTipo] = useState("Simple");
  const [formAmbCapacidad, setFormAmbCapacidad] = useState(2);
  const [formAmbPrecio, setFormAmbPrecio] = useState(280);
  const [formAmbEstado, setFormAmbEstado] = useState<
    "disponible" | "ocupada" | "limpieza"
  >("disponible");

  // Modales de Huéspedes (CRUD)
  const [showNuevoHuespedModal, setShowNuevoHuespedModal] = useState(false);
  const [huespedAEditar, setHuespedAEditar] = useState<Huesped | null>(null);
  const [huespedHistorial, setHuespedHistorial] = useState<Huesped | null>(
    null,
  );
  const [formHuespedNombre, setFormHuespedNombre] = useState("");
  const [formHuespedEmail, setFormHuespedEmail] = useState("");
  const [formHuespedDoc, setFormHuespedDoc] = useState("");
  const [formHuespedContacto, setFormHuespedContacto] = useState("");
  const [formHuespedFotocopia, setFormHuespedFotocopia] = useState(false);

  // Modal Editar Personal / Usuario (CRUD)
  const [usuarioAEditar, setUsuarioAEditar] = useState<PersonalUsuario | null>(
    null,
  );
  const [formUserNombre, setFormUserNombre] = useState("");
  const [formUserRol, setFormUserRol] = useState<
    "administrador" | "recepcionista" | "limpieza"
  >("recepcionista");
  const [formUserActivo, setFormUserActivo] = useState(true);

  // Modal Editar Reserva (CRUD)
  const [reservaAEditar, setReservaAEditar] = useState<Reserva | null>(null);
  const [formResHuesped, setFormResHuesped] = useState("");
  const [formResDoc, setFormResDoc] = useState("");
  const [formResTel, setFormResTel] = useState("");
  const [formResAmbiente, setFormResAmbiente] = useState("");
  const [formResEntrada, setFormResEntrada] = useState("");
  const [formResSalida, setFormResSalida] = useState("");
  const [formResPago, setFormResPago] = useState<"pendiente" | "confirmada">(
    "pendiente",
  );
  const [formResTotal, setFormResTotal] = useState(300);

  // Form Ingreso (Fiel a la Imagen 2)
  const [nuevoMovFecha, setNuevoMovFecha] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [nuevoMovCategoria, setNuevoMovCategoria] = useState("Hospedaje");
  const [nuevoMovReservaVinculada, setNuevoMovReservaVinculada] = useState("");
  const [nuevoMovDetalle, setNuevoMovDetalle] = useState("");
  const [nuevoMovMonto, setNuevoMovMonto] = useState("");
  const [nuevoMovMetodo, setNuevoMovMetodo] = useState<
    "Efectivo" | "Pago QR (Presencial)" | "Tarjeta" | "Transferencia"
  >("Pago QR (Presencial)");
  const [nuevoMovComprobante, setNuevoMovComprobante] = useState("");

  // Form Reserva
  const [reservaAmbiente, setReservaAmbiente] = useState("Habitación 101");
  const [reservaAmbienteId, setReservaAmbienteId] = useState("");
  const [reservaHuesped, setReservaHuesped] = useState("");
  const [reservaDoc, setReservaDoc] = useState("");
  const [reservaTel, setReservaTel] = useState("");
  const [reservaEntrada, setReservaEntrada] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [reservaSalida, setReservaSalida] = useState(
    new Date(Date.now() + 86400000).toISOString().split("T")[0],
  );
  const [reservaEstadoPago, setReservaEstadoPago] = useState<
    "pendiente" | "confirmada"
  >("pendiente");

  // Form Personal
  const [nuevoUserNombre, setNuevoUserNombre] = useState("");
  const [nuevoUserEmail, setNuevoUserEmail] = useState("");
  const [nuevoUserPass, setNuevoUserPass] = useState("");
  const [nuevoUserRol, setNuevoUserRol] = useState<
    "administrador" | "recepcionista" | "limpieza"
  >("recepcionista");

  // Form Limpieza
  const [nuevaTareaAmbiente, setNuevaTareaAmbiente] = useState("HAB-101");
  const [nuevaTareaDesc, setNuevaTareaDesc] = useState("");
  const [nuevaTareaResponsable, setNuevaTareaResponsable] =
    useState("Grimanez Cordero");
  // Modal Modificar Tarea de Limpieza
  const [tareaLimpiezaAEditar, setTareaLimpiezaAEditar] =
    useState<TareaLimpieza | null>(null);
  const [formLimpAmbiente, setFormLimpAmbiente] = useState("");
  const [formLimpDesc, setFormLimpDesc] = useState("");
  const [formLimpResponsable, setFormLimpResponsable] = useState("");
  const [formLimpEstado, setFormLimpEstado] = useState<
    "pendiente" | "realizada"
  >("pendiente");
  // Muestra el tipo real (Simple, Doble, Matrimonial, Familiar) aunque la BD diga "Habitación"
  const tipoHabitacionReal = (a: {
    codigo?: string;
    tipo?: string;
    capacidad?: number;
  }) => {
    const t = (a.tipo || "").trim();
    if (t && !t.toLowerCase().startsWith("habitaci")) return t;
    const mapa: Record<string, string> = {
      "HAB-101": "Simple",
      "HAB-102": "Doble",
      "HAB-103": "Matrimonial",
      "HAB-104": "Doble",
      "HAB-105": "Simple",
      "HAB-201": "Doble",
      "HAB-202": "Doble",
      "HAB-203": "Familiar",
      "HAB-204": "Simple",
      "HAB-205": "Matrimonial",
      "HAB-301": "Matrimonial",
      "HAB-302": "Matrimonial",
    };
    const cod = (a.codigo || "").toUpperCase();
    if (mapa[cod]) return mapa[cod];
    if (a.capacidad === 1) return "Simple";
    if (a.capacidad === 2) return "Doble";
    if ((a.capacidad || 0) >= 4) return "Familiar";
    return t || "Simple";
  };

  // Calendario tipo Excel (Imagen 3)
  const [offsetDias, setOffsetDias] = useState(0);
  const [celdaInicio, setCeldaInicio] = useState<{
    room: string;
    fecha: string;
  } | null>(null);

  // Generador de ventana de 14 días
  const hoyBase = new Date();
  hoyBase.setDate(hoyBase.getDate() + offsetDias);

  const diasVentana = Array.from({ length: 14 }).map((_, i) => {
    const d = new Date(hoyBase);
    d.setDate(d.getDate() + i);
    const diasLetra = ["D", "L", "M", "M", "J", "V", "S"];
    const fechaISO = d.toISOString().split("T")[0];
    return {
      num: String(d.getDate()).padStart(2, "0"),
      dia: diasLetra[d.getDay()],
      fecha: fechaISO,
      mesNombre: d.toLocaleDateString("es-ES", { month: "short" }),
      esHoy: fechaISO === new Date().toISOString().split("T")[0],
    };
  });

  const mesVisible =
    diasVentana[0].mesNombre.toUpperCase() +
    " " +
    diasVentana[0].fecha.split("-")[0];

  // -------------------------------------------------------------
  // CARGA COMPLETA EN TIEMPO REAL DESDE SUPABASE
  // -------------------------------------------------------------
  const cargarDatos = async () => {
    try {
      // 1. Ambientes
      const { data: ambData } = await supabase
        .from("ambientes")
        .select("*")
        .order("codigo", { ascending: true });

      if (ambData && ambData.length > 0) {
        setAmbientes(
          ambData.map((a) => ({
            id: String(a.id),
            codigo: a.codigo || a.numero || `HAB-${a.id}`,
            nombre: a.nombre || `${a.codigo || a.numero} ${a.tipo || ""}`,
            tipo: a.tipo || "Simple",
            capacidad: Number(a.capacidad) || 2,
            tarifa_base: Number(a.tarifa_base || a.precio) || 300,
            estado:
              (a.estado === "en_limpieza" ? "limpieza" : a.estado) ||
              "disponible",
            huespedActual: a.huesped_actual || a.huespedActual,
            codigoEstadia: a.codigo_estadia || a.codigoEstadia,
          })),
        );
      }

      // 2. Huéspedes
      const { data: hData } = await supabase.from("huespedes").select("*");

      if (hData && hData.length > 0) {
        setHuespedes(
          hData.map((h) => ({
            id: String(h.id),
            codigo: h.codigo || `HU-${String(h.id).padStart(4, "0")}`,
            nombre: h.nombre || h.nombres || h.nombre_completo || "",
            email: h.email || "",
            documento: h.documento || h.documento_identidad || "",
            contacto: h.contacto || h.telefono || "",
            estadiasTotal: Number(h.estadias_total) || 1,
            montoAcumulado: Number(h.monto_acumulado) || 0,
            codigoEstadiaActiva: h.codigo_estadia_activa,
            fotocopiaRecibida: Boolean(h.fotocopia_recibida),
            fotocopiaUrl: h.fotocopia_url,
          })),
        );
      } else {
        setHuespedes([
          {
            id: "h-1",
            codigo: "HU-0001",
            nombre: "Juana Franco",
            email: "juana.franco@gmail.com",
            documento: "5849201 TJ",
            contacto: "+591 71829304",
            estadiasTotal: 3,
            montoAcumulado: 960,
            codigoEstadiaActiva: "AS-101",
            fotocopiaRecibida: true,
          },
          {
            id: "h-2",
            codigo: "HU-0002",
            nombre: "Carlos Mendoza",
            email: "carlos.mendoza@hotmail.com",
            documento: "4928172 SC",
            contacto: "+591 63920014",
            estadiasTotal: 2,
            montoAcumulado: 640,
            codigoEstadiaActiva: "AS-102",
            fotocopiaRecibida: true,
          },
          {
            id: "h-3",
            codigo: "HU-0003",
            nombre: "Valeria Quispe",
            email: "valeria.quispe@gmail.com",
            documento: "6820194 LP",
            contacto: "+591 75928100",
            estadiasTotal: 1,
            montoAcumulado: 320,
            fotocopiaRecibida: false,
          },
          {
            id: "h-4",
            codigo: "HU-0004",
            nombre: "Roberto Flores",
            email: "roberto.flores@yahoo.com",
            documento: "3920182 CB",
            contacto: "+591 70294819",
            estadiasTotal: 4,
            montoAcumulado: 1280,
            fotocopiaRecibida: true,
          },
        ]);
      }

      // 3. Reservas
      const { data: resData } = await supabase.from("reservas").select("*");

      if (resData) {
        setReservas(
          resData.map((r) => {
            const ambRel = ambData?.find(
              (a: any) =>
                a.id === r.ambiente_id || a.codigo === r.ambiente_codigo,
            );
            const huespRel = hData?.find((h: any) => h.id === r.huesped_id);

            return {
              id: String(r.id),
              codigo: r.codigo || `RES-${String(r.id).slice(0, 5)}`,
              ambienteId: r.ambiente_id || ambRel?.id,
              ambienteCodigo:
                r.ambiente_codigo || ambRel?.nombre || ambRel?.codigo || "",
              huespedId: r.huesped_id || huespRel?.id,
              huespedNombre:
                r.huesped_nombre ||
                huespRel?.nombre ||
                huespRel?.nombres ||
                "Huésped",
              documento: r.documento || huespRel?.documento || "",
              contacto:
                r.contacto || huespRel?.contacto || huespRel?.telefono || "",
              fechaEntrada: r.fecha_entrada || "",
              fechaSalida: r.fecha_salida || "",
              estado: r.estado || "pendiente",
              estadoPago:
                r.estado_pago ||
                (r.estado === "confirmada" ? "confirmada" : "pendiente"),
              montoTotal: Number(r.total || r.monto_total) || 300,
            };
          }),
        );
      }

      // 4. Estadías
      const { data: estData } = await supabase.from("estadias").select("*");

      if (estData) {
        setEstadias(
          estData.map((e) => ({
            id: String(e.id),
            codigoEstadia: e.codigo_estadia || e.codigoEstadia || `AS-${e.id}`,
            huespedNombre: e.huesped_nombre || e.huespedNombre || "",
            documento: e.documento || "",
            contacto: e.contacto || "",
            ambienteCodigo: e.ambiente_codigo || e.ambienteCodigo || "",
            fechaEntrada: e.fecha_entrada || e.fecha_checkin || "",
            fechaSalida: e.fecha_salida || e.fecha_checkout || "",
            personas: Number(e.personas) || 1,
            saldoPendiente: Number(e.saldo_pendiente) || 0,
            estado: e.estado || "en_curso",
            fotocopiaRecibida: Boolean(e.fotocopia_recibida),
            fotocopiaUrl: e.fotocopia_url,
            motivoFueraHorario: e.motivo_fuera_horario,
          })),
        );
      }

      // 5. Tareas Limpieza
      const { data: limpData } = await supabase
        .from("tareas_limpieza")
        .select("*")
        .order("id", { ascending: false });

      if (limpData) {
        setTareasLimpieza(
          limpData.map((t) => ({
            id: String(t.id),
            ambienteCodigo: t.ambiente_codigo || t.ambienteCodigo || "",
            tarea: t.tarea || t.descripcion || "",
            responsable: t.responsable || "Grimanez Cordero",
            origen: t.origen || "manual",
            estado:
              t.estado === "completada" ? "realizada" : t.estado || "pendiente",
          })),
        );
      }

      // 6. Movimientos Caja
      const { data: movData } = await supabase
        .from("movimientos_caja")
        .select("*")
        .order("fecha", { ascending: false });

      if (movData) {
        setCajaMovimientos(
          movData.map((m) => ({
            id: String(m.id),
            tipo: m.tipo || "ingreso",
            fecha: m.fecha
              ? m.fecha.split("T")[0]
              : new Date().toISOString().split("T")[0],
            categoria: m.categoria || "Hospedaje",
            detalle: m.detalle || m.concepto || "",
            monto: Number(m.monto) || 0,
            metodo: m.metodo || "Pago QR (Presencial)",
            comprobanteUrl: m.comprobante_url,
            estadiaVinculada: m.estadia_vinculada,
          })),
        );
      }

      // 7. Personal (Perfiles)
      const { data: perfData } = await supabase.from("perfiles").select("*");

      if (perfData && perfData.length > 0) {
        setPersonal(
          perfData.map((p) => ({
            id: String(p.id),
            nombre: p.nombre || p.nombre_completo || "",
            email: p.email || "",
            rol: p.rol || "recepcionista",
            activo: p.activo !== false,
            ultimoAcceso: p.ultimo_acceso || "Hoy",
          })),
        );
      } else {
        setPersonal([
          {
            id: "u1",
            nombre: "Tamara Franco Betancur",
            email: "tamfranco63@gmail.com",
            rol: "administrador",
            activo: true,
            ultimoAcceso: "Hoy 22:30",
          },
          {
            id: "u2",
            nombre: "Leonel Armin Mayta Tarqui",
            email: "leonel17mayta@gmail.com",
            rol: "recepcionista",
            activo: true,
            ultimoAcceso: "Hoy 18:30",
          },
          {
            id: "u3",
            nombre: "Grimanez Cordero Villasante",
            email: "grimsvillasante@gmail.com",
            rol: "limpieza",
            activo: true,
            ultimoAcceso: "Hoy 15:45",
          },
        ]);
      }
      // 8. Solicitudes de Reserva Web
      const { data: solData, error: solErr } = await supabase
        .from("solicitudes_reserva")
        .select("*");

      if (solErr) {
        console.warn("Error cargando solicitudes_reserva:", solErr);
      }

      if (solData) {
        const ordenadas = [...solData].sort((a: any, b: any) => {
          const tA = new Date(a.created_at || a.creado_en || 0).getTime();
          const tB = new Date(b.created_at || b.creado_en || 0).getTime();
          return tB - tA;
        });

        setSolicitudes(
          ordenadas.map((s: any) => ({
            id: String(s.id),
            clienteId: s.cliente_id,
            nombre: s.nombre || "Cliente Web",
            telefono: s.telefono || "Sin teléfono",
            email: s.email || "",
            ambienteCodigo: s.ambiente_codigo || "",
            fechaEntrada: s.fecha_entrada || "",
            fechaSalida: s.fecha_salida || "",
            personas: Number(s.personas) || 1,
            estado: s.estado || "pendiente",
            createdAt: s.created_at || s.creado_en || "",
          })),
        );
      }

      // 9. Tareas Atención al Cliente
      try {
        const { data: atData } = await supabase
          .from("tareas_atencion")
          .select("*");

        if (atData && atData.length > 0) {
          setTareasAtencion(
            atData.map((a: any) => ({
              id: String(a.id),
              ambienteCodigo:
                a.ambiente_codigo || a.ambienteCodigo || "HAB-101",
              huespedNombre: a.huesped_nombre || a.huespedNombre || "Huésped",
              tipo: a.tipo || "Petición especial",
              descripcion: a.descripcion || a.detalle || "",
              prioridad: a.prioridad || "Normal",
              responsable: a.responsable || "Recepción",
              estado: a.estado || "pendiente",
              fecha: a.fecha || new Date().toISOString().split("T")[0],
            })),
          );
        }
      } catch {
        // Fallback al estado local si no existe la tabla
      }
    } catch (err) {
      console.error("Error cargando datos de Supabase:", err);
    }
  };

  // Suscripción Realtime
  useEffect(() => {
    cargarDatos();

    const canal = supabase
      .channel("hotel-asiri-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "reservas" },
        () => {
          cargarDatos();
        },
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "ambientes" },
        () => {
          cargarDatos();
        },
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "huespedes" },
        () => {
          cargarDatos();
        },
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "movimientos_caja" },
        () => {
          cargarDatos();
        },
      )
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "solicitudes_reserva" },
        (payload: any) => {
          mostrarNotificacion(
            ` ¡Nueva solicitud de reserva de ${payload.new?.nombre || "un cliente"}!`,
          );
          cargarDatos();
        },
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "solicitudes_reserva" },
        () => {
          cargarDatos();
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(canal);
    };
  }, []);

  // Verificar solapamiento de fechas (ej. 2 al 4 y 3 al 5 se solapan)
  const haySolapamientoFechas = (
    entA: string,
    salA: string,
    entB: string,
    salB: string,
  ) => {
    if (!entA || !salA || !entB || !salB) return false;
    if (entA === salA) return entA >= entB && entA < salB;
    if (entB === salB) return entB >= entA && entB < salA;
    return entA < salB && salA > entB;
  };

  const estaAmbienteOcupadoEnFechas = (
    amb: Ambiente,
    entrada: string,
    salida: string,
  ) => {
    const chocaReserva = reservas.some((r) => {
      if (r.estado === "finalizada" || (r.estado as string) === "cancelada") {
        return false;
      }
      const mismo =
        r.ambienteId === amb.id ||
        r.ambienteCodigo === amb.codigo ||
        r.ambienteCodigo === amb.nombre ||
        (amb.codigo && r.ambienteCodigo.includes(amb.codigo));
      if (!mismo) return false;
      return haySolapamientoFechas(
        entrada,
        salida,
        r.fechaEntrada,
        r.fechaSalida,
      );
    });
    if (chocaReserva) return true;

    const chocaEstadia = estadias.some((e) => {
      if (e.estado !== "en_curso") return false;
      const mismo =
        e.ambienteCodigo === amb.codigo ||
        e.ambienteCodigo === amb.nombre ||
        (amb.codigo && e.ambienteCodigo.includes(amb.codigo));
      if (!mismo) return false;
      return haySolapamientoFechas(
        entrada,
        salida,
        e.fechaEntrada,
        e.fechaSalida,
      );
    });
    return chocaEstadia;
  };

  // Verificar y auto-seleccionar habitación libre al cambiar fechas
  const verificarYLimpiarPorFecha = (
    nuevaEntrada: string,
    nuevaSalida: string,
  ) => {
    setReservaEntrada(nuevaEntrada);
    setReservaSalida(nuevaSalida);

    const ambActual = ambientes.find(
      (a) =>
        (reservaAmbienteId && a.id === reservaAmbienteId) ||
        a.nombre === reservaAmbiente ||
        a.codigo === reservaAmbiente ||
        reservaAmbiente.includes(a.codigo),
    );

    if (
      ambActual &&
      estaAmbienteOcupadoEnFechas(ambActual, nuevaEntrada, nuevaSalida)
    ) {
      const primeraLibre = ambientes.find(
        (a) => !estaAmbienteOcupadoEnFechas(a, nuevaEntrada, nuevaSalida),
      );
      if (primeraLibre) {
        setReservaAmbiente(primeraLibre.nombre || primeraLibre.codigo);
        setReservaAmbienteId(primeraLibre.id);
      }
    }
  };

  // Verificar si una estadía ya tiene pago confirmado (en reserva o en caja)
  const encontrarReservaDeEstadia = (est: Estadia) =>
    reservas.find(
      (r) =>
        r.estado !== "finalizada" &&
        (r.estado as string) !== "cancelada" &&
        r.huespedNombre.toLowerCase().trim() ===
          est.huespedNombre.toLowerCase().trim() &&
        (r.ambienteCodigo === est.ambienteCodigo ||
          r.ambienteCodigo.includes(est.ambienteCodigo) ||
          est.ambienteCodigo.includes(r.ambienteCodigo)),
    );

  const estaEstadiaPagada = (est: Estadia) => {
    if (est.saldoPendiente <= 0) return true;
    const resVinculada = encontrarReservaDeEstadia(est);
    if (resVinculada && resVinculada.estadoPago === "confirmada") return true;

    const hayPagoEnCaja = cajaMovimientos.some(
      (m) =>
        m.tipo === "ingreso" &&
        ((resVinculada && m.estadiaVinculada === resVinculada.id) ||
          m.estadiaVinculada === est.id ||
          (m.detalle.toLowerCase().includes(est.ambienteCodigo.toLowerCase()) &&
            m.detalle.toLowerCase().includes(est.huespedNombre.toLowerCase()))),
    );
    return hayPagoEnCaja;
  };

  // Totales
  const conteoLibres = ambientes.filter(
    (a) => a.estado === "disponible",
  ).length;
  const conteoOcupadas = ambientes.filter((a) => a.estado === "ocupada").length;
  const conteoPendientes = ambientes.filter(
    (a) => a.estado === "pendiente",
  ).length;
  const conteoPagadas = ambientes.filter((a) => a.estado === "pagada").length;
  const conteoLimpieza = ambientes.filter(
    (a) => a.estado === "limpieza",
  ).length;

  const totalIngresos = cajaMovimientos
    .filter((m) => m.tipo === "ingreso")
    .reduce((acc, m) => acc + m.monto, 0);
  const totalEgresos = cajaMovimientos
    .filter((m) => m.tipo === "egreso")
    .reduce((acc, m) => acc + m.monto, 0);
  const saldoCaja = totalIngresos - totalEgresos;

  const ambientesFiltrados = ambientes.filter((a) => {
    const coincideEstado =
      filtroAmbienteEstado === "todos" || a.estado === filtroAmbienteEstado;
    const q = busquedaAmbientes.toLowerCase().trim();
    const coincideBusq =
      !q ||
      a.codigo.toLowerCase().includes(q) ||
      a.nombre.toLowerCase().includes(q) ||
      a.tipo.toLowerCase().includes(q);
    return coincideEstado && coincideBusq;
  });

  const handleGuardarReserva = async () => {
    // Evitar clics múltiples mientras está procesando
    if (guardandoReserva) return;

    if (!reservaHuesped || (!reservaAmbiente && !reservaAmbienteId)) {
      mostrarNotificacion("Completa el nombre del huésped y el ambiente.");
      return;
    }

    if (reservaEntrada > reservaSalida) {
      mostrarNotificacion(
        "La fecha de entrada no puede ser mayor a la fecha de salida.",
      );
      return;
    }

    // 1. Encontrar el ambiente
    const amb =
      ambientes.find(
        (a) =>
          (reservaAmbienteId && a.id === reservaAmbienteId) ||
          a.codigo === reservaAmbiente ||
          a.nombre === reservaAmbiente ||
          (a.nombre && reservaAmbiente.includes(a.nombre)) ||
          (a.codigo && reservaAmbiente.includes(a.codigo)),
      ) || ambientes[0];

    const ambId = amb?.id;
    const ambCod = amb?.nombre || amb?.codigo || reservaAmbiente;

    // 2. VALIDACIÓN DE SOBRE-REGISTRO: ¿Ya está ocupada en ese rango?
    const existeSolapamiento = reservas.find((r) => {
      if (r.estado === "finalizada" || (r.estado as string) === "cancelada") {
        return false;
      }
      const mismoAmbiente =
        r.ambienteId === ambId ||
        r.ambienteCodigo === amb?.codigo ||
        r.ambienteCodigo === amb?.nombre ||
        r.ambienteCodigo === reservaAmbiente;
      if (!mismoAmbiente) return false;

      return haySolapamientoFechas(
        reservaEntrada,
        reservaSalida,
        r.fechaEntrada,
        r.fechaSalida,
      );
    });

    if (existeSolapamiento) {
      mostrarNotificacion(
        `⚠️ Ya existe una reserva para ${existeSolapamiento.huespedNombre} (${existeSolapamiento.fechaEntrada} al ${existeSolapamiento.fechaSalida}). No se puede sobre-registrar.`,
      );
      return;
    }

    // Bloquear el botón para evitar duplicados por clics múltiples
    setGuardandoReserva(true);

    try {
      const hoyStr = new Date().toISOString().split("T")[0];
      const esFechaActual = reservaEntrada <= hoyStr && reservaSalida >= hoyStr;
      const estadoCalculado = esFechaActual ? "en_curso" : reservaEstadoPago;

      // 3. Obtener o crear el huésped en Supabase
      let huespedId: string | null = null;
      try {
        const { data: hExist } = await supabase
          .from("huespedes")
          .select("id")
          .or(`nombre.eq.${reservaHuesped},nombres.eq.${reservaHuesped}`)
          .maybeSingle();

        if (hExist?.id) {
          huespedId = hExist.id;
        } else {
          const intentos = [
            {
              nombre: reservaHuesped,
              documento: reservaDoc || null,
              telefono: reservaTel || null,
            },
            {
              nombres: reservaHuesped,
              documento: reservaDoc || null,
              telefono: reservaTel || null,
            },
            {
              nombre_completo: reservaHuesped,
              documento_identidad: reservaDoc || null,
              contacto: reservaTel || null,
            },
          ];

          for (const item of intentos) {
            const { data: hNuevo } = await supabase
              .from("huespedes")
              .insert(item as any)
              .select("id")
              .maybeSingle();
            if (hNuevo?.id) {
              huespedId = hNuevo.id;
              break;
            }
          }
        }
      } catch (e) {
        console.warn("Sync huésped:", e);
      }

      if (!huespedId && huespedes.length > 0) {
        huespedId = huespedes[0].id;
      }

      // 4. Obtener profile_id
      let profileId: string | null = null;
      const miPerfil = personal.find(
        (p) => p.email.toLowerCase() === user.email.toLowerCase(),
      );
      if (
        miPerfil?.id &&
        miPerfil.id.includes("-") &&
        miPerfil.id.length > 30
      ) {
        profileId = miPerfil.id;
      } else {
        try {
          const { data: perfDb } = await supabase
            .from("perfiles")
            .select("id")
            .maybeSingle();
          if (perfDb?.id) profileId = perfDb.id;
        } catch (e) {}
      }

      // 5. Inserción única en reservas
      const codigoReserva = `RES-${amb?.codigo || "105"}-${Date.now().toString().slice(-4)}`;

      const payloadBase: any = {
        codigo: codigoReserva,
        fecha_entrada: reservaEntrada,
        fecha_salida: reservaSalida,
        cantidad_huespedes: 1,
      };

      if (ambId) payloadBase.ambiente_id = ambId;
      if (huespedId) payloadBase.huesped_id = huespedId;
      if (profileId) payloadBase.profile_id = profileId;

      const diffDiasRes = Math.max(
        1,
        Math.round(
          (new Date(reservaSalida + "T00:00:00").getTime() -
            new Date(reservaEntrada + "T00:00:00").getTime()) /
            (1000 * 60 * 60 * 24),
        ),
      );
      const montoCalculado = diffDiasRes * (amb?.tarifa_base || 300);

      const payloadExtendido: any = {
        ...payloadBase,
        ambiente_codigo: ambCod,
        huesped_nombre: reservaHuesped,
        documento: reservaDoc,
        contacto: reservaTel,
        estado: estadoCalculado,
        estado_pago: reservaEstadoPago,
        total: montoCalculado,
      };

      let resFinalId: string = `res-${Date.now()}`;

      const { data: dExt, error: errExt } = await supabase
        .from("reservas")
        .insert(payloadExtendido)
        .select("id")
        .maybeSingle();
      if (!errExt && dExt) {
        resFinalId = dExt.id;
      } else {
        const { data: dBase, error: errBase } = await supabase
          .from("reservas")
          .insert(payloadBase)
          .select("id")
          .maybeSingle();
        if (!errBase && dBase) {
          resFinalId = dBase.id;
        } else {
          delete payloadBase.profile_id;
          const { data: dBase2 } = await supabase
            .from("reservas")
            .insert(payloadBase)
            .select("id")
            .maybeSingle();
          if (dBase2) resFinalId = dBase2.id;
        }
      }

      // 6. Actualizar estado local
      const nuevaRes: Reserva = {
        id: resFinalId,
        codigo: codigoReserva,
        ambienteId: ambId,
        ambienteCodigo: ambCod,
        huespedId: huespedId || undefined,
        huespedNombre: reservaHuesped,
        documento: reservaDoc,
        contacto: reservaTel,
        fechaEntrada: reservaEntrada,
        fechaSalida: reservaSalida,
        estado: estadoCalculado,
        estadoPago: reservaEstadoPago,
        montoTotal: montoCalculado,
      };

      setReservas((prev) => [
        nuevaRes,
        ...prev.filter((r) => r.id !== nuevaRes.id),
      ]);

      // 7. Actualizar ambiente
      const nuevoEstadoAmb = esFechaActual
        ? "ocupada"
        : reservaEstadoPago === "confirmada"
          ? "pagada"
          : "pendiente";
      setAmbientes((prev) =>
        prev.map((a) =>
          a.id === ambId || a.codigo === amb?.codigo
            ? { ...a, estado: nuevoEstadoAmb, huespedActual: reservaHuesped }
            : a,
        ),
      );

      if (ambId) {
        await supabase
          .from("ambientes")
          .update({
            estado: nuevoEstadoAmb,
            huesped_actual: reservaHuesped,
          })
          .eq("id", ambId);
      }

      // 8. Desplazar calendario al día de la reserva
      try {
        const fechaResDate = new Date(reservaEntrada + "T00:00:00");
        const fechaHoyDate = new Date(
          new Date().toISOString().split("T")[0] + "T00:00:00",
        );
        const diffDias = Math.round(
          (fechaResDate.getTime() - fechaHoyDate.getTime()) /
            (1000 * 60 * 60 * 24),
        );
        setOffsetDias(diffDias >= 0 ? diffDias : 0);
      } catch (e) {}

      await cargarDatos();

      setShowNuevaReservaModal(false);
      setCeldaInicio(null);
      mostrarNotificacion(
        `✓ Reserva para ${reservaHuesped} guardada exitosamente.`,
      );
    } catch (err: any) {
      mostrarNotificacion("Error al guardar: " + (err.message || "Error"));
    } finally {
      setGuardandoReserva(false);
    }
  };

  const handleAprobarSolicitud = async (sol: SolicitudReserva) => {
    try {
      // 1. Buscar ambiente adecuado
      const amb =
        ambientes.find(
          (a) =>
            a.codigo === sol.ambienteCodigo ||
            a.nombre === sol.ambienteCodigo ||
            (a.nombre && sol.ambienteCodigo.includes(a.nombre)) ||
            (a.codigo && sol.ambienteCodigo.includes(a.codigo)) ||
            (a.tipo &&
              sol.ambienteCodigo.toLowerCase().includes(a.tipo.toLowerCase())),
        ) || ambientes[0];

      const ambId = amb?.id;

      // 2. Obtener o crear huésped
      let huespedId: string | null = null;
      try {
        const { data: hExist } = await supabase
          .from("huespedes")
          .select("id")
          .or(`nombre.eq.${sol.nombre},nombres.eq.${sol.nombre}`)
          .maybeSingle();

        if (hExist?.id) {
          huespedId = hExist.id;
        } else {
          const { data: hNuevo } = await supabase
            .from("huespedes")
            .insert({
              nombre: sol.nombre,
              contacto: sol.telefono,
              email: sol.email || null,
            } as any)
            .select("id")
            .maybeSingle();
          if (hNuevo?.id) huespedId = hNuevo.id;
        }
      } catch (e) {}

      // 3. Crear la reserva confirmada en la tabla reservas
      const codigoRes = `RES-${amb?.codigo || "101"}-${Date.now().toString().slice(-4)}`;
      const payloadBase: any = {
        codigo: codigoRes,
        fecha_entrada: sol.fechaEntrada,
        fecha_salida: sol.fechaSalida,
        cantidad_huespedes: sol.personas || 1,
      };
      if (ambId) payloadBase.ambiente_id = ambId;
      if (huespedId) payloadBase.huesped_id = huespedId;

      await supabase.from("reservas").insert(payloadBase);

      // 4. Actualizar estado de la solicitud a 'confirmada'
      await supabase
        .from("solicitudes_reserva")
        .update({ estado: "confirmada" })
        .eq("id", sol.id);

      // 5. Actualizar ambiente a 'reservado'
      if (ambId) {
        await supabase
          .from("ambientes")
          .update({
            estado: "reservado",
            huesped_actual: sol.nombre,
          })
          .eq("id", ambId);
      }

      await cargarDatos();
      mostrarNotificacion(
        `✓ Solicitud de ${sol.nombre} aprobada y registrada en el hotel.`,
      );
    } catch (err: any) {
      mostrarNotificacion("Error al aprobar: " + (err.message || "Error"));
    }
  };

  const handleRechazarSolicitud = async (solicitudId: string) => {
    try {
      await supabase
        .from("solicitudes_reserva")
        .update({ estado: "rechazada" })
        .eq("id", solicitudId);

      setSolicitudes((prev) =>
        prev.map((s) =>
          s.id === solicitudId ? { ...s, estado: "rechazada" } : s,
        ),
      );
      mostrarNotificacion("Solicitud marcada como rechazada.");
    } catch (err: any) {
      mostrarNotificacion("Error al rechazar: " + (err.message || "Error"));
    }
  };

  const handleGuardarIngreso = async () => {
    if (!nuevoMovMonto || !nuevoMovDetalle) {
      mostrarNotificacion("Por favor completa el detalle y el monto.");
      return;
    }

    const montoNum = parseFloat(nuevoMovMonto);
    const nuevoIng: MovimientoCaja = {
      id: `c-${Date.now()}`,
      tipo: "ingreso",
      fecha: nuevoMovFecha,
      categoria: nuevoMovCategoria,
      detalle: nuevoMovDetalle,
      monto: montoNum,
      metodo: nuevoMovMetodo,
      comprobanteUrl: nuevoMovComprobante || undefined,
      estadiaVinculada: nuevoMovReservaVinculada || undefined,
    };

    setCajaMovimientos((prev) => [nuevoIng, ...prev]);

    if (nuevoMovReservaVinculada) {
      const resV = reservas.find((r) => r.id === nuevoMovReservaVinculada);
      setReservas((prev) =>
        prev.map((r) =>
          r.id === nuevoMovReservaVinculada
            ? {
                ...r,
                estadoPago: "confirmada",
                estado: r.estado === "en_curso" ? "en_curso" : "confirmada",
              }
            : r,
        ),
      );
      setEstadias((prev) =>
        prev.map((e) =>
          e.id === nuevoMovReservaVinculada ||
          (resV &&
            e.huespedNombre.toLowerCase() ===
              resV.huespedNombre.toLowerCase() &&
            (e.ambienteCodigo === resV.ambienteCodigo ||
              e.ambienteCodigo.includes(resV.ambienteCodigo) ||
              resV.ambienteCodigo.includes(e.ambienteCodigo)))
            ? { ...e, saldoPendiente: 0 }
            : e,
        ),
      );
    }

    setShowNuevoIngresoModal(false);
    setNuevoMovDetalle("");
    setNuevoMovMonto("");
    setNuevoMovComprobante("");
    mostrarNotificacion("Ingreso registrado en caja.");

    try {
      await supabase.from("movimientos_caja").insert({
        tipo: "ingreso",
        fecha: nuevoMovFecha,
        categoria: nuevoMovCategoria,
        detalle: nuevoMovDetalle,
        monto: montoNum,
        metodo: nuevoMovMetodo,
        comprobante_url: nuevoMovComprobante || null,
        estadia_vinculada: nuevoMovReservaVinculada || null,
      });

      if (nuevoMovReservaVinculada) {
        const resV = reservas.find((r) => r.id === nuevoMovReservaVinculada);
        if (resV) {
          await supabase
            .from("reservas")
            .update({
              estado: resV.estado === "en_curso" ? "en_curso" : "confirmada",
              estado_pago: "confirmada",
            })
            .eq("id", nuevoMovReservaVinculada);
        }
        await supabase
          .from("estadias")
          .update({ saldo_pendiente: 0 })
          .eq("id", nuevoMovReservaVinculada);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleGuardarPersonal = async () => {
    if (!nuevoUserNombre || !nuevoUserEmail) {
      mostrarNotificacion("Por favor ingresa nombre y correo.");
      return;
    }

    const nuevo: PersonalUsuario = {
      id: `u-${Date.now()}`,
      nombre: nuevoUserNombre,
      email: nuevoUserEmail,
      rol: nuevoUserRol,
      activo: true,
      ultimoAcceso: "Hoy",
    };

    setPersonal((prev) => [nuevo, ...prev]);
    setShowAddUserModal(false);
    setNuevoUserNombre("");
    setNuevoUserEmail("");
    setNuevoUserPass("");
    mostrarNotificacion(`Usuario ${nuevoUserNombre} añadido.`);

    try {
      await supabase.from("perfiles").insert({
        nombre: nuevoUserNombre,
        email: nuevoUserEmail,
        rol: nuevoUserRol,
        activo: true,
        ultimo_acceso: "Hoy",
      });
    } catch (e) {
      console.error(e);
    }
  };

  const handleLiberarHabitacion = async (codigo: string) => {
    setAmbientes((prev) =>
      prev.map((a) =>
        a.codigo === codigo
          ? { ...a, estado: "disponible", huespedActual: undefined }
          : a,
      ),
    );
    setTareasLimpieza((prev) =>
      prev.map((t) =>
        t.ambienteCodigo === codigo ||
        t.ambienteCodigo.includes(codigo) ||
        codigo.includes(t.ambienteCodigo)
          ? { ...t, estado: "realizada" }
          : t,
      ),
    );
    mostrarNotificacion(
      `Habitación ${codigo} marcada como LIMPIA y DISPONIBLE.`,
    );

    try {
      await supabase
        .from("ambientes")
        .update({ estado: "disponible" })
        .or(`codigo.eq.${codigo},nombre.eq.${codigo}`);
      await supabase
        .from("tareas_limpieza")
        .update({ estado: "realizada" })
        .eq("ambiente_codigo", codigo);
    } catch (e) {
      console.error(e);
    }
  };

  const handleAsignarLimpieza = async (codigo: string) => {
    setAmbientes((prev) =>
      prev.map((a) => (a.codigo === codigo ? { ...a, estado: "limpieza" } : a)),
    );
    const nuevaTarea: TareaLimpieza = {
      id: `t-${Date.now()}`,
      ambienteCodigo: codigo,
      tarea: "Limpieza y preparación de habitación",
      responsable: "Grimanez Cordero",
      origen: "manual",
      estado: "pendiente",
    };
    setTareasLimpieza((prev) => [nuevaTarea, ...prev]);
    mostrarNotificacion(`Habitación ${codigo} asignada a Limpieza.`);

    try {
      await supabase
        .from("ambientes")
        .update({ estado: "limpieza" })
        .eq("codigo", codigo);
      await supabase.from("tareas_limpieza").insert({
        ambiente_codigo: codigo,
        tarea: "Limpieza y preparación de habitación",
        responsable: "Grimanez Cordero",
        origen: "manual",
        estado: "pendiente",
      });
    } catch (e) {
      console.error(e);
    }
  };

  // Click en Celda tipo Excel
  const handleCeldaClick = (roomNombre: string, fechaStr: string) => {
    if (!celdaInicio || celdaInicio.room !== roomNombre) {
      setCeldaInicio({ room: roomNombre, fecha: fechaStr });
      mostrarNotificacion(
        `Inicio selección: ${roomNombre} el ${fechaStr}. Haz click en la fecha fin.`,
      );
    } else {
      const fecha1 =
        celdaInicio.fecha < fechaStr ? celdaInicio.fecha : fechaStr;
      const fecha2 =
        celdaInicio.fecha < fechaStr ? fechaStr : celdaInicio.fecha;
      setReservaAmbiente(roomNombre);
      const amb = ambientes.find(
        (a) => a.nombre === roomNombre || a.codigo === roomNombre,
      );
      if (amb) setReservaAmbienteId(amb.id);
      verificarYLimpiarPorFecha(fecha1, fecha2);
      setShowNuevaReservaModal(true);
    }
  };

  // Llegadas pendientes para Check-in: todas las reservas pendientes/confirmadas que NO hayan hecho check-in aún
  const reservasPendientesCheckin = reservas.filter(
    (r) =>
      r.estado !== "en_curso" &&
      r.estado !== "finalizada" &&
      (r.estado as string) !== "cancelada",
  );
  const estadiasPendientes = estadias.filter((e) => e.estado === "confirmada");

  // Deduplicar por nombre y ambiente para evitar filas duplicadas en pantalla
  const llegadasPendientes = [
    ...reservasPendientesCheckin.map((r) => ({
      reservaId: r.id,
      id: r.id,
      huespedNombre: r.huespedNombre,
      documento: r.documento || "",
      contacto: r.contacto || "",
      ambienteCodigo: r.ambienteCodigo,
      fechaEntrada: r.fechaEntrada,
      fechaSalida: r.fechaSalida,
      saldoPendiente: r.estadoPago === "confirmada" ? 0 : r.montoTotal || 300,
    })),
    ...estadiasPendientes
      .filter(
        (e) =>
          !reservasPendientesCheckin.some(
            (r) =>
              r.huespedNombre.toLowerCase() === e.huespedNombre.toLowerCase(),
          ),
      )
      .map((e) => ({
        estadiaId: e.id,
        id: e.id,
        huespedNombre: e.huespedNombre,
        documento: e.documento || "",
        contacto: e.contacto || "",
        ambienteCodigo: e.ambienteCodigo,
        fechaEntrada: e.fechaEntrada,
        fechaSalida: e.fechaSalida,
        saldoPendiente: e.saldoPendiente || 0,
      })),
  ].filter(
    (item, idx, arr) =>
      arr.findIndex(
        (x) =>
          x.huespedNombre.toLowerCase() === item.huespedNombre.toLowerCase() &&
          x.ambienteCodigo === item.ambienteCodigo,
      ) === idx,
  );

  return (
    <div className="min-h-screen bg-[#1E140C] text-[#F5EBDC] font-['Instrument_Sans',sans-serif] flex flex-col justify-between selection:bg-[#E0A526]/30">
      {/* NOTIFICACIÓN FLOTANTE */}
      {notificacion && (
        <div className="fixed top-5 right-5 z-50 px-5 py-3 rounded-2xl bg-[#24170E] border border-[#E0A526] text-[#F5EBDC] text-xs font-semibold shadow-2xl flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-[#E0A526] animate-pulse" />
          <span>{notificacion}</span>
        </div>
      )}

      {/* HEADER SUPERIOR CON LOGO EN FONDO BLANCO */}
      <header className="bg-[#24170E] border-b border-[#3D2817] px-6 py-3.5 flex items-center justify-between sticky top-0 z-30 shadow-md">
        <div className="flex items-center gap-3.5">
          <LogoAsiriIsotipo className="w-10 h-10" />
          <div>
            <h1 className="font-['Young_Serif',serif] text-2xl text-[#F5EBDC] leading-none">
              Hotel <span className="text-[#E0A526]">ASIRI</span>
            </h1>
            <p className="text-xs text-[#C9B096] tracking-wide mt-1">
              Sistema de Gestión Hotelera · Tarija, Bolivia
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#2D1E12] border border-[#5A3418]">
            <div className="w-7 h-7 rounded-full bg-[#E0A526] text-[#1E140C] font-bold text-sm flex items-center justify-center">
              {user.email.charAt(0).toUpperCase()}
            </div>
            <span className="text-sm font-semibold text-[#F5EBDC]">
              {user.nombre || user.email.split("@")[0]} ·{" "}
              <span className="text-[#E0A526] uppercase">{user.rol}</span>
            </span>
          </div>

          <button
            onClick={onLogout}
            className="px-4 py-1.5 rounded-full bg-[#3D2817] hover:bg-[#5A3418] text-xs font-semibold text-[#F5EBDC] transition-all cursor-pointer"
          >
            Cerrar sesión
          </button>
        </div>
      </header>

      {/* CUERPO PRINCIPAL */}
      <div className="flex flex-1">
        {/* SIDEBAR */}
        <aside className="w-64 bg-[#24170E] border-r border-[#3D2817] p-4 flex flex-col justify-between">
          <nav className="space-y-1.5">
            <button
              onClick={() => setSeccionActiva("panel")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                seccionActiva === "panel"
                  ? "bg-[#3D2817] text-[#E0A526] shadow"
                  : "text-[#C9B096] hover:bg-[#2D1E12] hover:text-[#F5EBDC]"
              }`}
            >
              <IconPanel className="w-5 h-5 text-[#E0A526]" />
              <span>Panel</span>
            </button>

            {esAdmin && (
              <button
                onClick={() => setSeccionActiva("usuarios")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  seccionActiva === "usuarios"
                    ? "bg-[#3D2817] text-[#E0A526] shadow"
                    : "text-[#C9B096] hover:bg-[#2D1E12] hover:text-[#F5EBDC]"
                }`}
              >
                <IconKey className="w-5 h-5 text-[#E0A526]" />
                <span>Gestión de usuarios</span>
              </button>
            )}

            <button
              onClick={() => setSeccionActiva("ambientes")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                seccionActiva === "ambientes"
                  ? "bg-[#3D2817] text-[#E0A526] shadow"
                  : "text-[#C9B096] hover:bg-[#2D1E12] hover:text-[#F5EBDC]"
              }`}
            >
              <IconAmbientes className="w-5 h-5 text-[#E0A526]" />
              <span>Gestión de Ambientes</span>
            </button>

            <button
              onClick={() => setSeccionActiva("reservas")}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                seccionActiva === "reservas"
                  ? "bg-[#3D2817] text-[#E0A526] shadow"
                  : "text-[#C9B096] hover:bg-[#2D1E12] hover:text-[#F5EBDC]"
              }`}
            >
              <div className="flex items-center gap-3">
                <IconReservas className="w-5 h-5 text-[#E0A526]" />
                <span>Gestión de Reservas</span>
              </div>
              {solicitudesPendientes > 0 && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#E0A526] text-[#1E140C] shadow animate-pulse">
                  {solicitudesPendientes} nueva
                  {solicitudesPendientes > 1 ? "s" : ""}
                </span>
              )}
            </button>

            <button
              onClick={() => setSeccionActiva("huespedes")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                seccionActiva === "huespedes"
                  ? "bg-[#3D2817] text-[#E0A526] shadow"
                  : "text-[#C9B096] hover:bg-[#2D1E12] hover:text-[#F5EBDC]"
              }`}
            >
              <IconHuespedes className="w-5 h-5 text-[#E0A526]" />
              <span>Gestión de Huéspedes</span>
            </button>

            <button
              onClick={() => setSeccionActiva("checkin_out")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                seccionActiva === "checkin_out"
                  ? "bg-[#3D2817] text-[#E0A526] shadow"
                  : "text-[#C9B096] hover:bg-[#2D1E12] hover:text-[#F5EBDC]"
              }`}
            >
              <IconCheckInOut className="w-5 h-5 text-[#E0A526]" />
              <span>Registro de estadías</span>
            </button>

            <button
              onClick={() => setSeccionActiva("caja")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                seccionActiva === "caja"
                  ? "bg-[#3D2817] text-[#E0A526] shadow"
                  : "text-[#C9B096] hover:bg-[#2D1E12] hover:text-[#F5EBDC]"
              }`}
            >
              <IconCaja className="w-5 h-5 text-[#E0A526]" />
              <span>Control de caja</span>
            </button>

            <button
              onClick={() => setSeccionActiva("limpieza")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                seccionActiva === "limpieza"
                  ? "bg-[#3D2817] text-[#E0A526] shadow"
                  : "text-[#C9B096] hover:bg-[#2D1E12] hover:text-[#F5EBDC]"
              }`}
            >
              <IconLimpieza className="w-5 h-5 text-[#E0A526]" />
              <span>Gestión de limpieza</span>
            </button>

            <button
              onClick={() => setSeccionActiva("atencion")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                seccionActiva === "atencion"
                  ? "bg-[#3D2817] text-[#E0A526] shadow"
                  : "text-[#C9B096] hover:bg-[#2D1E12] hover:text-[#F5EBDC]"
              }`}
            >
              <IconAtencion className="w-5 h-5 text-[#E0A526]" />
              <span>Atención al cliente</span>
            </button>
          </nav>

          <div className="p-3.5 rounded-xl bg-[#1E140C] border border-[#3D2817] text-xs text-[#C9B096] leading-relaxed">
            <p className="font-bold text-[#F5EBDC] mb-1">Horarios PMS</p>
            <p>Recepción: 8:30 a 18:00</p>
            <p>Check-in: 8:30 a 12:00</p>
          </div>
        </aside>

        {/* CONTENIDO PRINCIPAL */}
        <main className="flex-1 p-6 sm:p-8 overflow-y-auto">
          {/* VISTA 1: PANEL */}
          {seccionActiva === "panel" && (
            <div className="space-y-7">
              <div>
                <h2 className="font-['Young_Serif',serif] text-3xl sm:text-4xl text-[#F5EBDC]">
                  Panel {esAdmin ? "de Administrador" : "de Recepción"}
                </h2>
                <p className="text-sm text-[#C9B096] mt-1">
                  {tabPanel === "modulos"
                    ? "Selecciona un módulo para gestionar el hotel:"
                    : "Estado general del hotel hoy."}
                </p>
              </div>

              <div className="flex items-center gap-8 border-b border-[#3D2817] text-sm font-semibold">
                <button
                  onClick={() => setTabPanel("modulos")}
                  className={`pb-3 transition-all relative cursor-pointer ${tabPanel === "modulos" ? "text-[#E0A526]" : "text-[#C9B096] hover:text-[#F5EBDC]"}`}
                >
                  Módulos
                  {tabPanel === "modulos" && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E0A526]" />
                  )}
                </button>
                <button
                  onClick={() => setTabPanel("resumen")}
                  className={`pb-3 transition-all relative cursor-pointer ${tabPanel === "resumen" ? "text-[#E0A526]" : "text-[#C9B096] hover:text-[#F5EBDC]"}`}
                >
                  Resumen
                  {tabPanel === "resumen" && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E0A526]" />
                  )}
                </button>
              </div>

              {tabPanel === "modulos" ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  <div
                    onClick={() => setSeccionActiva("ambientes")}
                    className="rounded-2xl p-6 bg-gradient-to-b from-[#8A5326]/80 to-[#5A3418]/70 border border-[#5A3418] hover:border-[#E0A526] cursor-pointer transition-all hover:scale-[1.02] shadow-xl group"
                  >
                    <IconAmbientes className="w-8 h-8 text-[#F5EBDC] mb-4" />
                    <h3 className="font-['Young_Serif',serif] text-xl text-[#F5EBDC] mb-1.5">
                      Gestión de Ambientes
                    </h3>
                    <p className="text-sm text-[#F5EBDC]/80">
                      23 ambientes, estado en vivo y asignación rápida a
                      limpieza.
                    </p>
                    <span className="text-sm text-[#F28C38] font-bold group-hover:translate-x-1 transition-transform inline-block mt-4">
                      Ver ambientes →
                    </span>
                  </div>

                  <div
                    onClick={() => setSeccionActiva("reservas")}
                    className="rounded-2xl p-6 bg-gradient-to-b from-[#8A5326]/80 to-[#5A3418]/70 border border-[#5A3418] hover:border-[#E0A526] cursor-pointer transition-all hover:scale-[1.02] shadow-xl group"
                  >
                    <IconReservas className="w-8 h-8 text-[#F5EBDC] mb-4" />
                    <h3 className="font-['Young_Serif',serif] text-xl text-[#F5EBDC] mb-1.5">
                      Gestión de Reservas
                    </h3>
                    <p className="text-sm text-[#F5EBDC]/80">
                      Calendario interactivo, vista lista y solicitudes online.
                    </p>
                    <span className="text-sm text-[#F28C38] font-bold group-hover:translate-x-1 transition-transform inline-block mt-4">
                      Gestionar reservas →
                    </span>
                  </div>

                  <div
                    onClick={() => setSeccionActiva("checkin_out")}
                    className="rounded-2xl p-6 bg-gradient-to-b from-[#8A5326]/80 to-[#5A3418]/70 border border-[#5A3418] hover:border-[#E0A526] cursor-pointer transition-all hover:scale-[1.02] shadow-xl group"
                  >
                    <IconCheckInOut className="w-8 h-8 text-[#F5EBDC] mb-4" />
                    <h3 className="font-['Young_Serif',serif] text-xl text-[#F5EBDC] mb-1.5">
                      Registro de Estadías
                    </h3>
                    <p className="text-sm text-[#F5EBDC]/80">
                      Control de horario (8:30 a 12:00), fotocopias y salidas.
                    </p>
                    <span className="text-sm text-[#F28C38] font-bold group-hover:translate-x-1 transition-transform inline-block mt-4">
                      Gestionar accesos →
                    </span>
                  </div>

                  <div
                    onClick={() => setSeccionActiva("caja")}
                    className="rounded-2xl p-6 bg-gradient-to-b from-[#8A5326]/80 to-[#5A3418]/70 border border-[#5A3418] hover:border-[#E0A526] cursor-pointer transition-all hover:scale-[1.02] shadow-xl group"
                  >
                    <IconCaja className="w-8 h-8 text-[#F5EBDC] mb-4" />
                    <h3 className="font-['Young_Serif',serif] text-xl text-[#F5EBDC] mb-1.5">
                      Control de cajas
                    </h3>
                    <p className="text-sm text-[#F5EBDC]/80">
                      Ingresos con comprobantes, egresos y cierre de turno.
                    </p>
                    <span className="text-sm text-[#F28C38] font-bold group-hover:translate-x-1 transition-transform inline-block mt-4">
                      Abrir caja →
                    </span>
                  </div>

                  <div
                    onClick={() => setSeccionActiva("limpieza")}
                    className="rounded-2xl p-6 bg-gradient-to-b from-[#8A5326]/80 to-[#5A3418]/70 border border-[#5A3418] hover:border-[#E0A526] cursor-pointer transition-all hover:scale-[1.02] shadow-xl group"
                  >
                    <IconLimpieza className="w-8 h-8 text-[#F5EBDC] mb-4" />
                    <h3 className="font-['Young_Serif',serif] text-xl text-[#F5EBDC] mb-1.5">
                      Gestión de Limpieza
                    </h3>
                    <p className="text-sm text-[#F5EBDC]/80">
                      Supervisión de cuartos y liberación a disponible.
                    </p>
                    <span className="text-sm text-[#F28C38] font-bold group-hover:translate-x-1 transition-transform inline-block mt-4">
                      Ver tareas →
                    </span>
                  </div>

                  <div
                    onClick={() => setSeccionActiva("huespedes")}
                    className="rounded-2xl p-6 bg-gradient-to-b from-[#8A5326]/80 to-[#5A3418]/70 border border-[#5A3418] hover:border-[#E0A526] cursor-pointer transition-all hover:scale-[1.02] shadow-xl group"
                  >
                    <IconHuespedes className="w-8 h-8 text-[#F5EBDC] mb-4" />
                    <h3 className="font-['Young_Serif',serif] text-xl text-[#F5EBDC] mb-1.5">
                      Gestión de Huéspedes
                    </h3>
                    <p className="text-sm text-[#F5EBDC]/80">
                      Perfiles HU-xxxx, control de fotocopia de carnet e
                      historial.
                    </p>
                    <span className="text-sm text-[#F28C38] font-bold group-hover:translate-x-1 transition-transform inline-block mt-4">
                      Ver directorio →
                    </span>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  <div className="p-6 rounded-2xl bg-[#24170E] border border-[#3D2817] shadow-xl">
                    <span className="font-['Young_Serif',serif] text-4xl text-[#5FD08E]">
                      {conteoLibres}
                    </span>
                    <p className="text-sm text-[#C9B096] mt-2 font-medium">
                      Habitaciones libres
                    </p>
                  </div>
                  <div className="p-6 rounded-2xl bg-[#24170E] border border-[#3D2817] shadow-xl">
                    <span className="font-['Young_Serif',serif] text-4xl text-[#F28C38]">
                      {conteoOcupadas}
                    </span>
                    <p className="text-sm text-[#C9B096] mt-2 font-medium">
                      Habitaciones en uso
                    </p>
                  </div>
                  <div className="p-6 rounded-2xl bg-[#24170E] border border-[#3D2817] shadow-xl">
                    <span className="font-['Young_Serif',serif] text-4xl text-[#6DB7D9]">
                      {conteoLimpieza}
                    </span>
                    <p className="text-sm text-[#C9B096] mt-2 font-medium">
                      En limpieza
                    </p>
                  </div>
                  <div className="p-6 rounded-2xl bg-[#24170E] border border-[#3D2817] shadow-xl">
                    <span className="font-['Young_Serif',serif] text-4xl text-[#E0A526]">
                      Bs {saldoCaja.toFixed(2)}
                    </span>
                    <p className="text-sm text-[#C9B096] mt-2 font-medium">
                      Saldo en caja hoy
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* VISTA 2: AMBIENTES */}
          {seccionActiva === "ambientes" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-['Young_Serif',serif] text-3xl text-[#F5EBDC]">
                    Gestión de Ambientes
                  </h2>
                  <p className="text-sm text-[#C9B096] mt-0.5">
                    Gestión de ambientes, tarifas, capacidades y asignación a
                    limpieza
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="px-4 py-2 rounded-xl bg-[#24170E] border border-[#3D2817] text-xs font-medium text-[#F5EBDC]">
                    «{" "}
                    <span className="text-[#5FD08E] font-bold">
                      {conteoLibres} libres
                    </span>{" "}
                    ·{" "}
                    <span className="text-[#F28C38] font-bold">
                      {conteoOcupadas} ocupadas
                    </span>{" "}
                    ·{" "}
                    <span className="text-[#F0C14B] font-bold">
                      {conteoPendientes} pendientes
                    </span>{" "}
                    ·{" "}
                    <span className="text-[#F472B6] font-bold">
                      {conteoPagadas} pagadas
                    </span>{" "}
                    ·{" "}
                    <span className="text-[#6DB7D9] font-bold">
                      {conteoLimpieza} en limpieza
                    </span>{" "}
                    »
                  </div>

                  <button
                    onClick={() => {
                      if (ambientes.length === 0) {
                        mostrarNotificacion("No hay ambientes para modificar.");
                        return;
                      }
                      const amb = ambientes[0];
                      setAmbienteAEditar(amb);
                      setFormAmbCodigo(amb.codigo);
                      setFormAmbNombre(amb.nombre);
                      setFormAmbTipo(amb.tipo);
                      setFormAmbCapacidad(amb.capacidad);
                      setFormAmbPrecio(amb.tarifa_base);
                      setFormAmbEstado(
                        amb.estado === "disponible" ||
                          amb.estado === "ocupada" ||
                          amb.estado === "limpieza"
                          ? amb.estado
                          : "disponible",
                      );
                    }}
                    className="px-4 py-2.5 rounded-xl bg-[#2D1E12] hover:bg-[#3D2817] border border-[#5A3418] text-[#E0A526] font-bold text-xs shadow flex items-center gap-1.5 cursor-pointer"
                  >
                    <span> Modificar Ambiente</span>
                  </button>

                  <button
                    onClick={() => {
                      setFormAmbCodigo(`HAB-${ambientes.length + 101}`);
                      setFormAmbNombre(`Habitación ${ambientes.length + 101}`);
                      setFormAmbTipo("Simple");
                      setFormAmbCapacidad(2);
                      setFormAmbPrecio(280);
                      setFormAmbEstado("disponible");
                      setShowNuevoAmbienteModal(true);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-[#E0A526] hover:bg-[#F28C38] text-[#1E140C] font-bold text-xs shadow flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>+ Nuevo Ambiente</span>
                  </button>
                </div>
              </div>
              {/* Barra de Búsqueda de Ambientes */}
              <div className="relative w-full sm:w-72">
                <IconSearch className="w-4 h-4 text-[#C9B096] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={busquedaAmbientes}
                  onChange={(e) => setBusquedaAmbientes(e.target.value)}
                  placeholder="Buscar ambiente por código o tipo..."
                  className="w-full bg-[#1E140C] border border-[#3D2817] focus:border-[#E0A526] rounded-xl pl-9 pr-7 py-2 text-xs text-white outline-none placeholder-[#C9B096]/60 shadow-inner"
                />
                {busquedaAmbientes && (
                  <button
                    onClick={() => setBusquedaAmbientes("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#C9B096] hover:text-white cursor-pointer"
                  >
                    ✕
                  </button>
                )}
              </div>
              {/* Filtros */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-xs text-[#C9B096]">Filtrar por:</span>

                <button
                  onClick={() => setFiltroAmbienteEstado("todos")}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                    filtroAmbienteEstado === "todos"
                      ? "bg-[#E0A526] text-[#1E140C] border-[#E0A526]"
                      : "bg-[#24170E] border-[#3D2817] text-[#C9B096]"
                  }`}
                >
                  Todos
                </button>

                <button
                  onClick={() => setFiltroAmbienteEstado("disponible")}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border flex items-center gap-1.5 transition-all cursor-pointer ${
                    filtroAmbienteEstado === "disponible"
                      ? "bg-[#2F7D4F] text-white border-[#5FD08E]"
                      : "bg-[#24170E] border-[#3D2817] text-[#5FD08E]"
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-[#5FD08E]" /> Libres
                </button>

                <button
                  onClick={() => setFiltroAmbienteEstado("ocupada")}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border flex items-center gap-1.5 transition-all cursor-pointer ${
                    filtroAmbienteEstado === "ocupada"
                      ? "bg-[#C2570C] text-white border-[#F28C38]"
                      : "bg-[#24170E] border-[#3D2817] text-[#F28C38]"
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-[#F28C38]" />{" "}
                  Ocupadas
                </button>

                <button
                  onClick={() => setFiltroAmbienteEstado("limpieza")}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border flex items-center gap-1.5 transition-all cursor-pointer ${
                    filtroAmbienteEstado === "limpieza"
                      ? "bg-[#2D6F8E] text-white border-[#6DB7D9]"
                      : "bg-[#24170E] border-[#3D2817] text-[#6DB7D9]"
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-[#6DB7D9]" /> En
                  limpieza
                </button>
              </div>

              {/* Cuadrícula de Ambientes */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {ambientesFiltrados.map((a) => {
                  let badgeBg =
                    "bg-[#2F7D4F]/20 text-[#5FD08E] border-[#2F7D4F]";
                  let estadoTexto = "Libre";

                  if (a.estado === "ocupada") {
                    badgeBg = "bg-[#C2570C]/20 text-[#F28C38] border-[#C2570C]";
                    estadoTexto = "Ocupada";
                  } else if (a.estado === "pendiente") {
                    badgeBg = "bg-[#96690F]/20 text-[#F0C14B] border-[#96690F]";
                    estadoTexto = "Pendiente";
                  } else if (a.estado === "pagada") {
                    badgeBg = "bg-[#BE185D]/20 text-[#F472B6] border-[#BE185D]";
                    estadoTexto = "Pagada";
                  } else if (a.estado === "limpieza") {
                    badgeBg = "bg-[#2D6F8E]/20 text-[#6DB7D9] border-[#2D6F8E]";
                    estadoTexto = "En Limpieza";
                  }

                  // Próximas reservas en esta habitación
                  const hoyStr = new Date().toISOString().split("T")[0];
                  const proxHab = reservas.filter(
                    (r) =>
                      (r.ambienteId === a.id ||
                        r.ambienteCodigo === a.codigo ||
                        r.ambienteCodigo === a.nombre ||
                        (a.nombre && a.nombre.includes(r.ambienteCodigo))) &&
                      r.fechaSalida >= hoyStr,
                  );

                  return (
                    <div
                      key={a.id}
                      onClick={() => {
                        setAmbienteAEditar(a);
                        setFormAmbCodigo(a.codigo);
                        setFormAmbNombre(a.nombre);
                        setFormAmbTipo(a.tipo);
                        setFormAmbCapacidad(a.capacidad);
                        setFormAmbPrecio(a.tarifa_base);
                        setFormAmbEstado(
                          a.estado === "disponible" ||
                            a.estado === "ocupada" ||
                            a.estado === "limpieza"
                            ? a.estado
                            : "disponible",
                        );
                      }}
                      className="rounded-2xl p-4 bg-[#24170E] border border-[#3D2817] hover:border-[#E0A526] transition-all flex flex-col justify-between min-h-[170px] shadow-lg cursor-pointer group"
                      title="Click para modificar capacidad, precio o datos"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-['Young_Serif',serif] text-lg text-[#F5EBDC]">
                            {a.codigo}
                          </span>
                          <span
                            className={`text-[11px] px-2.5 py-0.5 rounded-full border ${badgeBg} font-semibold`}
                          >
                            {estadoTexto}
                          </span>
                        </div>

                        <div className="my-2">
                          <p className="text-xs text-[#C9B096] font-semibold">
                            {a.tipo}
                          </p>
                          <p className="text-[11px] text-[#F5EBDC]/80 mt-0.5">
                            Cap: {a.capacidad} pers · Bs {a.tarifa_base}
                          </p>
                        </div>

                        {/* Indicador de reservas próximas en la habitación */}
                        {proxHab.length > 0 && (
                          <div className="mt-1.5 p-1.5 rounded-lg bg-[#1E140C] border border-[#5A3418]/60 text-[10px]">
                            <span className="text-[#E0A526] font-bold block mb-0.5">
                              {" "}
                              Próximas:
                            </span>
                            {proxHab.slice(0, 2).map((p, pIdx) => (
                              <div
                                key={pIdx}
                                className="text-[#C9B096] flex items-center justify-between"
                              >
                                <span>
                                  {p.fechaEntrada.slice(5)} al{" "}
                                  {p.fechaSalida.slice(5)}
                                </span>
                                <span className="text-white font-semibold truncate ml-1">
                                  {p.huespedNombre}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="pt-2 border-t border-[#3D2817] flex items-center justify-between gap-1 text-[11px]">
                        {a.estado === "disponible" && (
                          <>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                const nomAmb = a.nombre || a.codigo;
                                setReservaAmbiente(nomAmb);
                                setReservaAmbienteId(a.id);
                                const hoy = new Date()
                                  .toISOString()
                                  .split("T")[0];
                                const man = new Date(Date.now() + 86400000)
                                  .toISOString()
                                  .split("T")[0];
                                verificarYLimpiarPorFecha(hoy, man);
                                setShowNuevaReservaModal(true);
                              }}
                              className="px-2 py-1 rounded-lg bg-[#E0A526] text-[#1E140C] font-bold hover:bg-[#F28C38] cursor-pointer"
                            >
                              Reservar
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleAsignarLimpieza(a.codigo);
                              }}
                              className="px-2 py-1 rounded-lg bg-[#2D1E12] border border-[#5A3418] text-[#6DB7D9] hover:bg-[#3D2817] cursor-pointer"
                            >
                              Limpieza
                            </button>
                          </>
                        )}

                        {a.estado === "limpieza" && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleLiberarHabitacion(a.codigo);
                            }}
                            className="w-full py-1 rounded-lg bg-[#2D6F8E] hover:bg-[#2F7D4F] text-white font-bold cursor-pointer"
                          >
                            ✓ Marcar como Lista
                          </button>
                        )}

                        {a.estado === "ocupada" && (
                          <div className="w-full flex items-center justify-between">
                            <span className="text-[#E0A526] truncate text-[10px]">
                              {a.huespedActual || "Ocupada"}
                            </span>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                const est = estadias.find(
                                  (e) =>
                                    e.ambienteCodigo === a.codigo &&
                                    e.estado === "en_curso",
                                );
                                if (est) setShowCheckOutWarning(est);
                              }}
                              className="px-2 py-0.5 rounded bg-[#C2570C] text-white font-semibold cursor-pointer"
                            >
                              Salida
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* VISTA 3: RESERVAS CON CALENDARIO TIPO EXCEL */}
          {seccionActiva === "reservas" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-['Young_Serif',serif] text-3xl text-[#F5EBDC]">
                    Gestión de Reservas
                  </h2>
                  <p className="text-sm text-[#C9B096] mt-0.5">
                    Gestión de calendario, solicitudes en línea y reservas
                    confirmadas
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex rounded-xl bg-[#24170E] border border-[#3D2817] p-1 text-xs font-semibold">
                    <button
                      onClick={() => setVistaReservas("calendario")}
                      className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                        vistaReservas === "calendario"
                          ? "bg-[#E0A526] text-[#1E140C]"
                          : "text-[#C9B096] hover:text-white"
                      }`}
                    >
                      Por Calendario (Excel)
                    </button>
                    <button
                      onClick={() => setVistaReservas("lista")}
                      className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                        vistaReservas === "lista"
                          ? "bg-[#E0A526] text-[#1E140C]"
                          : "text-[#C9B096] hover:text-white"
                      }`}
                    >
                      Por Lista
                    </button>
                    <button
                      onClick={() => setVistaReservas("solicitudes")}
                      className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                        vistaReservas === "solicitudes"
                          ? "bg-[#E0A526] text-[#1E140C]"
                          : "text-[#C9B096] hover:text-white"
                      }`}
                    >
                      <span>Solicitudes Web</span>
                      {solicitudesPendientes > 0 && (
                        <span
                          className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                            vistaReservas === "solicitudes"
                              ? "bg-[#1E140C] text-[#E0A526]"
                              : "bg-[#E0A526] text-[#1E140C]"
                          }`}
                        >
                          {solicitudesPendientes}
                        </span>
                      )}
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      if (reservas.length === 0) {
                        mostrarNotificacion(
                          "No hay reservas registradas para modificar.",
                        );
                        return;
                      }
                      const r = reservas[0];
                      setReservaAEditar(r);
                      setFormResHuesped(r.huespedNombre);
                      setFormResDoc(r.documento || "");
                      setFormResTel(r.contacto || "");
                      setFormResAmbiente(r.ambienteCodigo);
                      setFormResEntrada(r.fechaEntrada);
                      setFormResSalida(r.fechaSalida);
                      setFormResPago(r.estadoPago);
                      setFormResTotal(r.montoTotal || 300);
                    }}
                    className="px-4 py-2 rounded-xl bg-[#2D1E12] hover:bg-[#3D2817] border border-[#5A3418] text-[#E0A526] font-bold text-xs shadow flex items-center gap-1.5 cursor-pointer"
                  >
                    <span> Modificar Reserva</span>
                  </button>

                  <button
                    onClick={() => {
                      setReservaHuesped("");
                      setReservaDoc("");
                      setReservaTel("");
                      const primeraLibre = ambientes.find(
                        (a) =>
                          !estaAmbienteOcupadoEnFechas(
                            a,
                            reservaEntrada,
                            reservaSalida,
                          ),
                      );
                      if (primeraLibre) {
                        setReservaAmbiente(
                          primeraLibre.nombre || primeraLibre.codigo,
                        );
                        setReservaAmbienteId(primeraLibre.id);
                      }
                      setShowNuevaReservaModal(true);
                    }}
                    className="px-4 py-2 rounded-xl bg-[#E0A526] hover:bg-[#F28C38] text-[#1E140C] font-bold text-xs shadow cursor-pointer"
                  >
                    + Nueva reserva
                  </button>
                </div>
              </div>

              {/* CALENDARIO TIPO EXCEL */}
              {vistaReservas === "calendario" && (
                <div className="rounded-2xl border border-[#3D2817] bg-[#24170E] p-4 shadow-xl space-y-3">
                  {/* BARRA SUPERIOR: < Anterior, Hoy, Siguiente > y Píldoras de Estado */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#3D2817] pb-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setOffsetDias((prev) => prev - 7)}
                        className="px-3 py-1.5 rounded-lg bg-[#2D1E12] border border-[#5A3418] text-xs font-semibold text-[#F5EBDC] hover:bg-[#3D2817] cursor-pointer"
                      >
                        ‹ Anterior
                      </button>
                      <button
                        onClick={() => setOffsetDias(0)}
                        className="px-3 py-1.5 rounded-lg bg-[#2D1E12] border border-[#5A3418] text-xs font-semibold text-[#F5EBDC] hover:bg-[#3D2817] cursor-pointer"
                      >
                        Hoy
                      </button>
                      <button
                        onClick={() => setOffsetDias((prev) => prev + 7)}
                        className="px-3 py-1.5 rounded-lg bg-[#2D1E12] border border-[#5A3418] text-xs font-semibold text-[#F5EBDC] hover:bg-[#3D2817] cursor-pointer"
                      >
                        Siguiente ›
                      </button>
                      <span className="text-xs text-[#E0A526] font-bold ml-2">
                        {mesVisible}
                      </span>
                    </div>

                    {/* Leyenda de Píldoras */}
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-0.5 rounded-full text-[11px] font-semibold border border-[#96690F] text-[#F0C14B] bg-[#96690F]/20">
                        Pendiente
                      </span>
                      <span className="px-3 py-0.5 rounded-full text-[11px] font-semibold border border-[#2F7D4F] text-[#5FD08E] bg-[#2F7D4F]/20">
                        Confirmada
                      </span>
                      <span className="px-3 py-0.5 rounded-full text-[11px] font-semibold border border-[#C2570C] text-[#F28C38] bg-[#C2570C]/20">
                        En curso
                      </span>
                      <span className="px-3 py-0.5 rounded-full text-[11px] font-semibold border border-[#5A3418] text-[#C9B096] bg-[#2D1E12]">
                        Finalizada
                      </span>
                    </div>
                  </div>

                  {/* TABLA DE EXCEL */}
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-xs text-left">
                      <thead>
                        <tr className="border-b border-[#3D2817] bg-[#1E140C]">
                          <th className="p-3 text-[#C9B096] min-w-[140px] sticky left-0 bg-[#1E140C] z-10 font-bold">
                            Ambiente
                          </th>
                          {diasVentana.map((d, idx) => (
                            <th
                              key={idx}
                              className={`p-2 text-center min-w-[42px] border-l border-[#3D2817]/40 ${d.esHoy ? "bg-[#E0A526]/10 text-[#E0A526] font-bold" : "text-[#C9B096]"}`}
                            >
                              <div className="text-xs font-bold">{d.num}</div>
                              <div className="text-[10px] opacity-75">
                                {d.dia}
                              </div>
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {ambientes.map((a) => {
                          const nombreLimpio =
                            a.nombre || `${a.codigo} ${a.tipo}`;
                          return (
                            <tr
                              key={a.id}
                              className="border-b border-[#3D2817]/40 hover:bg-[#2D1E12]/40"
                            >
                              <td className="p-2.5 font-medium text-[#F5EBDC] sticky left-0 bg-[#24170E] z-10 text-[11px]">
                                {nombreLimpio}
                              </td>

                              {diasVentana.map((d, idx) => {
                                // Buscar reserva vinculando por ID único, nombre o código
                                const res = reservas.find(
                                  (r) =>
                                    (r.ambienteId === a.id ||
                                      r.ambienteCodigo === a.codigo ||
                                      r.ambienteCodigo === nombreLimpio ||
                                      (a.nombre &&
                                        r.ambienteCodigo &&
                                        a.nombre
                                          .toLowerCase()
                                          .includes(
                                            r.ambienteCodigo.toLowerCase(),
                                          )) ||
                                      (r.ambienteCodigo &&
                                        a.codigo &&
                                        r.ambienteCodigo
                                          .toLowerCase()
                                          .includes(a.codigo.toLowerCase()))) &&
                                    d.fecha >= r.fechaEntrada &&
                                    d.fecha <= r.fechaSalida,
                                );

                                const esSeleccionada =
                                  celdaInicio &&
                                  celdaInicio.room === nombreLimpio &&
                                  celdaInicio.fecha === d.fecha;

                                let celdaClase =
                                  "border-l border-[#3D2817]/40 p-1 text-center cursor-pointer transition-colors";
                                let contenido = null;

                                if (res) {
                                  const primerNombre = res.huespedNombre
                                    ? res.huespedNombre.split(" ")[0]
                                    : "Ocup";
                                  if (
                                    res.estado === "confirmada" ||
                                    res.estadoPago === "confirmada"
                                  ) {
                                    celdaClase +=
                                      " bg-[#2F7D4F]/30 text-[#5FD08E] border border-[#2F7D4F]";
                                    contenido = (
                                      <span className="text-[9px] font-bold truncate block">
                                        {primerNombre}
                                      </span>
                                    );
                                  } else if (res.estado === "en_curso") {
                                    celdaClase +=
                                      " bg-[#C2570C]/30 text-[#F28C38] border border-[#C2570C]";
                                    contenido = (
                                      <span className="text-[9px] font-bold truncate block">
                                        {primerNombre}
                                      </span>
                                    );
                                  } else {
                                    celdaClase +=
                                      " bg-[#96690F]/30 text-[#F0C14B] border border-[#96690F]";
                                    contenido = (
                                      <span className="text-[9px] font-bold truncate block">
                                        {primerNombre}
                                      </span>
                                    );
                                  }
                                } else if (esSeleccionada) {
                                  celdaClase +=
                                    " bg-[#E0A526]/40 border-2 border-[#E0A526]";
                                } else {
                                  celdaClase += " hover:bg-[#3D2817]/60";
                                }

                                return (
                                  <td
                                    key={idx}
                                    onClick={() => {
                                      if (res) {
                                        setReservaAEditar(res);
                                        setFormResHuesped(res.huespedNombre);
                                        setFormResDoc(res.documento || "");
                                        setFormResTel(res.contacto || "");
                                        setFormResAmbiente(res.ambienteCodigo);
                                        setFormResEntrada(res.fechaEntrada);
                                        setFormResSalida(res.fechaSalida);
                                        setFormResPago(res.estadoPago);
                                        setFormResTotal(res.montoTotal || 300);
                                      } else {
                                        handleCeldaClick(nombreLimpio, d.fecha);
                                      }
                                    }}
                                    className={celdaClase}
                                    style={{ height: "32px" }}
                                    title={
                                      res
                                        ? `Click para gestionar reserva de ${res.huespedNombre}`
                                        : `${nombreLimpio} — ${d.fecha}`
                                    }
                                  >
                                    {contenido}
                                  </td>
                                );
                              })}
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* VISTA 3.2: POR LISTA */}
              {vistaReservas === "lista" && (
                <div className="rounded-2xl border border-[#3D2817] bg-[#24170E] overflow-x-auto shadow-xl">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#3D2817] bg-[#1E140C] text-[#C9B096]">
                        <th className="p-3.5 font-semibold">Huésped</th>
                        <th className="p-3.5 font-semibold">Ambiente</th>
                        <th className="p-3.5 font-semibold">Fecha Entrada</th>
                        <th className="p-3.5 font-semibold">Fecha Salida</th>
                        <th className="p-3.5 font-semibold">Monto (Bs)</th>
                        <th className="p-3.5 font-semibold">Estado de Pago</th>
                        <th className="p-3.5 font-semibold text-right">
                          Acciones
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {reservas.length === 0 ? (
                        <tr>
                          <td
                            colSpan={7}
                            className="p-4 text-center text-[#C9B096]"
                          >
                            No hay reservas registradas en la base de datos.
                          </td>
                        </tr>
                      ) : (
                        reservas.map((r) => (
                          <tr
                            key={r.id}
                            className="border-b border-[#3D2817] hover:bg-[#2D1E12]/50"
                          >
                            <td className="p-3.5 font-medium text-white">
                              {r.huespedNombre}
                            </td>
                            <td className="p-3.5 text-[#F5EBDC]">
                              {r.ambienteCodigo}
                            </td>
                            <td className="p-3.5 text-[#C9B096]">
                              {r.fechaEntrada}
                            </td>
                            <td className="p-3.5 text-[#C9B096]">
                              {r.fechaSalida}
                            </td>
                            <td className="p-3.5 text-[#E0A526] font-bold">
                              Bs {r.montoTotal || 300}
                            </td>
                            <td className="p-3.5">
                              <span
                                className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                                  r.estadoPago === "confirmada"
                                    ? "bg-[#2F7D4F]/20 text-[#5FD08E] border-[#2F7D4F]"
                                    : "bg-[#96690F]/20 text-[#F0C14B] border-[#96690F]"
                                }`}
                              >
                                {r.estadoPago === "confirmada"
                                  ? "Pagada"
                                  : "Pendiente"}
                              </span>
                            </td>
                            <td className="p-3.5 text-right space-x-1.5 whitespace-nowrap">
                              <button
                                onClick={async () => {
                                  if (
                                    confirm(
                                      `¿Eliminar la reserva de ${r.huespedNombre} en ${r.ambienteCodigo}?`,
                                    )
                                  ) {
                                    setReservas(
                                      reservas.filter((x) => x.id !== r.id),
                                    );
                                    mostrarNotificacion(
                                      "Reserva eliminada con éxito.",
                                    );
                                    try {
                                      await supabase
                                        .from("reservas")
                                        .delete()
                                        .eq("id", r.id);
                                    } catch (e) {
                                      console.warn(e);
                                    }
                                  }
                                }}
                                className="px-2.5 py-1 rounded-lg bg-[#2D1E12] border border-[#5A3418] hover:bg-rose-950/40 text-rose-400 font-semibold text-[11px] cursor-pointer"
                              >
                                ✕ Eliminar
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              )}

              {/* VISTA 3.3: SOLICITUDES EN LÍNEA DE CLIENTES (WEB) */}
              {vistaReservas === "solicitudes" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-[#C9B096]">
                      Solicitudes de reserva recibidas en tiempo real desde la
                      página web pública de Hotel Asiri.
                    </p>
                    <span className="text-xs text-[#E0A526] font-semibold">
                      {solicitudesPendientes} pendiente
                      {solicitudesPendientes !== 1 ? "s" : ""}
                    </span>
                  </div>

                  <div className="rounded-2xl border border-[#3D2817] bg-[#24170E] overflow-x-auto shadow-xl">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-[#3D2817] bg-[#1E140C] text-[#C9B096]">
                          <th className="p-3.5 font-semibold">
                            Cliente / Huésped
                          </th>
                          <th className="p-3.5 font-semibold">Contacto</th>
                          <th className="p-3.5 font-semibold">Habitación</th>
                          <th className="p-3.5 font-semibold">Fechas</th>
                          <th className="p-3.5 font-semibold">Personas</th>
                          <th className="p-3.5 font-semibold">Estado</th>
                          <th className="p-3.5 font-semibold text-right">
                            Acciones
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {solicitudes.length === 0 ? (
                          <tr>
                            <td
                              colSpan={7}
                              className="p-8 text-center text-[#C9B096]"
                            >
                              No hay solicitudes de reserva web registradas
                              todavía.
                            </td>
                          </tr>
                        ) : (
                          solicitudes.map((s) => (
                            <tr
                              key={s.id}
                              className="border-b border-[#3D2817]/60 hover:bg-[#2D1E12]/50"
                            >
                              <td className="p-3.5">
                                <div className="font-bold text-white">
                                  {s.nombre}
                                </div>
                                {s.email && (
                                  <div className="text-[11px] text-[#C9B096]">
                                    {s.email}
                                  </div>
                                )}
                              </td>
                              <td className="p-3.5 text-[#F5EBDC] font-mono">
                                {s.telefono}
                              </td>
                              <td className="p-3.5">
                                <span className="font-semibold text-[#E0A526]">
                                  {s.ambienteCodigo}
                                </span>
                              </td>
                              <td className="p-3.5 text-[#C9B096]">
                                <div>
                                  {s.fechaEntrada}{" "}
                                  <span className="text-[#E0A526]">→</span>{" "}
                                  {s.fechaSalida}
                                </div>
                              </td>
                              <td className="p-3.5 text-[#F5EBDC]">
                                {s.personas} pers.
                              </td>
                              <td className="p-3.5">
                                <span
                                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                                    s.estado === "confirmada"
                                      ? "bg-[#2F7D4F]/20 text-[#5FD08E] border-[#2F7D4F]"
                                      : s.estado === "rechazada"
                                        ? "bg-[#C2570C]/20 text-[#F28C38] border-[#C2570C]"
                                        : "bg-[#96690F]/20 text-[#F0C14B] border-[#96690F] animate-pulse"
                                  }`}
                                >
                                  {s.estado.toUpperCase()}
                                </span>
                              </td>
                              <td className="p-3.5 text-right space-x-2">
                                {s.estado === "pendiente" ? (
                                  <>
                                    <button
                                      onClick={() => handleAprobarSolicitud(s)}
                                      className="px-3 py-1.5 rounded-lg bg-[#2F7D4F] hover:bg-[#3FA066] text-white text-xs font-bold transition-all shadow cursor-pointer"
                                      title="Aprobar y registrar en el calendario"
                                    >
                                      ✓ Aprobar
                                    </button>
                                    <button
                                      onClick={() =>
                                        handleRechazarSolicitud(s.id)
                                      }
                                      className="px-3 py-1.5 rounded-lg bg-[#2D1E12] hover:bg-[#3D2817] text-[#C9B096] hover:text-white text-xs font-semibold border border-[#5A3418] cursor-pointer"
                                      title="Rechazar solicitud"
                                    >
                                      ✕ Rechazar
                                    </button>
                                  </>
                                ) : (
                                  <span className="text-[11px] text-[#C9B096] italic">
                                    Procesada
                                  </span>
                                )}
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* VISTA 4: REGISTRO DE ESTADÍAS (CHECK-IN / CHECK-OUT) */}
          {seccionActiva === "checkin_out" &&
            (() => {
              const hoyEst = new Date().toISOString().split("T")[0];
              const qEst = busquedaEstadias.toLowerCase().trim();

              const llegadasFiltradas = llegadasPendientes.filter((item) => {
                const coincideBusq =
                  !qEst ||
                  item.huespedNombre.toLowerCase().includes(qEst) ||
                  item.ambienteCodigo.toLowerCase().includes(qEst) ||
                  (item.documento &&
                    item.documento.toLowerCase().includes(qEst));
                const coincideFecha =
                  !filtroFechaEstadias ||
                  item.fechaEntrada === filtroFechaEstadias ||
                  (item.fechaEntrada <= filtroFechaEstadias &&
                    item.fechaSalida >= filtroFechaEstadias);
                return coincideBusq && coincideFecha;
              });

              const alojadosFiltrados = estadias.filter((e) => {
                if (e.estado !== "en_curso") return false;
                const coincideBusq =
                  !qEst ||
                  e.huespedNombre.toLowerCase().includes(qEst) ||
                  e.ambienteCodigo.toLowerCase().includes(qEst) ||
                  (e.documento && e.documento.toLowerCase().includes(qEst));
                const coincideFecha =
                  !filtroFechaEstadias ||
                  (e.fechaEntrada <= filtroFechaEstadias &&
                    e.fechaSalida >= filtroFechaEstadias);
                return coincideBusq && coincideFecha;
              });

              const salidasPendientes = estadias.filter((e) => {
                if (e.estado !== "en_curso") return false;
                const coincideBusq =
                  !qEst ||
                  e.huespedNombre.toLowerCase().includes(qEst) ||
                  e.ambienteCodigo.toLowerCase().includes(qEst) ||
                  (e.documento && e.documento.toLowerCase().includes(qEst));
                if (!coincideBusq) return false;
                if (filtroFechaEstadias) {
                  return e.fechaSalida === filtroFechaEstadias;
                }
                return e.fechaSalida <= hoyEst;
              });

              return (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h2 className="font-['Young_Serif',serif] text-3xl text-[#F5EBDC]">
                        Registro de estadías
                      </h2>
                      <p className="text-sm text-[#C9B096] mt-0.5">
                        Control de entradas (8:30 a 12:00), ingresos directos y
                        salidas (hasta 11:00)
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        const hoyD = new Date().toISOString().split("T")[0];
                        const manD = new Date(Date.now() + 86400000)
                          .toISOString()
                          .split("T")[0];
                        const libres = ambientes.filter(
                          (a) =>
                            a.estado === "disponible" &&
                            !estaAmbienteOcupadoEnFechas(a, hoyD, manD),
                        );
                        const primera = libres[0] || ambientes[0];
                        setEstDirectaAmbienteId(primera?.id || "");
                        setEstDirectaHuesped("");
                        setEstDirectaDoc("");
                        setEstDirectaTel("");
                        setEstDirectaEntrada(hoyD);
                        setEstDirectaSalida(manD);
                        setEstDirectaPersonas(1);
                        setEstDirectaFotocopia(true);
                        setEstDirectaPago("pendiente");
                        setEstDirectaComprobante("");
                        setEstDirectaMonto(String(primera?.tarifa_base || 300));
                        setShowNuevaEstadiaModal(true);
                      }}
                      className="px-4 py-2.5 rounded-xl bg-[#E0A526] hover:bg-[#F28C38] text-[#1E140C] font-bold text-xs shadow cursor-pointer"
                    >
                      + Nueva estadía directa
                    </button>
                  </div>

                  {/* Barra de búsqueda y filtro por fecha */}
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="relative w-full sm:w-80">
                      <IconSearch className="w-4 h-4 text-[#C9B096] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={busquedaEstadias}
                        onChange={(e) => setBusquedaEstadias(e.target.value)}
                        placeholder="Buscar por huésped, habitación o CI..."
                        className="w-full bg-[#24170E] border border-[#3D2817] focus:border-[#E0A526] rounded-xl pl-9 pr-7 py-2 text-xs text-white outline-none placeholder-[#C9B096]/60"
                      />
                      {busquedaEstadias && (
                        <button
                          onClick={() => setBusquedaEstadias("")}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#C9B096] hover:text-white cursor-pointer"
                        >
                          ✕
                        </button>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs text-[#C9B096]">
                        Filtrar fecha:
                      </span>
                      <input
                        type="date"
                        value={filtroFechaEstadias}
                        onChange={(e) => setFiltroFechaEstadias(e.target.value)}
                        className="bg-[#24170E] border border-[#3D2817] focus:border-[#E0A526] rounded-xl px-3 py-2 text-xs text-white outline-none"
                      />
                      <button
                        onClick={() => setFiltroFechaEstadias(hoyEst)}
                        className={`px-3 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                          filtroFechaEstadias === hoyEst
                            ? "bg-[#E0A526] text-[#1E140C] border-[#E0A526]"
                            : "bg-[#24170E] text-[#C9B096] border-[#3D2817] hover:text-white"
                        }`}
                      >
                        Hoy
                      </button>
                      {filtroFechaEstadias && (
                        <button
                          onClick={() => setFiltroFechaEstadias("")}
                          className="px-3 py-2 rounded-xl bg-[#2D1E12] text-xs font-semibold text-[#C9B096] hover:text-white border border-[#5A3418] cursor-pointer"
                        >
                          Ver todas
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                    {/* LLEGADAS PENDIENTES */}
                    <div className="rounded-2xl border border-[#3D2817] bg-[#24170E] p-5 space-y-3.5 shadow-xl">
                      <div className="border-b border-[#3D2817] pb-3 flex items-center justify-between">
                        <h3 className="font-['Young_Serif',serif] text-lg text-[#F5EBDC]">
                          Llegadas pendientes
                        </h3>
                        <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#E0A526]/20 text-[#E0A526] border border-[#E0A526]/40 font-bold">
                          {llegadasFiltradas.length}
                        </span>
                      </div>

                      {llegadasFiltradas.length === 0 ? (
                        <p className="text-xs text-[#C9B096]">
                          No hay check-ins pendientes para este filtro.
                        </p>
                      ) : (
                        llegadasFiltradas.map((item, idx) => (
                          <div
                            key={item.id || idx}
                            className="p-3.5 rounded-xl bg-[#2D1E12] border border-[#3D2817] hover:border-[#E0A526]/60 transition-all space-y-2.5"
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <p className="font-bold text-[#F5EBDC] text-sm">
                                  {item.huespedNombre}
                                </p>
                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#E0A526]/20 text-[#E0A526] font-semibold border border-[#E0A526]/30">
                                  {item.ambienteCodigo}
                                </span>
                              </div>
                              <p className="text-xs text-[#C9B096] mt-0.5">
                                {item.fechaEntrada} al {item.fechaSalida}
                                {item.documento
                                  ? ` · CI: ${item.documento}`
                                  : ""}
                              </p>
                              <span className="text-[11px] text-[#F0C14B] font-medium block mt-1">
                                {item.saldoPendiente > 0
                                  ? `Saldo por cobrar: Bs ${item.saldoPendiente}`
                                  : "Reserva pagada · Lista para Check-in"}
                              </span>
                            </div>
                            <button
                              onClick={() => {
                                setShowCheckInModal(item);
                                setFormCheckInDoc(item.documento || "");
                                setFormCheckInFotocopia(true);
                                setFormCheckInObs("");
                                setFormCheckInPago("pendiente");
                                setFormCheckInComprobante("");
                              }}
                              className="w-full py-2 rounded-xl bg-[#E0A526] hover:bg-[#F28C38] text-[#1E140C] font-bold text-xs shadow cursor-pointer"
                            >
                              Check-in →
                            </button>
                          </div>
                        ))
                      )}
                    </div>

                    {/* HUÉSPEDES ALOJADOS */}
                    <div className="rounded-2xl border border-[#3D2817] bg-[#24170E] p-5 space-y-3.5 shadow-xl">
                      <div className="border-b border-[#3D2817] pb-3 flex items-center justify-between">
                        <h3 className="font-['Young_Serif',serif] text-lg text-[#F5EBDC]">
                          Huéspedes alojados
                        </h3>
                        <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#5FD08E]/20 text-[#5FD08E] border border-[#5FD08E]/40 font-bold">
                          {alojadosFiltrados.length}
                        </span>
                      </div>

                      {alojadosFiltrados.length === 0 ? (
                        <p className="text-xs text-[#C9B096]">
                          No hay huéspedes alojados con este filtro.
                        </p>
                      ) : (
                        alojadosFiltrados.map((e) => {
                          const pagada = estaEstadiaPagada(e);
                          return (
                            <div
                              key={e.id}
                              className="p-3.5 rounded-xl bg-[#2D1E12] border border-[#3D2817] space-y-2.5"
                            >
                              <div>
                                <div className="flex items-center justify-between gap-2">
                                  <p className="font-bold text-[#F5EBDC] text-sm">
                                    {e.huespedNombre}
                                  </p>
                                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#5FD08E]/20 text-[#5FD08E] font-semibold border border-[#5FD08E]/30">
                                    {e.ambienteCodigo}
                                  </span>
                                </div>
                                <p className="text-xs text-[#C9B096] mt-0.5">
                                  {e.fechaEntrada} al {e.fechaSalida}
                                </p>
                                <span
                                  className={`text-[11px] font-semibold block mt-1 ${
                                    pagada ? "text-[#5FD08E]" : "text-[#F28C38]"
                                  }`}
                                >
                                  {pagada
                                    ? "✓ Estadía pagada"
                                    : `Pago pendiente (Bs ${e.saldoPendiente})`}
                                </span>
                              </div>
                              <button
                                onClick={() => {
                                  setShowCheckOutWarning(e);
                                  setFormCheckOutLlave(true);
                                  setFormCheckOutHabitacionOk(true);
                                  setCheckoutErrorPago(false);
                                  setMostrarPagoEnCheckout(false);
                                  setFormCheckoutMetodo("Efectivo");
                                  setFormCheckoutComprobante("");
                                  setFormCheckoutMonto(
                                    String(
                                      e.saldoPendiente > 0
                                        ? e.saldoPendiente
                                        : encontrarReservaDeEstadia(e)
                                            ?.montoTotal || 300,
                                    ),
                                  );
                                }}
                                className="w-full py-2 rounded-xl bg-[#3D2817] hover:bg-[#C2570C] text-[#F5EBDC] font-bold text-xs border border-[#5A3418] cursor-pointer"
                              >
                                Check-out →
                              </button>
                            </div>
                          );
                        })
                      )}
                    </div>

                    {/* SALIDAS PENDIENTES */}
                    <div className="rounded-2xl border border-[#3D2817] bg-[#24170E] p-5 space-y-3.5 shadow-xl">
                      <div className="border-b border-[#3D2817] pb-3 flex items-center justify-between">
                        <h3 className="font-['Young_Serif',serif] text-lg text-[#F5EBDC]">
                          Salidas pendientes
                        </h3>
                        <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#C2570C]/20 text-[#F28C38] border border-[#C2570C]/40 font-bold">
                          {salidasPendientes.length}
                        </span>
                      </div>

                      {salidasPendientes.length === 0 ? (
                        <p className="text-xs text-[#C9B096]">
                          No hay salidas programadas pendientes para{" "}
                          {filtroFechaEstadias || "hoy"}.
                        </p>
                      ) : (
                        salidasPendientes.map((e) => {
                          const pagada = estaEstadiaPagada(e);
                          const vencida = e.fechaSalida < hoyEst;
                          return (
                            <div
                              key={e.id}
                              className="p-3.5 rounded-xl bg-[#2D1E12] border border-[#C2570C]/50 space-y-2.5"
                            >
                              <div>
                                <div className="flex items-center justify-between gap-2">
                                  <p className="font-bold text-[#F5EBDC] text-sm">
                                    {e.huespedNombre}
                                  </p>
                                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#C2570C]/25 text-[#F28C38] font-bold border border-[#C2570C]/40">
                                    {vencida ? "Salida vencida" : "Salida hoy"}
                                  </span>
                                </div>
                                <p className="text-xs text-[#E0A526] font-semibold mt-0.5">
                                  {e.ambienteCodigo} · Salida: {e.fechaSalida}
                                </p>
                                <span
                                  className={`text-[11px] font-semibold block mt-1 ${
                                    pagada ? "text-[#5FD08E]" : "text-rose-400"
                                  }`}
                                >
                                  {pagada
                                    ? "✓ Pago verificado en sistema"
                                    : `Requiere cobro antes de salir (Bs ${e.saldoPendiente})`}
                                </span>
                              </div>
                              <button
                                onClick={() => {
                                  setShowCheckOutWarning(e);
                                  setFormCheckOutLlave(true);
                                  setFormCheckOutHabitacionOk(true);
                                  setCheckoutErrorPago(false);
                                  setMostrarPagoEnCheckout(false);
                                  setFormCheckoutMetodo("Efectivo");
                                  setFormCheckoutComprobante("");
                                  setFormCheckoutMonto(
                                    String(
                                      e.saldoPendiente > 0
                                        ? e.saldoPendiente
                                        : encontrarReservaDeEstadia(e)
                                            ?.montoTotal || 300,
                                    ),
                                  );
                                }}
                                className="w-full py-2 rounded-xl bg-[#C2570C] hover:bg-[#E0A526] hover:text-[#1E140C] text-white font-bold text-xs shadow cursor-pointer"
                              >
                                Procesar Check-out →
                              </button>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                </div>
              );
            })()}

          {/* VISTA 5: HUÉSPEDES (CRUD COMPLETO CON HISTORIAL) */}
          {seccionActiva === "huespedes" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-['Young_Serif',serif] text-3xl text-[#F5EBDC]">
                    Gestión de huéspedes
                  </h2>
                  <p className="text-sm text-[#C9B096] mt-0.5">
                    Directorio de huéspedes, códigos HU- y control de fotocopias
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    onClick={() => {
                      if (huespedes.length === 0) {
                        mostrarNotificacion(
                          "No hay huéspedes registrados para modificar.",
                        );
                        return;
                      }
                      const h = huespedes[0];
                      setHuespedAEditar(h);
                      setFormHuespedNombre(h.nombre);
                      setFormHuespedDoc(h.documento);
                      setFormHuespedEmail(h.email || "");
                      setFormHuespedContacto(h.contacto);
                      setFormHuespedFotocopia(h.fotocopiaRecibida);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-[#2D1E12] hover:bg-[#3D2817] border border-[#5A3418] text-[#E0A526] font-bold text-xs shadow flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Modificar Huésped</span>
                  </button>

                  <button
                    onClick={() => {
                      setFormHuespedNombre("");
                      setFormHuespedDoc("");
                      setFormHuespedContacto("");
                      setFormHuespedEmail("");
                      setFormHuespedFotocopia(false);
                      setShowNuevoHuespedModal(true);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-[#E0A526] hover:bg-[#F28C38] text-[#1E140C] font-bold text-xs shadow flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>+ Nuevo Huésped</span>
                  </button>
                </div>
              </div>

              {/* Barra de búsqueda de huéspedes */}
              <div>
                <input
                  type="text"
                  value={busquedaHuespedes}
                  onChange={(e) => setBusquedaHuespedes(e.target.value)}
                  placeholder="Buscar huésped por nombre, carnet (CI), código HU- o correo..."
                  className="bg-[#24170E] border border-[#3D2817] rounded-xl px-4 py-2.5 text-xs text-white placeholder-[#8C705F] outline-none focus:border-[#E0A526] w-full sm:w-96"
                />
              </div>

              <div className="rounded-2xl border border-[#3D2817] bg-[#24170E] overflow-x-auto shadow-xl">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#3D2817] bg-[#1E140C] text-[#C9B096]">
                      <th className="p-3.5 font-semibold">Perfil</th>
                      <th className="p-3.5 font-semibold">Nombre Completo</th>
                      <th className="p-3.5 font-semibold">Documento (CI)</th>
                      <th className="p-3.5 font-semibold">
                        Correo Electrónico
                      </th>
                      <th className="p-3.5 font-semibold">
                        Teléfono / WhatsApp
                      </th>
                      <th className="p-3.5 font-semibold">Estadías</th>
                      <th className="p-3.5 font-semibold">Estadía Activa</th>
                      <th className="p-3.5 font-semibold">Fotocopia Carnet</th>
                      <th className="p-3.5 font-semibold text-right">
                        Acciones
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {huespedes
                      .filter((h) => {
                        const q = busquedaHuespedes.trim().toLowerCase();
                        if (!q) return true;
                        return (
                          h.nombre.toLowerCase().includes(q) ||
                          h.documento.toLowerCase().includes(q) ||
                          h.codigo.toLowerCase().includes(q) ||
                          (h.email && h.email.toLowerCase().includes(q)) ||
                          (h.contacto && h.contacto.toLowerCase().includes(q))
                        );
                      })
                      .map((h) => {
                        const totalVisitas = estadias.filter(
                          (e) =>
                            (h.nombre &&
                              e.huespedNombre
                                .toLowerCase()
                                .includes(h.nombre.toLowerCase())) ||
                            (h.documento && e.documento === h.documento),
                        ).length;

                        return (
                          <tr
                            key={h.id}
                            className="border-b border-[#3D2817] hover:bg-[#2D1E12]/50"
                          >
                            <td className="p-3.5 font-bold text-[#E0A526]">
                              {h.codigo}
                            </td>
                            <td className="p-3.5 font-medium text-white">
                              {h.nombre}
                            </td>
                            <td className="p-3.5 text-[#F5EBDC]">
                              {h.documento}
                            </td>
                            <td className="p-3.5 text-[#C9B096]">
                              {h.email || "—"}
                            </td>
                            <td className="p-3.5 text-[#C9B096]">
                              {h.contacto}
                            </td>
                            <td className="p-3.5 text-[#F5EBDC]">
                              {totalVisitas}{" "}
                              {totalVisitas === 1 ? "visita" : "visitas"}
                            </td>
                            <td className="p-3.5">
                              {h.codigoEstadiaActiva ? (
                                <span className="px-2 py-0.5 rounded bg-[#E0A526]/20 text-[#E0A526] border border-[#E0A526]/40 font-mono text-[11px] font-bold">
                                  {h.codigoEstadiaActiva}
                                </span>
                              ) : (
                                <span className="text-[#6E5644] text-[11px]">
                                  Sin estadía activa
                                </span>
                              )}
                            </td>
                            <td className="p-3.5">
                              {h.fotocopiaRecibida ? (
                                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#2F7D4F]/20 text-[#5FD08E] border border-[#2F7D4F]">
                                  ✓ Recibida
                                </span>
                              ) : (
                                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#96690F]/20 text-[#F0C14B] border border-[#96690F]">
                                  Pendiente
                                </span>
                              )}
                            </td>
                            <td className="p-3.5 text-right space-x-1.5 whitespace-nowrap">
                              <button
                                onClick={() => setHuespedHistorial(h)}
                                className="px-2.5 py-1 rounded-lg bg-[#2D1E12] border border-[#5A3418] text-[#F5EBDC] hover:bg-[#3D2817] text-[11px] cursor-pointer"
                              >
                                Historial
                              </button>
                              <button
                                onClick={async () => {
                                  if (
                                    confirm(
                                      `¿Estás seguro de que deseas eliminar permanentemente al huésped ${h.nombre}?`,
                                    )
                                  ) {
                                    setHuespedes(
                                      huespedes.filter((x) => x.id !== h.id),
                                    );
                                    mostrarNotificacion(
                                      `Huésped ${h.nombre} eliminado.`,
                                    );
                                    try {
                                      await supabase
                                        .from("huespedes")
                                        .delete()
                                        .eq("id", h.id);
                                    } catch (e) {
                                      console.warn(e);
                                    }
                                  }
                                }}
                                className="px-2 py-1 rounded-lg bg-[#2D1E12] border border-[#5A3418] hover:bg-rose-950/40 text-rose-400 font-semibold text-[11px] cursor-pointer"
                              >
                                ✕ Eliminar
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* VISTA 6: CAJA Y PAGOS */}
          {seccionActiva === "caja" &&
            (() => {
              const hoyCaja = new Date().toISOString().split("T")[0];
              const qCaja = busquedaCaja.toLowerCase().trim();
              const movimientosFiltrados = cajaMovimientos.filter((m) => {
                const coincideFecha =
                  !filtroFechaCaja || m.fecha === filtroFechaCaja;
                const coincideBusq =
                  !qCaja ||
                  m.detalle.toLowerCase().includes(qCaja) ||
                  m.categoria.toLowerCase().includes(qCaja) ||
                  m.metodo.toLowerCase().includes(qCaja) ||
                  m.fecha.includes(qCaja);
                return coincideFecha && coincideBusq;
              });

              const ingresosFiltrados = movimientosFiltrados
                .filter((m) => m.tipo === "ingreso")
                .reduce((acc, m) => acc + m.monto, 0);
              const egresosFiltrados = movimientosFiltrados
                .filter((m) => m.tipo === "egreso")
                .reduce((acc, m) => acc + m.monto, 0);

              return (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h2 className="font-['Young_Serif',serif] text-3xl text-[#F5EBDC]">
                        Control de caja
                      </h2>
                      <p className="text-sm text-[#C9B096] mt-0.5">
                        Control de ingresos, egresos y comprobantes
                        QR/Transferencias
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setShowNuevoEgresoModal(true)}
                        className="px-4 py-2 rounded-xl bg-[#3D2817] hover:bg-[#5A3418] border border-[#5A3418] text-xs font-semibold cursor-pointer"
                      >
                        - Registrar egreso
                      </button>
                      <button
                        onClick={() => setShowNuevoIngresoModal(true)}
                        className="px-4 py-2 rounded-xl bg-[#E0A526] hover:bg-[#F28C38] text-[#1E140C] text-xs font-bold shadow cursor-pointer"
                      >
                        + Registrar ingreso
                      </button>
                      <button
                        onClick={() => setShowCierreCajaModal(true)}
                        className="px-4 py-2 rounded-xl bg-[#2D6F8E] hover:bg-[#2F7D4F] text-white text-xs font-bold cursor-pointer"
                      >
                        Cierre de turno
                      </button>
                    </div>
                  </div>

                  {/* Barra de búsqueda y filtro por fecha */}
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="relative w-full sm:w-80">
                      <IconSearch className="w-4 h-4 text-[#C9B096] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={busquedaCaja}
                        onChange={(e) => setBusquedaCaja(e.target.value)}
                        placeholder="Buscar por habitación (Ej: Habitación 201), detalle o método..."
                        className="w-full bg-[#24170E] border border-[#3D2817] focus:border-[#E0A526] rounded-xl pl-9 pr-7 py-2 text-xs text-white outline-none placeholder-[#C9B096]/60"
                      />
                      {busquedaCaja && (
                        <button
                          onClick={() => setBusquedaCaja("")}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#C9B096] hover:text-white cursor-pointer"
                        >
                          ✕
                        </button>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs text-[#C9B096]">
                        Filtrar fecha:
                      </span>
                      <input
                        type="date"
                        value={filtroFechaCaja}
                        onChange={(e) => setFiltroFechaCaja(e.target.value)}
                        className="bg-[#24170E] border border-[#3D2817] focus:border-[#E0A526] rounded-xl px-3 py-2 text-xs text-white outline-none"
                      />
                      <button
                        onClick={() => setFiltroFechaCaja(hoyCaja)}
                        className={`px-3 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                          filtroFechaCaja === hoyCaja
                            ? "bg-[#E0A526] text-[#1E140C] border-[#E0A526]"
                            : "bg-[#24170E] text-[#C9B096] border-[#3D2817] hover:text-white"
                        }`}
                      >
                        Hoy
                      </button>
                      {filtroFechaCaja && (
                        <button
                          onClick={() => setFiltroFechaCaja("")}
                          className="px-3 py-2 rounded-xl bg-[#2D1E12] text-xs font-semibold text-[#C9B096] hover:text-white border border-[#5A3418] cursor-pointer"
                        >
                          Ver todas
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Métricas */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div className="p-5 rounded-2xl bg-[#24170E] border border-[#3D2817] shadow-xl">
                      <span className="text-xs text-[#C9B096] font-semibold">
                        Ingresos{" "}
                        {filtroFechaCaja ? `(${filtroFechaCaja})` : "(todos)"}
                      </span>
                      <p className="font-['Young_Serif',serif] text-3xl text-[#5FD08E] mt-1">
                        + Bs {ingresosFiltrados.toFixed(2)}
                      </p>
                    </div>
                    <div className="p-5 rounded-2xl bg-[#24170E] border border-[#3D2817] shadow-xl">
                      <span className="text-xs text-[#C9B096] font-semibold">
                        Egresos{" "}
                        {filtroFechaCaja ? `(${filtroFechaCaja})` : "(todos)"}
                      </span>
                      <p className="font-['Young_Serif',serif] text-3xl text-[#F28C38] mt-1">
                        - Bs {egresosFiltrados.toFixed(2)}
                      </p>
                    </div>
                    <div className="p-5 rounded-2xl bg-[#24170E] border border-[#5A3418] shadow-xl">
                      <span className="text-xs text-[#E0A526] font-semibold">
                        Saldo total en caja
                      </span>
                      <p className="font-['Young_Serif',serif] text-3xl text-[#E0A526] mt-1">
                        Bs {saldoCaja.toFixed(2)}
                      </p>
                    </div>
                  </div>

                  {/* Tabla de Movimientos */}
                  <div className="rounded-2xl border border-[#3D2817] bg-[#24170E] overflow-x-auto shadow-xl">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-[#3D2817] bg-[#1E140C] text-[#C9B096]">
                          <th className="p-3.5 font-semibold">Fecha</th>
                          <th className="p-3.5 font-semibold">Tipo</th>
                          <th className="p-3.5 font-semibold">Categoría</th>
                          <th className="p-3.5 font-semibold">
                            Detalle (Habitación / Concepto)
                          </th>
                          <th className="p-3.5 font-semibold">Método</th>
                          <th className="p-3.5 font-semibold text-right">
                            Monto
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {movimientosFiltrados.length === 0 ? (
                          <tr>
                            <td
                              colSpan={6}
                              className="p-4 text-center text-[#C9B096]"
                            >
                              No hay movimientos que coincidan con la búsqueda o
                              fecha.
                            </td>
                          </tr>
                        ) : (
                          movimientosFiltrados.map((m) => (
                            <tr
                              key={m.id}
                              className="border-b border-[#3D2817] hover:bg-[#2D1E12]/50"
                            >
                              <td className="p-3.5 text-[#C9B096]">
                                {m.fecha}
                              </td>
                              <td className="p-3.5">
                                <span
                                  className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                                    m.tipo === "ingreso"
                                      ? "bg-[#2F7D4F]/20 text-[#5FD08E]"
                                      : "bg-[#C2570C]/20 text-[#F28C38]"
                                  }`}
                                >
                                  {m.tipo.toUpperCase()}
                                </span>
                              </td>
                              <td className="p-3.5 font-bold text-white">
                                {m.categoria}
                              </td>
                              <td className="p-3.5 text-[#C9B096]">
                                {m.detalle}
                                {m.estadiaVinculada && (
                                  <span className="ml-2 px-1.5 py-0.5 rounded bg-[#E0A526]/15 text-[#E0A526] text-[10px] font-semibold">
                                    Vinculada
                                  </span>
                                )}
                              </td>
                              <td className="p-3.5 text-white">
                                {m.metodo}
                                {m.comprobanteUrl && (
                                  <a
                                    href={m.comprobanteUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="ml-2 text-[10px] text-[#E0A526] underline"
                                  >
                                    Ver QR
                                  </a>
                                )}
                              </td>
                              <td
                                className={`p-3.5 text-right font-bold text-sm ${
                                  m.tipo === "ingreso"
                                    ? "text-[#5FD08E]"
                                    : "text-[#F28C38]"
                                }`}
                              >
                                {m.tipo === "ingreso" ? "+" : "-"} Bs{" "}
                                {m.monto.toFixed(2)}
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })()}

          {/* VISTA 7: GESTIÓN DE LIMPIEZA */}
          {seccionActiva === "limpieza" &&
            (() => {
              const qLimp = busquedaLimpieza.toLowerCase().trim();
              const tareasFiltradas = tareasLimpieza.filter((t) => {
                const coincideEstado = qLimp
                  ? true
                  : filtroLimpiezaEstado === "todas" ||
                    t.estado === filtroLimpiezaEstado;
                const coincideBusq =
                  !qLimp ||
                  t.ambienteCodigo.toLowerCase().includes(qLimp) ||
                  t.responsable.toLowerCase().includes(qLimp) ||
                  t.tarea.toLowerCase().includes(qLimp);
                return coincideEstado && coincideBusq;
              });

              const ambientesCoincidentesLimp = qLimp
                ? ambientes.filter(
                    (a) =>
                      a.codigo.toLowerCase().includes(qLimp) ||
                      a.nombre.toLowerCase().includes(qLimp),
                  )
                : [];

              return (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h2 className="font-['Young_Serif',serif] text-3xl text-[#F5EBDC]">
                        Gestión de limpieza
                      </h2>
                      <p className="text-sm text-[#C9B096] mt-0.5">
                        Control de cuartos en desinfección y estado de limpieza
                      </p>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <button
                        onClick={() => {
                          if (tareasLimpieza.length === 0) {
                            mostrarNotificacion(
                              "No hay tareas de limpieza para modificar.",
                            );
                            return;
                          }
                          const t = tareasLimpieza[0];
                          setTareaLimpiezaAEditar(t);
                          setFormLimpAmbiente(t.ambienteCodigo);
                          setFormLimpDesc(t.tarea);
                          setFormLimpResponsable(t.responsable);
                          setFormLimpEstado(t.estado);
                        }}
                        className="px-4 py-2 rounded-xl bg-[#2D1E12] hover:bg-[#3D2817] border border-[#5A3418] text-[#E0A526] font-bold text-xs shadow cursor-pointer"
                      >
                        Modificar Tarea
                      </button>
                      <button
                        onClick={() => setShowNuevaTareaModal(true)}
                        className="px-4 py-2 rounded-xl bg-[#E0A526] hover:bg-[#F28C38] text-[#1E140C] text-xs font-bold shadow cursor-pointer"
                      >
                        + Nueva tarea
                      </button>
                    </div>
                  </div>

                  {/* Barra de búsqueda y filtro de estado */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="relative w-full sm:w-80">
                      <IconSearch className="w-4 h-4 text-[#C9B096] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={busquedaLimpieza}
                        onChange={(e) => setBusquedaLimpieza(e.target.value)}
                        placeholder="Buscar habitación (Ej: 101, HAB-101) o responsable..."
                        className="w-full bg-[#24170E] border border-[#3D2817] focus:border-[#E0A526] rounded-xl pl-9 pr-7 py-2 text-xs text-white outline-none placeholder-[#C9B096]/60"
                      />
                      {busquedaLimpieza && (
                        <button
                          onClick={() => setBusquedaLimpieza("")}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#C9B096] hover:text-white cursor-pointer"
                        >
                          ✕
                        </button>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {(["todas", "pendiente", "realizada"] as const).map(
                        (est) => (
                          <button
                            key={est}
                            onClick={() => setFiltroLimpiezaEstado(est)}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
                              filtroLimpiezaEstado === est
                                ? "bg-[#E0A526] text-[#1E140C] border-[#E0A526]"
                                : "bg-[#24170E] border-[#3D2817] text-[#C9B096]"
                            }`}
                          >
                            {est === "todas"
                              ? "Todas"
                              : est === "pendiente"
                                ? "Pendientes"
                                : "Ya limpiadas"}
                          </button>
                        ),
                      )}
                    </div>
                  </div>

                  {/* Resumen rápido al buscar una habitación específica */}
                  {qLimp && ambientesCoincidentesLimp.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {ambientesCoincidentesLimp.map((a) => {
                        const tienePendiente = tareasLimpieza.some(
                          (t) =>
                            t.estado === "pendiente" &&
                            (t.ambienteCodigo === a.codigo ||
                              t.ambienteCodigo === a.nombre ||
                              t.ambienteCodigo.includes(a.codigo)),
                        );
                        const enLimpieza =
                          a.estado === "limpieza" || tienePendiente;
                        return (
                          <div
                            key={a.id}
                            className={`p-3.5 rounded-xl border text-xs flex items-center justify-between ${
                              enLimpieza
                                ? "bg-[#2D1E12] border-[#6DB7D9]/50 text-[#F5EBDC]"
                                : "bg-[#193022] border-[#2F7D4F] text-[#5FD08E]"
                            }`}
                          >
                            <div>
                              <p className="font-bold">
                                {a.nombre || a.codigo} ({a.tipo})
                              </p>
                              <p className="text-[11px] opacity-90">
                                {enLimpieza
                                  ? "Pendiente de limpieza / En desinfección"
                                  : "✓ Ya fue limpiada (Lista y disponible)"}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {tareasFiltradas.length === 0 ? (
                    <div className="p-8 rounded-2xl bg-[#24170E] border border-[#3D2817] text-center text-sm text-[#C9B096]">
                      No hay tareas de limpieza registradas con este filtro.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                      {tareasFiltradas.map((t) => {
                        const realizada = t.estado === "realizada";
                        return (
                          <div
                            key={t.id}
                            className={`p-5 rounded-2xl bg-[#24170E] border flex flex-col justify-between space-y-4 shadow-xl ${
                              realizada
                                ? "border-[#2F7D4F]/60"
                                : "border-[#3D2817]"
                            }`}
                          >
                            <div>
                              <div className="flex items-center justify-between mb-2">
                                <span className="font-bold text-[#E0A526] text-base">
                                  {t.ambienteCodigo}
                                </span>
                                <span
                                  className={`px-2 py-0.5 rounded text-[11px] font-semibold border ${
                                    realizada
                                      ? "bg-[#2F7D4F]/20 text-[#5FD08E] border-[#2F7D4F]"
                                      : "bg-[#2D6F8E]/20 text-[#6DB7D9] border-[#2D6F8E]"
                                  }`}
                                >
                                  {realizada
                                    ? "✓ Ya fue limpiada"
                                    : t.origen === "checkout"
                                      ? "Pendiente (Salida)"
                                      : "Pendiente (Manual)"}
                                </span>
                              </div>
                              <p className="text-sm text-[#F5EBDC]">
                                {t.tarea}
                              </p>
                              <p className="text-xs text-[#C9B096] mt-2">
                                Asignado a:{" "}
                                <strong className="text-white">
                                  {t.responsable}
                                </strong>
                              </p>
                            </div>

                            <div className="flex items-center gap-2">
                              {!realizada ? (
                                <button
                                  onClick={() =>
                                    handleLiberarHabitacion(t.ambienteCodigo)
                                  }
                                  className="flex-1 py-2.5 rounded-xl bg-[#2D6F8E] hover:bg-[#2F7D4F] text-white text-xs font-bold transition-all shadow cursor-pointer"
                                >
                                  ✓ Marcar como Lista
                                </button>
                              ) : (
                                <div className="flex-1 py-2 rounded-xl bg-[#193022] text-[#5FD08E] text-xs font-bold text-center border border-[#2F7D4F]/50">
                                  ✓ Limpieza completada
                                </div>
                              )}
                              <button
                                onClick={() => {
                                  setTareaLimpiezaAEditar(t);
                                  setFormLimpAmbiente(t.ambienteCodigo);
                                  setFormLimpDesc(t.tarea);
                                  setFormLimpResponsable(t.responsable);
                                  setFormLimpEstado(t.estado);
                                }}
                                className="px-3 py-2.5 rounded-xl bg-[#2D1E12] hover:bg-[#3D2817] border border-[#5A3418] text-[#E0A526] text-xs font-bold cursor-pointer"
                              >
                                Modificar
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })()}

          {/* VISTA 8: CONTROL DE PERSONAL (USUARIOS) */}
          {seccionActiva === "usuarios" && esAdmin && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-['Young_Serif',serif] text-3xl text-[#F5EBDC]">
                    Control de personal
                  </h2>
                  <p className="text-sm text-[#C9B096] mt-0.5">
                    Altas, bajas y roles del personal del hotel
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    onClick={() => {
                      if (personal.length === 0) {
                        mostrarNotificacion(
                          "No hay personal registrado para modificar.",
                        );
                        return;
                      }
                      const p = personal[0];
                      setUsuarioAEditar(p);
                      setFormUserNombre(p.nombre);
                      setFormUserRol(p.rol);
                      setFormUserActivo(p.activo);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-[#2D1E12] hover:bg-[#3D2817] border border-[#5A3418] text-[#E0A526] font-bold text-xs shadow flex items-center gap-1.5 cursor-pointer"
                  >
                    <span> Modificar Personal</span>
                  </button>

                  <button
                    onClick={() => setShowAddUserModal(true)}
                    className="px-4 py-2.5 rounded-xl bg-[#E0A526] hover:bg-[#F28C38] text-[#1E140C] font-bold text-xs shadow transition-all cursor-pointer"
                  >
                    + Añadir Nuevo Personal
                  </button>
                </div>
              </div>

              <div className="relative w-full sm:w-80 mb-3">
                <IconSearch className="w-4 h-4 text-[#C9B096] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={busquedaUsuarios}
                  onChange={(e) => setBusquedaUsuarios(e.target.value)}
                  placeholder="Buscar usuario por nombre, email, rol..."
                  className="w-full bg-[#1E140C] border border-[#3D2817] focus:border-[#E0A526] rounded-xl pl-9 pr-7 py-2 text-xs text-white outline-none placeholder-[#C9B096]/60 shadow-inner"
                />
                {busquedaUsuarios && (
                  <button
                    onClick={() => setBusquedaUsuarios("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#C9B096] hover:text-white cursor-pointer"
                  >
                    ✕
                  </button>
                )}
              </div>

              <div className="rounded-2xl border border-[#3D2817] bg-[#24170E] overflow-x-auto shadow-xl">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#3D2817] bg-[#1E140C] text-[#C9B096]">
                      <th className="p-3.5 font-semibold">Nombre Completo</th>
                      <th className="p-3.5 font-semibold">
                        Correo Electrónico
                      </th>
                      <th className="p-3.5 font-semibold">Rol Asignado</th>
                      <th className="p-3.5 font-semibold">Estado</th>
                      <th className="p-3.5 font-semibold text-right">
                        Acciones
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {personal
                      .filter((p) => {
                        const q = busquedaUsuarios.toLowerCase().trim();
                        return (
                          !q ||
                          p.nombre.toLowerCase().includes(q) ||
                          p.email.toLowerCase().includes(q) ||
                          p.rol.toLowerCase().includes(q)
                        );
                      })
                      .map((p) => (
                        <tr
                          key={p.id}
                          className="border-b border-[#3D2817] hover:bg-[#2D1E12]/50"
                        >
                          <td className="p-3.5 font-bold text-white">
                            {p.nombre}
                          </td>
                          <td className="p-3.5 text-[#C9B096]">{p.email}</td>
                          <td className="p-3.5">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                                p.rol === "administrador"
                                  ? "bg-[#E0A526]/20 text-[#E0A526] border-[#E0A526]"
                                  : p.rol === "recepcionista"
                                    ? "bg-[#2F7D4F]/20 text-[#5FD08E] border-[#2F7D4F]"
                                    : "bg-[#2D6F8E]/20 text-[#6DB7D9] border-[#2D6F8E]"
                              }`}
                            >
                              {p.rol.toUpperCase()}
                            </span>
                          </td>
                          <td className="p-3.5">
                            {p.activo ? (
                              <span className="text-[#5FD08E] font-semibold">
                                ✓ Activo
                              </span>
                            ) : (
                              <span className="text-[#6E5644]">Inactivo</span>
                            )}
                          </td>
                          <td className="p-3.5 text-right space-x-1.5 whitespace-nowrap">
                            <button
                              onClick={async () => {
                                if (
                                  confirm(
                                    `¿Estás seguro de que deseas eliminar al usuario ${p.nombre}?`,
                                  )
                                ) {
                                  setPersonal(
                                    personal.filter((x) => x.id !== p.id),
                                  );
                                  mostrarNotificacion(
                                    `Usuario ${p.nombre} eliminado.`,
                                  );
                                  try {
                                    await supabase
                                      .from("perfiles")
                                      .delete()
                                      .eq("id", p.id);
                                  } catch (e) {
                                    console.warn(e);
                                  }
                                }
                              }}
                              className="px-2.5 py-1 rounded-lg bg-[#2D1E12] border border-[#5A3418] hover:bg-rose-950/40 text-rose-400 font-semibold text-[11px] cursor-pointer"
                            >
                              ✕ Eliminar
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* VISTA 9: ATENCIÓN AL CLIENTE (CRUD COMPLETO) */}
          {seccionActiva === "atencion" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-['Young_Serif',serif] text-3xl text-[#F5EBDC]">
                    Atención al cliente
                  </h2>
                  <p className="text-sm text-[#C9B096] mt-0.5">
                    Peticiones, requerimientos especiales y quejas de huéspedes
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    onClick={() => {
                      if (tareasAtencion.length === 0) {
                        mostrarNotificacion(
                          "No hay tareas registradas para modificar.",
                        );
                        return;
                      }
                      const t = tareasAtencion[0];
                      setTareaAtencionAEditar(t);
                      setFormAtencionAmbiente(t.ambienteCodigo);
                      setFormAtencionHuesped(t.huespedNombre);
                      setFormAtencionTipo(t.tipo);
                      setFormAtencionDesc(t.descripcion);
                      setFormAtencionPrioridad(t.prioridad);
                      setFormAtencionResponsable(t.responsable);
                      setFormAtencionEstado(t.estado);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-[#2D1E12] hover:bg-[#3D2817] border border-[#5A3418] text-[#E0A526] font-bold text-xs shadow flex items-center gap-1.5 cursor-pointer"
                  >
                    <span> Modificar Tarea</span>
                  </button>

                  <button
                    onClick={() => {
                      setFormAtencionAmbiente(
                        ambientes[0]?.codigo || "HAB-101",
                      );
                      setFormAtencionHuesped("");
                      setFormAtencionTipo("Petición especial");
                      setFormAtencionDesc("");
                      setFormAtencionPrioridad("Normal");
                      setFormAtencionResponsable("Recepción");
                      setFormAtencionEstado("pendiente");
                      setShowNuevaTareaAtencionModal(true);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-[#E0A526] hover:bg-[#F28C38] text-[#1E140C] font-bold text-xs shadow flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>+ Nueva Tarea / Atención</span>
                  </button>
                </div>
              </div>

              {/* Filtros por estado */}
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative w-full sm:w-72">
                  <IconSearch className="w-4 h-4 text-[#C9B096] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={busquedaAtencion}
                    onChange={(e) => setBusquedaAtencion(e.target.value)}
                    placeholder="Buscar tarea, habitación, huésped..."
                    className="w-full bg-[#1E140C] border border-[#3D2817] focus:border-[#E0A526] rounded-xl pl-9 pr-7 py-2 text-xs text-white outline-none placeholder-[#C9B096]/60 shadow-inner"
                  />
                  {busquedaAtencion && (
                    <button
                      onClick={() => setBusquedaAtencion("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#C9B096] hover:text-white cursor-pointer"
                    >
                      ✕
                    </button>
                  )}
                </div>
                <span className="text-xs text-[#C9B096]">Filtrar por:</span>
                {(
                  ["todos", "pendiente", "en_proceso", "resuelta"] as const
                ).map((est) => (
                  <button
                    key={est}
                    onClick={() => setFiltroAtencionEstado(est)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                      filtroAtencionEstado === est
                        ? "bg-[#E0A526] text-[#1E140C] border-[#E0A526]"
                        : "bg-[#24170E] border-[#3D2817] text-[#C9B096]"
                    }`}
                  >
                    {est === "todos"
                      ? "Todas"
                      : est === "pendiente"
                        ? "Pendientes"
                        : est === "en_proceso"
                          ? "En proceso"
                          : "Resueltas"}
                  </button>
                ))}
              </div>

              {/* Tabla de Tareas de Atención */}
              <div className="rounded-2xl border border-[#3D2817] bg-[#24170E] overflow-x-auto shadow-xl">
                {tareasAtencion.filter(
                  (t) =>
                    filtroAtencionEstado === "todos" ||
                    t.estado === filtroAtencionEstado,
                ).length === 0 ? (
                  <div className="p-8 text-center text-sm text-[#C9B096]">
                    No hay tareas ni solicitudes registradas con este filtro.
                  </div>
                ) : (
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#3D2817] bg-[#1E140C] text-[#C9B096]">
                        <th className="p-3.5 font-semibold">Habitación</th>
                        <th className="p-3.5 font-semibold">Huésped</th>
                        <th className="p-3.5 font-semibold">Tipo</th>
                        <th className="p-3.5 font-semibold">
                          Detalle de la solicitud
                        </th>
                        <th className="p-3.5 font-semibold">Prioridad</th>
                        <th className="p-3.5 font-semibold">Responsable</th>
                        <th className="p-3.5 font-semibold">Estado</th>
                        <th className="p-3.5 font-semibold text-right">
                          Acciones
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {tareasAtencion
                        .filter(
                          (t) =>
                            filtroAtencionEstado === "todos" ||
                            t.estado === filtroAtencionEstado,
                        )
                        .map((t) => {
                          const badgePrioridad =
                            t.prioridad === "Urgente"
                              ? "bg-rose-950/60 text-rose-300 border-rose-800"
                              : t.prioridad === "Alta"
                                ? "bg-[#C2570C]/20 text-[#F28C38] border-[#C2570C]"
                                : t.prioridad === "Normal"
                                  ? "bg-[#E0A526]/20 text-[#E0A526] border-[#E0A526]/50"
                                  : "bg-[#2F7D4F]/20 text-[#5FD08E] border-[#2F7D4F]";

                          const badgeEstado =
                            t.estado === "resuelta"
                              ? "bg-[#2F7D4F]/20 text-[#5FD08E] border-[#2F7D4F]"
                              : t.estado === "en_proceso"
                                ? "bg-[#2D6F8E]/20 text-[#6DB7D9] border-[#2D6F8E]"
                                : "bg-[#96690F]/20 text-[#F0C14B] border-[#96690F]";

                          return (
                            <tr
                              key={t.id}
                              className="border-b border-[#3D2817] hover:bg-[#2D1E12]/50"
                            >
                              <td className="p-3.5 font-bold text-[#E0A526]">
                                {t.ambienteCodigo}
                              </td>
                              <td className="p-3.5 font-medium text-white">
                                {t.huespedNombre || "Huésped"}
                              </td>
                              <td className="p-3.5 text-[#C9B096] font-semibold">
                                {t.tipo}
                              </td>
                              <td className="p-3.5 text-[#F5EBDC] max-w-xs">
                                {t.descripcion}
                              </td>
                              <td className="p-3.5">
                                <span
                                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${badgePrioridad}`}
                                >
                                  {t.prioridad}
                                </span>
                              </td>
                              <td className="p-3.5 text-[#C9B096]">
                                {t.responsable || "Recepción"}
                              </td>
                              <td className="p-3.5">
                                <span
                                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${badgeEstado}`}
                                >
                                  {t.estado === "resuelta"
                                    ? "✓ Resuelta"
                                    : t.estado === "en_proceso"
                                      ? "En proceso"
                                      : "Pendiente"}
                                </span>
                              </td>
                              <td className="p-3.5 text-right space-x-1.5 whitespace-nowrap">
                                {t.estado !== "resuelta" && (
                                  <button
                                    onClick={async () => {
                                      setTareasAtencion(
                                        tareasAtencion.map((x) =>
                                          x.id === t.id
                                            ? { ...x, estado: "resuelta" }
                                            : x,
                                        ),
                                      );
                                      mostrarNotificacion(
                                        "Tarea marcada como completa.",
                                      );
                                      try {
                                        await supabase
                                          .from("tareas_atencion")
                                          .update({ estado: "resuelta" })
                                          .eq("id", t.id);
                                      } catch (e) {
                                        console.warn(e);
                                      }
                                    }}
                                    className="px-2.5 py-1 rounded-lg bg-[#2F7D4F] hover:bg-[#3FA066] text-white text-[10px] font-bold cursor-pointer transition-colors shadow-sm"
                                    title="Marcar tarea como completa"
                                  >
                                    ✓ Marcar Completa
                                  </button>
                                )}
                                <button
                                  onClick={async () => {
                                    if (
                                      confirm(
                                        "¿Eliminar esta tarea de atención?",
                                      )
                                    ) {
                                      setTareasAtencion(
                                        tareasAtencion.filter(
                                          (x) => x.id !== t.id,
                                        ),
                                      );
                                      mostrarNotificacion("Tarea eliminada.");
                                      try {
                                        await supabase
                                          .from("tareas_atencion")
                                          .delete()
                                          .eq("id", t.id);
                                      } catch (e) {
                                        console.warn(e);
                                      }
                                    }
                                  }}
                                  className="px-2 py-1 rounded bg-[#2D1E12] border border-[#5A3418] text-rose-400 hover:bg-rose-950/40 text-[10px] font-semibold cursor-pointer"
                                >
                                  ✕
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* FOOTER OFICIAL */}
      <footer className="bg-[#120B06] border-t border-[#3D2817] py-3 text-center text-xs text-[#C9B096]">
        © 2026 Hotel Asiri · Sistema de Gestión Hotelera
      </footer>

      {/* ========================================================
          MODALES DE GESTIÓN CONECTADOS A SUPABASE
         ======================================================== */}

      {/* 1. MODAL REGISTRAR INGRESO (FIEL A LA IMAGEN 2) */}
      {showNuevoIngresoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#24170E] border border-[#5A3418] rounded-3xl p-6 text-[#F5EBDC] space-y-4 shadow-2xl">
            <h3 className="font-['Young_Serif',serif] text-2xl text-[#E0A526]">
              Registrar ingreso
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Fecha *
                </label>
                <input
                  type="date"
                  value={nuevoMovFecha}
                  onChange={(e) => setNuevoMovFecha(e.target.value)}
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Categoría *
                </label>
                <select
                  value={nuevoMovCategoria}
                  onChange={(e) => setNuevoMovCategoria(e.target.value)}
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-[#F5EBDC] outline-none"
                >
                  <option value="Hospedaje">Hospedaje</option>
                  <option value="Coworking">Coworking</option>
                  <option value="Cafetería">Cafetería / Desayuno</option>
                  <option value="Otros">Otros</option>
                </select>
              </div>

              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Reserva / Estadía vinculada
                </label>
                <select
                  value={nuevoMovReservaVinculada}
                  onChange={(e) => {
                    const selId = e.target.value;
                    setNuevoMovReservaVinculada(selId);
                    const res = reservas.find((r) => r.id === selId);
                    if (res) {
                      const ambObj = ambientes.find(
                        (a) =>
                          a.id === res.ambienteId ||
                          a.codigo === res.ambienteCodigo ||
                          a.nombre === res.ambienteCodigo,
                      );
                      const nombreHab = ambObj?.nombre || res.ambienteCodigo;
                      setNuevoMovDetalle(`${nombreHab} - ${res.huespedNombre}`);
                      setNuevoMovMonto(String(res.montoTotal || 300));
                    } else {
                      const est = estadias.find((x) => x.id === selId);
                      if (est) {
                        const ambObj = ambientes.find(
                          (a) =>
                            a.codigo === est.ambienteCodigo ||
                            a.nombre === est.ambienteCodigo,
                        );
                        const nombreHab = ambObj?.nombre || est.ambienteCodigo;
                        setNuevoMovDetalle(
                          `${nombreHab} - ${est.huespedNombre}`,
                        );
                        setNuevoMovMonto(String(est.saldoPendiente || 300));
                      }
                    }
                  }}
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-[#F5EBDC] outline-none"
                >
                  <option value="">— sin vincular —</option>
                  {reservas
                    .filter(
                      (r) =>
                        r.estadoPago === "pendiente" &&
                        (r.estado as string) !== "cancelada",
                    )
                    .map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.ambienteCodigo} — {r.huespedNombre} ({r.fechaEntrada}{" "}
                        al {r.fechaSalida} · Bs {r.montoTotal || 300})
                      </option>
                    ))}
                  {estadias
                    .filter(
                      (e) =>
                        e.estado === "en_curso" &&
                        e.saldoPendiente > 0 &&
                        !reservas.some(
                          (r) =>
                            r.estadoPago === "pendiente" &&
                            r.huespedNombre.toLowerCase() ===
                              e.huespedNombre.toLowerCase(),
                        ),
                    )
                    .map((e) => (
                      <option key={e.id} value={e.id}>
                        {e.ambienteCodigo} — {e.huespedNombre} (Estadía activa ·
                        Bs {e.saldoPendiente})
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Detalle *
                </label>
                <input
                  type="text"
                  value={nuevoMovDetalle}
                  onChange={(e) => setNuevoMovDetalle(e.target.value)}
                  placeholder="Ej. Cobro estadía HAB-101"
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Monto (Bs) *
                </label>
                <input
                  type="number"
                  value={nuevoMovMonto}
                  onChange={(e) => setNuevoMovMonto(e.target.value)}
                  placeholder="0.00"
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Método *
                </label>
                <select
                  value={nuevoMovMetodo}
                  onChange={(e) => setNuevoMovMetodo(e.target.value as any)}
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-[#E0A526] outline-none"
                >
                  <option value="Efectivo">Efectivo</option>
                  <option value="Pago QR (Presencial)">
                    Pago QR (Presencial)
                  </option>
                  <option value="Tarjeta">Tarjeta de Crédito / Débito</option>
                  <option value="Transferencia">Transferencia bancaria</option>
                </select>
              </div>

              {nuevoMovMetodo === "Pago QR (Presencial)" && (
                <div className="p-3 rounded-xl bg-[#1E140C] border border-[#3D2817] space-y-1.5">
                  <label className="block text-xs text-[#E0A526] font-semibold">
                    Comprobante de pago QR (Subir captura / recibo):
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        setNuevoMovComprobante(
                          URL.createObjectURL(e.target.files[0]),
                        );
                      }
                    }}
                    className="text-xs text-[#C9B096]"
                  />
                  {nuevoMovComprobante && (
                    <p className="text-[11px] text-[#5FD08E]">
                      ✓ Archivo seleccionado correctamente.
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#3D2817]">
              <button
                onClick={() => setShowNuevoIngresoModal(false)}
                className="px-4 py-2 rounded-xl bg-[#2D1E12] text-xs font-semibold text-[#C9B096] cursor-pointer"
              >
                Cancelar
              </button>
              <button
                onClick={handleGuardarIngreso}
                className="px-5 py-2 rounded-xl bg-[#E0A526] hover:bg-[#F28C38] text-[#1E140C] font-bold text-xs shadow cursor-pointer"
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. MODAL NUEVA RESERVA */}
      {showNuevaReservaModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#24170E] border border-[#5A3418] rounded-3xl p-6 text-[#F5EBDC] space-y-4 shadow-2xl">
            <h3 className="font-['Young_Serif',serif] text-2xl text-[#E0A526]">
              Nueva reserva
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Ambiente / Habitación * (Solo libres en esas fechas)
                </label>
                {(() => {
                  const libresEnRango = ambientes.filter(
                    (a) =>
                      !estaAmbienteOcupadoEnFechas(
                        a,
                        reservaEntrada,
                        reservaSalida,
                      ),
                  );
                  const ocupadasEnRango = ambientes.filter((a) =>
                    estaAmbienteOcupadoEnFechas(
                      a,
                      reservaEntrada,
                      reservaSalida,
                    ),
                  );
                  const ambSeleccionado = ambientes.find(
                    (a) =>
                      (reservaAmbienteId && a.id === reservaAmbienteId) ||
                      a.nombre === reservaAmbiente ||
                      a.codigo === reservaAmbiente,
                  );
                  const hayConflictoActual =
                    ambSeleccionado &&
                    estaAmbienteOcupadoEnFechas(
                      ambSeleccionado,
                      reservaEntrada,
                      reservaSalida,
                    );

                  return (
                    <>
                      <select
                        value={
                          hayConflictoActual && libresEnRango[0]
                            ? libresEnRango[0].nombre || libresEnRango[0].codigo
                            : reservaAmbiente
                        }
                        onChange={(e) => {
                          const sel = e.target.value;
                          setReservaAmbiente(sel);
                          const ambObj = ambientes.find(
                            (a) =>
                              a.id === sel ||
                              a.nombre === sel ||
                              a.codigo === sel,
                          );
                          if (ambObj) setReservaAmbienteId(ambObj.id);
                        }}
                        className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-[#F5EBDC]"
                      >
                        {libresEnRango.length === 0 ? (
                          <option value="">
                            Sin habitaciones libres para estas fechas
                          </option>
                        ) : (
                          libresEnRango.map((a) => (
                            <option
                              key={a.id}
                              value={a.nombre || `${a.codigo} ${a.tipo}`}
                            >
                              {a.nombre || a.codigo} — {tipoHabitacionReal(a)}
                            </option>
                          ))
                        )}
                      </select>

                      {(hayConflictoActual ||
                        libresEnRango.length === 0 ||
                        ocupadasEnRango.length > 0) && (
                        <div className="mt-2 p-2.5 rounded-xl bg-rose-950/60 border border-rose-500/60 text-rose-300 text-[11px] space-y-1">
                          {libresEnRango.length === 0 ? (
                            <p className="font-bold text-rose-400">
                              No hay ninguna habitación libre del{" "}
                              {reservaEntrada} al {reservaSalida}. Cambia las
                              fechas.
                            </p>
                          ) : (
                            <>
                              <p className="font-bold text-rose-400">
                                Ocupadas en estas fechas (
                                {ocupadasEnRango.length}):
                              </p>
                              <p>
                                {ocupadasEnRango
                                  .map(
                                    (o) =>
                                      `${o.nombre || o.codigo} (${o.tipo})`,
                                  )
                                  .join(", ")}{" "}
                                ya tienen reserva del {reservaEntrada} al{" "}
                                {reservaSalida}. En la lista de arriba solo se
                                muestran las libres.
                              </p>
                            </>
                          )}
                        </div>
                      )}
                    </>
                  );
                })()}

                {/* PRÓXIMAS RESERVAS REGISTRADAS (Sin filas duplicadas) */}
                {(() => {
                  const amb = ambientes.find(
                    (a) =>
                      (reservaAmbienteId && a.id === reservaAmbienteId) ||
                      a.nombre === reservaAmbiente ||
                      a.codigo === reservaAmbiente ||
                      reservaAmbiente.includes(a.codigo),
                  );
                  const hoyStr = new Date().toISOString().split("T")[0];

                  // Filtra y elimina filas duplicadas por clics repetidos previos
                  const prox = reservas
                    .filter(
                      (r) =>
                        (r.ambienteId === amb?.id ||
                          r.ambienteCodigo === amb?.codigo ||
                          r.ambienteCodigo === amb?.nombre ||
                          r.ambienteCodigo === reservaAmbiente) &&
                        r.fechaSalida >= hoyStr,
                    )
                    .filter(
                      (r, idx, arr) =>
                        arr.findIndex(
                          (item) =>
                            item.fechaEntrada === r.fechaEntrada &&
                            item.fechaSalida === r.fechaSalida &&
                            item.huespedNombre === r.huespedNombre,
                        ) === idx,
                    );

                  if (prox.length === 0) return null;
                  return (
                    <div className="mt-2 p-2.5 rounded-xl bg-[#1E140C] border border-[#5A3418] text-xs">
                      <span className="text-[#E0A526] font-bold block mb-1">
                        Próximas reservas en {amb?.nombre || reservaAmbiente}:
                      </span>
                      <div className="space-y-1">
                        {prox.map((p, idx) => (
                          <div
                            key={idx}
                            onClick={() => {
                              setReservaEntrada(p.fechaEntrada);
                              setReservaSalida(p.fechaSalida);
                              setReservaHuesped(p.huespedNombre);
                              setReservaDoc(p.documento || "");
                              setReservaTel(p.contacto || "");
                              setReservaEstadoPago(
                                (p.estadoPago as any) || "pendiente",
                              );
                            }}
                            className="flex items-center justify-between p-1.5 rounded bg-[#24170E] hover:bg-[#2D1E12] cursor-pointer text-[#C9B096] text-[11px] transition-colors"
                            title="Click para ver/cargar esta reserva"
                          >
                            <span>
                              {p.fechaEntrada} al {p.fechaSalida}
                            </span>
                            <span className="font-semibold text-white">
                              {p.huespedNombre}
                            </span>
                            <span
                              className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${p.estadoPago === "confirmada" ? "bg-[#2F7D4F]/30 text-[#5FD08E]" : "bg-[#96690F]/30 text-[#F0C14B]"}`}
                            >
                              {p.estadoPago === "confirmada"
                                ? "Confirmada"
                                : "Pendiente"}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })()}
              </div>

              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Elegir de huésped registrado (opcional):
                </label>
                <select
                  onChange={(e) => {
                    const sel = huespedes.find((h) => h.id === e.target.value);
                    if (sel) {
                      setReservaHuesped(sel.nombre);
                      setReservaDoc(sel.documento);
                      setReservaTel(sel.contacto);
                      mostrarNotificacion(`Datos de ${sel.nombre} cargados.`);
                    }
                  }}
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-[#E0A526] outline-none mb-2"
                >
                  <option value="">— Seleccionar huésped existente —</option>
                  {huespedes.map((h) => (
                    <option key={h.id} value={h.id}>
                      {h.nombre} · CI: {h.documento} ({h.estadiasTotal}{" "}
                      estadías)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-[#C9B096] font-semibold">
                    Nombre del huésped *
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setReservaHuesped("");
                      setReservaDoc("");
                      setReservaTel("");
                    }}
                    className="text-[11px] text-[#E0A526] hover:underline cursor-pointer"
                  >
                    Limpiar campos
                  </button>
                </div>
                <input
                  type="text"
                  value={reservaHuesped}
                  onChange={(e) => setReservaHuesped(e.target.value)}
                  placeholder="Ej. Juana"
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Documento de identidad
                </label>
                <input
                  type="text"
                  value={reservaDoc}
                  onChange={(e) => setReservaDoc(e.target.value)}
                  placeholder="Ej. 10452636"
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Teléfono o WhatsApp
                </label>
                <input
                  type="text"
                  value={reservaTel}
                  onChange={(e) => setReservaTel(e.target.value)}
                  placeholder="Ej. 63920014"
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    Fecha Entrada *
                  </label>
                  <input
                    type="date"
                    value={reservaEntrada}
                    onChange={(e) =>
                      verificarYLimpiarPorFecha(e.target.value, reservaSalida)
                    }
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    Fecha Salida *
                  </label>
                  <input
                    type="date"
                    value={reservaSalida}
                    onChange={(e) =>
                      verificarYLimpiarPorFecha(reservaEntrada, e.target.value)
                    }
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Estado de pago *
                </label>
                <select
                  value={reservaEstadoPago}
                  onChange={(e) => setReservaEstadoPago(e.target.value as any)}
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-[#E0A526]"
                >
                  <option value="pendiente">
                    Pendiente de pago (Por pagar)
                  </option>
                  <option value="confirmada">Confirmada (Pagada)</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#3D2817]">
              <button
                onClick={() => {
                  setShowNuevaReservaModal(false);
                  setCeldaInicio(null);
                }}
                disabled={guardandoReserva}
                className="px-4 py-2 rounded-xl bg-[#2D1E12] text-xs font-semibold text-[#C9B096] cursor-pointer"
              >
                Cancelar
              </button>
              <button
                onClick={handleGuardarReserva}
                disabled={guardandoReserva}
                className={`px-5 py-2 rounded-xl text-[#1E140C] font-bold text-xs shadow transition-all ${
                  guardandoReserva
                    ? "bg-[#A87B1D] opacity-60 cursor-not-allowed"
                    : "bg-[#E0A526] hover:bg-[#F28C38] cursor-pointer"
                }`}
              >
                {guardandoReserva ? "Guardando..." : "Guardar"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. MODAL AÑADIR NUEVO PERSONAL */}
      {showAddUserModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#24170E] border border-[#5A3418] rounded-3xl p-6 text-[#F5EBDC] space-y-4 shadow-2xl">
            <h3 className="font-['Young_Serif',serif] text-2xl text-[#E0A526]">
              Añadir nuevo personal
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Nombre Completo *
                </label>
                <input
                  type="text"
                  value={nuevoUserNombre}
                  onChange={(e) => setNuevoUserNombre(e.target.value)}
                  placeholder="Ej. María Sánchez"
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Correo Electrónico *
                </label>
                <input
                  type="email"
                  value={nuevoUserEmail}
                  onChange={(e) => setNuevoUserEmail(e.target.value)}
                  placeholder="personal@hotelasiri.com"
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Contraseña Provisional *
                </label>
                <input
                  type="password"
                  value={nuevoUserPass}
                  onChange={(e) => setNuevoUserPass(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Rol Asignado *
                </label>
                <select
                  value={nuevoUserRol}
                  onChange={(e) => setNuevoUserRol(e.target.value as any)}
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-[#E0A526] outline-none"
                >
                  <option value="recepcionista">Recepcionista</option>
                  <option value="limpieza">Limpieza</option>
                  <option value="administrador">Administrador</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#3D2817]">
              <button
                onClick={() => setShowAddUserModal(false)}
                className="px-4 py-2 rounded-xl bg-[#2D1E12] text-xs font-semibold text-[#C9B096] cursor-pointer"
              >
                Cancelar
              </button>
              <button
                onClick={handleGuardarPersonal}
                className="px-5 py-2 rounded-xl bg-[#E0A526] hover:bg-[#F28C38] text-[#1E140C] font-bold text-xs shadow cursor-pointer"
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4. MODAL NUEVA TAREA LIMPIEZA */}
      {showNuevaTareaModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#24170E] border border-[#5A3418] rounded-3xl p-6 text-[#F5EBDC] space-y-4 shadow-2xl">
            <h3 className="font-['Young_Serif',serif] text-2xl text-[#E0A526]">
              Nueva tarea de limpieza
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Ambiente / Habitación *
                </label>
                <select
                  value={nuevaTareaAmbiente}
                  onChange={(e) => setNuevaTareaAmbiente(e.target.value)}
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-[#F5EBDC]"
                >
                  {ambientes.map((a) => (
                    <option key={a.id} value={a.codigo}>
                      {a.nombre || a.codigo} — {tipoHabitacionReal(a)}
                    </option>
                  ))}
                  <option value="AC — Pasillos">
                    AC — Áreas comunes / Pasillos
                  </option>
                  <option value="AC — Lobby">AC — Lobby Principal</option>
                </select>
              </div>
              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Descripción de la tarea *
                </label>
                <input
                  type="text"
                  value={nuevaTareaDesc}
                  onChange={(e) => setNuevaTareaDesc(e.target.value)}
                  placeholder="Ej. Cambio de sábanas y desinfección"
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Responsable de Limpieza *
                </label>
                <select
                  value={nuevaTareaResponsable}
                  onChange={(e) => setNuevaTareaResponsable(e.target.value)}
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-[#F5EBDC] outline-none"
                >
                  {personal
                    .filter((p) => p.rol === "limpieza" && p.activo)
                    .map((p) => (
                      <option key={p.id} value={p.nombre}>
                        {p.nombre} (Limpieza)
                      </option>
                    ))}
                  {personal.filter((p) => p.rol === "limpieza" && p.activo)
                    .length === 0 && (
                    <option value="Grimanez Cordero">
                      Grimanez Cordero (Limpieza)
                    </option>
                  )}
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#3D2817]">
              <button
                onClick={() => setShowNuevaTareaModal(false)}
                className="px-4 py-2 rounded-xl bg-[#2D1E12] text-xs font-semibold text-[#C9B096] cursor-pointer"
              >
                Cancelar
              </button>
              <button
                onClick={async () => {
                  if (!nuevaTareaDesc) {
                    mostrarNotificacion(
                      "Por favor ingresa la descripción de la tarea.",
                    );
                    return;
                  }
                  const nueva: TareaLimpieza = {
                    id: `t-${Date.now()}`,
                    ambienteCodigo: nuevaTareaAmbiente,
                    tarea: nuevaTareaDesc,
                    responsable: nuevaTareaResponsable,
                    origen: "manual",
                    estado: "pendiente",
                  };
                  setTareasLimpieza([nueva, ...tareasLimpieza]);
                  setShowNuevaTareaModal(false);
                  setNuevaTareaDesc("");
                  mostrarNotificacion("Tarea de limpieza creada exitosamente.");

                  try {
                    await supabase.from("tareas_limpieza").insert({
                      ambiente_codigo: nuevaTareaAmbiente,
                      tarea: nuevaTareaDesc,
                      responsable: nuevaTareaResponsable,
                      origen: "manual",
                      estado: "pendiente",
                    });
                  } catch (e) {
                    console.error(e);
                  }
                }}
                className="px-5 py-2 rounded-xl bg-[#E0A526] hover:bg-[#F28C38] text-[#1E140C] font-bold text-xs shadow cursor-pointer"
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL MODIFICAR TAREA DE LIMPIEZA */}
      {tareaLimpiezaAEditar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#24170E] border border-[#5A3418] rounded-3xl p-6 text-[#F5EBDC] space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#3D2817] pb-3">
              <h3 className="font-['Young_Serif',serif] text-2xl text-[#E0A526]">
                Modificar tarea de limpieza
              </h3>
              <button
                onClick={() => setTareaLimpiezaAEditar(null)}
                className="text-[#C9B096] hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[#E0A526] mb-1 font-bold">
                  Seleccionar tarea a modificar:
                </label>
                <select
                  value={tareaLimpiezaAEditar.id}
                  onChange={(e) => {
                    const sel = tareasLimpieza.find(
                      (x) => x.id === e.target.value,
                    );
                    if (sel) {
                      setTareaLimpiezaAEditar(sel);
                      setFormLimpAmbiente(sel.ambienteCodigo);
                      setFormLimpDesc(sel.tarea);
                      setFormLimpResponsable(sel.responsable);
                      setFormLimpEstado(sel.estado);
                    }
                  }}
                  className="w-full bg-[#1E140C] border border-[#5A3418] rounded-xl px-3 py-2 text-xs text-[#E0A526] font-bold outline-none"
                >
                  {tareasLimpieza.map((x) => (
                    <option key={x.id} value={x.id}>
                      {x.ambienteCodigo} — {x.tarea.slice(0, 35)} ({x.estado})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Ambiente / Habitación *
                </label>
                <select
                  value={formLimpAmbiente}
                  onChange={(e) => setFormLimpAmbiente(e.target.value)}
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-[#F5EBDC]"
                >
                  {ambientes.map((a) => (
                    <option key={a.id} value={a.codigo}>
                      {a.nombre || a.codigo} — {tipoHabitacionReal(a)}
                    </option>
                  ))}
                  <option value="AC — Pasillos">
                    AC — Áreas comunes / Pasillos
                  </option>
                  <option value="AC — Lobby">AC — Lobby Principal</option>
                </select>
              </div>
              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Descripción de la tarea *
                </label>
                <input
                  type="text"
                  value={formLimpDesc}
                  onChange={(e) => setFormLimpDesc(e.target.value)}
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    Responsable *
                  </label>
                  <select
                    value={formLimpResponsable}
                    onChange={(e) => setFormLimpResponsable(e.target.value)}
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-[#F5EBDC]"
                  >
                    {personal
                      .filter((p) => p.rol === "limpieza" && p.activo)
                      .map((p) => (
                        <option key={p.id} value={p.nombre}>
                          {p.nombre}
                        </option>
                      ))}
                    <option value="Grimanez Cordero">Grimanez Cordero</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    Estado *
                  </label>
                  <select
                    value={formLimpEstado}
                    onChange={(e) => setFormLimpEstado(e.target.value as any)}
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-[#F5EBDC]"
                  >
                    <option value="pendiente">Pendiente</option>
                    <option value="realizada">Ya limpiada (Realizada)</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-[#3D2817]">
              <button
                onClick={async () => {
                  if (confirm("¿Eliminar esta tarea de limpieza?")) {
                    const idDel = tareaLimpiezaAEditar.id;
                    setTareasLimpieza((prev) =>
                      prev.filter((x) => x.id !== idDel),
                    );
                    setTareaLimpiezaAEditar(null);
                    mostrarNotificacion("Tarea de limpieza eliminada.");
                    try {
                      await supabase
                        .from("tareas_limpieza")
                        .delete()
                        .eq("id", idDel);
                    } catch (e) {
                      console.warn(e);
                    }
                  }
                }}
                className="px-3.5 py-2 rounded-xl bg-[#2D1E12] border border-[#5A3418] text-rose-400 hover:bg-rose-950/40 text-xs font-semibold cursor-pointer"
              >
                ✕ Eliminar
              </button>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setTareaLimpiezaAEditar(null)}
                  className="px-4 py-2 rounded-xl bg-[#2D1E12] text-xs font-semibold text-[#C9B096] cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  onClick={async () => {
                    const idEd = tareaLimpiezaAEditar.id;
                    setTareasLimpieza((prev) =>
                      prev.map((x) =>
                        x.id === idEd
                          ? {
                              ...x,
                              ambienteCodigo: formLimpAmbiente,
                              tarea: formLimpDesc.trim() || x.tarea,
                              responsable: formLimpResponsable,
                              estado: formLimpEstado,
                            }
                          : x,
                      ),
                    );
                    setAmbientes((prev) =>
                      prev.map((a) =>
                        a.codigo === formLimpAmbiente ||
                        a.nombre === formLimpAmbiente
                          ? {
                              ...a,
                              estado:
                                formLimpEstado === "realizada"
                                  ? "disponible"
                                  : "limpieza",
                            }
                          : a,
                      ),
                    );
                    setTareaLimpiezaAEditar(null);
                    mostrarNotificacion("Tarea de limpieza actualizada.");
                    try {
                      await supabase
                        .from("tareas_limpieza")
                        .update({
                          ambiente_codigo: formLimpAmbiente,
                          tarea: formLimpDesc.trim(),
                          responsable: formLimpResponsable,
                          estado: formLimpEstado,
                        })
                        .eq("id", idEd);
                      await supabase
                        .from("ambientes")
                        .update({
                          estado:
                            formLimpEstado === "realizada"
                              ? "disponible"
                              : "limpieza",
                        })
                        .or(
                          `codigo.eq.${formLimpAmbiente},nombre.eq.${formLimpAmbiente}`,
                        );
                    } catch (e) {
                      console.warn(e);
                    }
                  }}
                  className="px-5 py-2 rounded-xl bg-[#E0A526] hover:bg-[#F28C38] text-[#1E140C] font-bold text-xs shadow cursor-pointer"
                >
                  Guardar cambios
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. MODAL REGISTRAR EGRESO */}
      {showNuevoEgresoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#24170E] border border-[#5A3418] rounded-3xl p-6 text-[#F5EBDC] space-y-4 shadow-2xl">
            <h3 className="font-['Young_Serif',serif] text-2xl text-[#F28C38]">
              Registrar egreso
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Categoría *
                </label>
                <select
                  value={nuevoMovCategoria}
                  onChange={(e) => setNuevoMovCategoria(e.target.value)}
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-[#F5EBDC]"
                >
                  <option value="Insumos cocina">
                    Insumos cocina / Desayuno
                  </option>
                  <option value="Limpieza">Artículos de limpieza</option>
                  <option value="Mantenimiento">Mantenimiento</option>
                  <option value="Servicios básicos">Servicios básicos</option>
                </select>
              </div>
              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Detalle *
                </label>
                <input
                  type="text"
                  value={nuevoMovDetalle}
                  onChange={(e) => setNuevoMovDetalle(e.target.value)}
                  placeholder="Ej. Compra de frutas y pan"
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Monto (Bs) *
                </label>
                <input
                  type="number"
                  value={nuevoMovMonto}
                  onChange={(e) => setNuevoMovMonto(e.target.value)}
                  placeholder="0.00"
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white outline-none"
                />
              </div>

              {/* AVISO DE SALDO INSUFICIENTE EN CAJA */}
              {parseFloat(nuevoMovMonto || "0") > saldoCaja && (
                <div className="p-3.5 rounded-xl bg-rose-950/50 border border-rose-800 text-xs text-rose-300 space-y-2">
                  <p className="font-bold flex items-center gap-1.5 text-rose-200">
                    No hay saldo suficiente en caja
                  </p>
                  <p className="text-[11px] leading-relaxed text-rose-300/90">
                    Intentas retirar{" "}
                    <strong>Bs {parseFloat(nuevoMovMonto).toFixed(2)}</strong>,
                    pero el saldo disponible en caja es de solo{" "}
                    <strong>Bs {saldoCaja.toFixed(2)}</strong>.
                  </p>
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setShowNuevoEgresoModal(false);
                        setShowNuevoIngresoModal(true);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#E0A526] hover:bg-[#F28C38] text-[#1E140C] font-bold text-[11px] transition-all cursor-pointer shadow-sm"
                    >
                      + Añadir un ingreso primero
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowNuevoEgresoModal(false)}
                      className="px-3 py-1.5 rounded-lg bg-[#2D1E12] border border-[#5A3418] text-[#C9B096] hover:text-white text-[11px] cursor-pointer"
                    >
                      ✕ Salir
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#3D2817]">
              <button
                onClick={() => setShowNuevoEgresoModal(false)}
                className="px-4 py-2 rounded-xl bg-[#2D1E12] text-xs font-semibold text-[#C9B096] cursor-pointer"
              >
                Cancelar
              </button>
              <button
                onClick={async () => {
                  if (!nuevoMovMonto || !nuevoMovDetalle) {
                    mostrarNotificacion("Ingresa detalle y monto.");
                    return;
                  }
                  const nuevoEg: MovimientoCaja = {
                    id: `c-${Date.now()}`,
                    tipo: "egreso",
                    fecha: new Date().toISOString().split("T")[0],
                    categoria: nuevoMovCategoria,
                    detalle: nuevoMovDetalle,
                    monto: parseFloat(nuevoMovMonto),
                    metodo: "Efectivo",
                  };
                  setCajaMovimientos([nuevoEg, ...cajaMovimientos]);
                  setShowNuevoEgresoModal(false);
                  setNuevoMovDetalle("");
                  setNuevoMovMonto("");
                  mostrarNotificacion("Egreso registrado en caja.");

                  try {
                    await supabase.from("movimientos_caja").insert({
                      tipo: "egreso",
                      fecha: new Date().toISOString().split("T")[0],
                      categoria: nuevoMovCategoria,
                      detalle: nuevoMovDetalle,
                      monto: parseFloat(nuevoMovMonto),
                      metodo: "Efectivo",
                    });
                  } catch (e) {
                    console.error(e);
                  }
                }}
                className="px-5 py-2 rounded-xl bg-[#E0A526] hover:bg-[#F28C38] text-[#1E140C] font-bold text-xs shadow cursor-pointer"
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 6. MODAL CIERRE DE CAJA */}
      {showCierreCajaModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#24170E] border border-[#5A3418] rounded-3xl p-6 text-[#F5EBDC] space-y-4 shadow-2xl">
            <h3 className="font-['Young_Serif',serif] text-2xl text-[#E0A526]">
              Cierre de Caja / Fin de Turno
            </h3>
            <div className="p-4 rounded-xl bg-[#1E140C] border border-[#3D2817] text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-[#C9B096]">
                  Ingresos totales del día:
                </span>
                <span className="text-[#5FD08E] font-bold">
                  Bs {totalIngresos.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#C9B096]">Egresos totales del día:</span>
                <span className="text-[#F28C38] font-bold">
                  Bs {totalEgresos.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#3D2817] pt-2">
                <span className="text-white font-bold">
                  Efectivo esperado en caja:
                </span>
                <span className="text-[#E0A526] font-bold text-sm">
                  Bs {saldoCaja.toFixed(2)}
                </span>
              </div>
            </div>
            <div className="flex justify-end pt-2">
              <button
                onClick={() => setShowCierreCajaModal(false)}
                className="px-5 py-2 rounded-xl bg-[#E0A526] text-[#1E140C] font-bold text-xs cursor-pointer"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 7. MODAL NUEVO AMBIENTE */}
      {showNuevoAmbienteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#24170E] border border-[#5A3418] rounded-3xl p-6 text-[#F5EBDC] space-y-4 shadow-2xl">
            <h3 className="font-['Young_Serif',serif] text-2xl text-[#E0A526]">
              Añadir nuevo ambiente
            </h3>
            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Tipo de ambiente a registrar *
                </label>
                <div className="grid grid-cols-2 gap-2 mb-2">
                  <button
                    type="button"
                    onClick={() => {
                      setFormAmbCategoria("Habitacion");
                      setFormAmbTipo("Matrimonial");
                      const siguienteNum =
                        ambientes.filter((a) => a.codigo.startsWith("HAB"))
                          .length + 101;
                      setFormAmbCodigo(`HAB-${siguienteNum}`);
                      setFormAmbNombre(`Habitación ${siguienteNum}`);
                      setFormAmbCapacidad(2);
                      setFormAmbPrecio(300);
                    }}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                      formAmbCategoria === "Habitacion"
                        ? "bg-[#E0A526] text-[#1E140C] border-[#E0A526]"
                        : "bg-[#1E140C] border-[#3D2817] text-[#C9B096]"
                    }`}
                  >
                    <span>🛏️ Habitación</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFormAmbCategoria("Coworking");
                      setFormAmbTipo("Coworking");
                      const siguienteCW = String(
                        ambientes.filter((a) => a.codigo.startsWith("CW"))
                          .length + 1,
                      ).padStart(2, "0");
                      setFormAmbCodigo(`CW-${siguienteCW}`);
                      setFormAmbNombre(`Coworking Sala ${siguienteCW}`);
                      setFormAmbCapacidad(6);
                      setFormAmbPrecio(80);
                    }}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                      formAmbCategoria === "Coworking"
                        ? "bg-[#E0A526] text-[#1E140C] border-[#E0A526]"
                        : "bg-[#1E140C] border-[#3D2817] text-[#C9B096]"
                    }`}
                  >
                    <span>💼 Coworking</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Código / Número *
                </label>
                <input
                  type="text"
                  value={formAmbCodigo}
                  onChange={(e) => setFormAmbCodigo(e.target.value)}
                  placeholder="Ej. HAB-106 o CW-03"
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#E0A526]"
                />
              </div>
              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Nombre descriptivo *
                </label>
                <input
                  type="text"
                  value={formAmbNombre}
                  onChange={(e) => setFormAmbNombre(e.target.value)}
                  placeholder="Ej. Habitación 106 Matrimonial o Coworking Sala 3"
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#E0A526]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    Tipo *
                  </label>
                  <select
                    value={formAmbTipo}
                    onChange={(e) => setFormAmbTipo(e.target.value)}
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-[#F5EBDC] outline-none"
                  >
                    <option value="Simple">Simple</option>
                    <option value="Doble">Doble</option>
                    <option value="Matrimonial">Matrimonial</option>
                    <option value="Familiar">Familiar</option>
                    <option value="Coworking">Coworking</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    Capacidad (pers.) *
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={formAmbCapacidad}
                    onChange={(e) =>
                      setFormAmbCapacidad(Number(e.target.value))
                    }
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white outline-none"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    Precio / Tarifa base (Bs) *
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={formAmbPrecio}
                    onChange={(e) => setFormAmbPrecio(Number(e.target.value))}
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    Estado inicial *
                  </label>
                  <select
                    value={formAmbEstado}
                    onChange={(e) => setFormAmbEstado(e.target.value as any)}
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-[#F5EBDC] outline-none"
                  >
                    <option value="disponible">Libre (Disponible)</option>
                    <option value="ocupada">Ocupada</option>
                    <option value="limpieza">En Limpieza</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#3D2817]">
              <button
                onClick={() => setShowNuevoAmbienteModal(false)}
                className="px-4 py-2 rounded-xl bg-[#2D1E12] text-xs font-semibold text-[#C9B096] cursor-pointer"
              >
                Cancelar
              </button>
              <button
                onClick={async () => {
                  if (!formAmbCodigo.trim() || !formAmbNombre.trim()) {
                    mostrarNotificacion("Por favor completa código y nombre.");
                    return;
                  }
                  const nuevo: Ambiente = {
                    id: `amb-${Date.now()}`,
                    codigo: formAmbCodigo.trim().toUpperCase(),
                    nombre: formAmbNombre.trim(),
                    tipo: formAmbTipo,
                    capacidad: Number(formAmbCapacidad) || 1,
                    tarifa_base: Number(formAmbPrecio) || 280,
                    estado: formAmbEstado,
                  };
                  setAmbientes([...ambientes, nuevo]);
                  setShowNuevoAmbienteModal(false);
                  mostrarNotificacion(
                    `Ambiente ${nuevo.codigo} añadido correctamente.`,
                  );

                  try {
                    await supabase.from("ambientes").insert({
                      codigo: nuevo.codigo,
                      nombre: nuevo.nombre,
                      tipo: nuevo.tipo,
                      capacidad: nuevo.capacidad,
                      tarifa_base: nuevo.tarifa_base,
                      estado: nuevo.estado,
                    });
                  } catch (e) {
                    console.warn(e);
                  }
                }}
                className="px-5 py-2 rounded-xl bg-[#E0A526] hover:bg-[#F28C38] text-[#1E140C] font-bold text-xs shadow cursor-pointer"
              >
                Guardar Ambiente
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 8. MODAL EDITAR AMBIENTE (CAPACIDAD Y PRECIO) */}
      {ambienteAEditar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#24170E] border border-[#5A3418] rounded-3xl p-6 text-[#F5EBDC] space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#3D2817] pb-3">
              <h3 className="font-['Young_Serif',serif] text-2xl text-[#E0A526]">
                Modificar {ambienteAEditar.codigo}
              </h3>
              <button
                onClick={() => setAmbienteAEditar(null)}
                className="text-[#C9B096] hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[#E0A526] mb-1 font-bold">
                  Seleccionar ambiente a modificar:
                </label>
                <select
                  value={ambienteAEditar.id}
                  onChange={(e) => {
                    const ambSel = ambientes.find(
                      (a) => a.id === e.target.value,
                    );
                    if (ambSel) {
                      setAmbienteAEditar(ambSel);
                      setFormAmbCodigo(ambSel.codigo);
                      setFormAmbNombre(ambSel.nombre);
                      setFormAmbTipo(ambSel.tipo);
                      setFormAmbCapacidad(ambSel.capacidad);
                      setFormAmbPrecio(ambSel.tarifa_base);
                      setFormAmbEstado(
                        ambSel.estado === "disponible" ||
                          ambSel.estado === "ocupada" ||
                          ambSel.estado === "limpieza"
                          ? ambSel.estado
                          : "disponible",
                      );
                    }
                  }}
                  className="w-full bg-[#1E140C] border-2 border-[#E0A526] rounded-xl px-3 py-2 text-xs text-white font-bold outline-none"
                >
                  {ambientes.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.nombre || a.codigo} — {tipoHabitacionReal(a)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    Código / Número *
                  </label>
                  <input
                    type="text"
                    value={formAmbCodigo}
                    onChange={(e) => setFormAmbCodigo(e.target.value)}
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#E0A526]"
                  />
                </div>
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    Nombre descriptivo *
                  </label>
                  <input
                    type="text"
                    value={formAmbNombre}
                    onChange={(e) => setFormAmbNombre(e.target.value)}
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#E0A526]"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    Tipo *
                  </label>
                  <select
                    value={formAmbTipo}
                    onChange={(e) => setFormAmbTipo(e.target.value)}
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-[#F5EBDC] outline-none"
                  >
                    <option value="Simple">Simple</option>
                    <option value="Doble">Doble</option>
                    <option value="Matrimonial">Matrimonial</option>
                    <option value="Familiar">Familiar</option>
                    <option value="Coworking">Coworking</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    Capacidad (personas) *
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={formAmbCapacidad}
                    onChange={(e) =>
                      setFormAmbCapacidad(Number(e.target.value))
                    }
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#E0A526]"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    Precio / Tarifa (Bs) *
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={formAmbPrecio}
                    onChange={(e) => setFormAmbPrecio(Number(e.target.value))}
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#E0A526]"
                  />
                </div>
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    Estado actual *
                  </label>
                  <select
                    value={formAmbEstado}
                    onChange={(e) => setFormAmbEstado(e.target.value as any)}
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-[#F5EBDC] outline-none"
                  >
                    <option value="disponible">Libre (Disponible)</option>
                    <option value="ocupada">Ocupada</option>
                    <option value="limpieza">En Limpieza</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-[#3D2817]">
              <button
                onClick={async () => {
                  if (
                    confirm(
                      `¿Estás seguro de eliminar el ambiente ${ambienteAEditar.codigo} (${ambienteAEditar.nombre})?`,
                    )
                  ) {
                    setAmbientes(
                      ambientes.filter((a) => a.id !== ambienteAEditar.id),
                    );
                    setAmbienteAEditar(null);
                    mostrarNotificacion(
                      `Ambiente ${ambienteAEditar.codigo} eliminado.`,
                    );
                    try {
                      await supabase
                        .from("ambientes")
                        .delete()
                        .eq("id", ambienteAEditar.id);
                    } catch (e) {
                      console.warn(e);
                    }
                  }
                }}
                className="px-3.5 py-2 rounded-xl bg-[#2D1E12] border border-[#5A3418] text-rose-400 hover:bg-rose-950/40 text-xs font-semibold cursor-pointer"
              >
                ✕ Eliminar
              </button>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setAmbienteAEditar(null)}
                  className="px-4 py-2 rounded-xl bg-[#2D1E12] text-xs font-semibold text-[#C9B096] cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  onClick={async () => {
                    if (!ambienteAEditar) return;
                    const idEdit = ambienteAEditar.id;
                    const nuevoCod =
                      formAmbCodigo.trim().toUpperCase() ||
                      ambienteAEditar.codigo;
                    const nuevoNom =
                      formAmbNombre.trim() || ambienteAEditar.nombre;
                    const nuevaCap = Number(formAmbCapacidad) || 1;
                    const nuevoPrec = Number(formAmbPrecio) || 280;

                    setAmbientes(
                      ambientes.map((a) =>
                        a.id === idEdit
                          ? {
                              ...a,
                              codigo: nuevoCod,
                              nombre: nuevoNom,
                              tipo: formAmbTipo,
                              capacidad: nuevaCap,
                              tarifa_base: nuevoPrec,
                              estado: formAmbEstado,
                            }
                          : a,
                      ),
                    );
                    setAmbienteAEditar(null);
                    mostrarNotificacion(`Ambiente ${nuevoCod} actualizado.`);

                    try {
                      const payloadUpdate: any = {
                        codigo: nuevoCod,
                        nombre: nuevoNom,
                        tipo: formAmbTipo,
                        capacidad: nuevaCap,
                        tarifa_base: nuevoPrec,
                        precio: nuevoPrec,
                        estado: formAmbEstado,
                      };

                      const { error: err1 } = await supabase
                        .from("ambientes")
                        .update(payloadUpdate)
                        .eq("codigo", ambienteAEditar.codigo);

                      if (err1) {
                        delete payloadUpdate.precio;
                        await supabase
                          .from("ambientes")
                          .update(payloadUpdate)
                          .eq("codigo", ambienteAEditar.codigo);
                      }
                      await cargarDatos();
                    } catch (e) {
                      console.warn(e);
                    }
                  }}
                  className="px-5 py-2 rounded-xl bg-[#E0A526] hover:bg-[#F28C38] text-[#1E140C] font-bold text-xs shadow cursor-pointer"
                >
                  Guardar Cambios
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 9. MODAL NUEVO HUÉSPED */}
      {showNuevoHuespedModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#24170E] border border-[#5A3418] rounded-3xl p-6 text-[#F5EBDC] space-y-4 shadow-2xl">
            <h3 className="font-['Young_Serif',serif] text-2xl text-[#E0A526]">
              Registrar nuevo huésped
            </h3>
            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Nombre completo *
                </label>
                <input
                  type="text"
                  value={formHuespedNombre}
                  onChange={(e) => setFormHuespedNombre(e.target.value)}
                  placeholder="Ej. Roberto Flores"
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#E0A526]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    Documento (CI / Pasaporte) *
                  </label>
                  <input
                    type="text"
                    value={formHuespedDoc}
                    onChange={(e) => setFormHuespedDoc(e.target.value)}
                    placeholder="Ej. 7483921 TJ"
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#E0A526]"
                  />
                </div>
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    Teléfono / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    value={formHuespedContacto}
                    onChange={(e) => setFormHuespedContacto(e.target.value)}
                    placeholder="+591 70000000"
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#E0A526]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Correo Electrónico
                </label>
                <input
                  type="email"
                  value={formHuespedEmail}
                  onChange={(e) => setFormHuespedEmail(e.target.value)}
                  placeholder="ejemplo@correo.com"
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#E0A526]"
                />
              </div>
              <label className="flex items-center gap-2 p-2.5 bg-[#1E140C] rounded-xl border border-[#3D2817] cursor-pointer">
                <input
                  type="checkbox"
                  checked={formHuespedFotocopia}
                  onChange={(e) => setFormHuespedFotocopia(e.target.checked)}
                  className="w-4 h-4 rounded text-[#E0A526] accent-[#E0A526]"
                />
                <span className="text-xs text-[#F5EBDC]">
                  Fotocopia de documento de identidad recibida
                </span>
              </label>
            </div>
            <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#3D2817]">
              <button
                onClick={() => setShowNuevoHuespedModal(false)}
                className="px-4 py-2 rounded-xl bg-[#2D1E12] text-xs font-semibold text-[#C9B096] cursor-pointer"
              >
                Cancelar
              </button>
              <button
                onClick={async () => {
                  if (!formHuespedNombre.trim() || !formHuespedDoc.trim()) {
                    mostrarNotificacion(
                      "Por favor completa nombre y documento.",
                    );
                    return;
                  }
                  const nuevoH: Huesped = {
                    id: `h-${Date.now()}`,
                    codigo: `HU-${String(huespedes.length + 1).padStart(4, "0")}`,
                    nombre: formHuespedNombre.trim(),
                    documento: formHuespedDoc.trim(),
                    contacto: formHuespedContacto.trim() || "Sin teléfono",
                    email: formHuespedEmail.trim(),
                    estadiasTotal: 1,
                    montoAcumulado: 0,
                    fotocopiaRecibida: formHuespedFotocopia,
                  };
                  setHuespedes([...huespedes, nuevoH]);
                  setShowNuevoHuespedModal(false);
                  mostrarNotificacion(
                    `Huésped ${nuevoH.nombre} registrado con éxito.`,
                  );

                  try {
                    await supabase.from("huespedes").insert({
                      codigo: nuevoH.codigo,
                      nombre: nuevoH.nombre,
                      documento: nuevoH.documento,
                      contacto: nuevoH.contacto,
                      email: nuevoH.email,
                      fotocopia_recibida: nuevoH.fotocopiaRecibida,
                    });
                  } catch (e) {
                    console.warn(e);
                  }
                }}
                className="px-5 py-2 rounded-xl bg-[#E0A526] hover:bg-[#F28C38] text-[#1E140C] font-bold text-xs shadow cursor-pointer"
              >
                Guardar Huésped
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 10. MODAL EDITAR HUÉSPED */}
      {huespedAEditar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#24170E] border border-[#5A3418] rounded-3xl p-6 text-[#F5EBDC] space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#3D2817] pb-3">
              <h3 className="font-['Young_Serif',serif] text-2xl text-[#E0A526]">
                Modificar Huésped ({huespedAEditar.codigo})
              </h3>
              <button
                onClick={() => setHuespedAEditar(null)}
                className="text-[#C9B096] hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[#E0A526] mb-1 font-bold">
                  Seleccionar huésped a modificar:
                </label>
                <select
                  value={huespedAEditar.id}
                  onChange={(e) => {
                    const hSel = huespedes.find((h) => h.id === e.target.value);
                    if (hSel) {
                      setHuespedAEditar(hSel);
                      setFormHuespedNombre(hSel.nombre);
                      setFormHuespedDoc(hSel.documento);
                      setFormHuespedEmail(hSel.email || "");
                      setFormHuespedContacto(hSel.contacto);
                      setFormHuespedFotocopia(hSel.fotocopiaRecibida);
                    }
                  }}
                  className="w-full bg-[#1E140C] border-2 border-[#E0A526] rounded-xl px-3 py-2 text-xs text-white font-bold outline-none"
                >
                  {huespedes.map((h) => (
                    <option key={h.id} value={h.id}>
                      {h.nombre} ({h.codigo}) — CI: {h.documento}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Nombre completo *
                </label>
                <input
                  type="text"
                  value={formHuespedNombre}
                  onChange={(e) => setFormHuespedNombre(e.target.value)}
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#E0A526]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    Documento de Identidad *
                  </label>
                  <input
                    type="text"
                    value={formHuespedDoc}
                    onChange={(e) => setFormHuespedDoc(e.target.value)}
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#E0A526]"
                  />
                </div>
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    Teléfono / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    value={formHuespedContacto}
                    onChange={(e) => setFormHuespedContacto(e.target.value)}
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#E0A526]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Correo Electrónico
                </label>
                <input
                  type="email"
                  value={formHuespedEmail}
                  onChange={(e) => setFormHuespedEmail(e.target.value)}
                  placeholder="ejemplo@correo.com"
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#E0A526]"
                />
              </div>
              <label className="flex items-center gap-2 p-2.5 bg-[#1E140C] rounded-xl border border-[#3D2817] cursor-pointer">
                <input
                  type="checkbox"
                  checked={formHuespedFotocopia}
                  onChange={(e) => setFormHuespedFotocopia(e.target.checked)}
                  className="w-4 h-4 rounded text-[#E0A526] accent-[#E0A526]"
                />
                <span className="text-xs text-[#F5EBDC]">
                  Fotocopia de documento de identidad recibida
                </span>
              </label>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-[#3D2817]">
              <button
                onClick={async () => {
                  if (
                    confirm(
                      `¿Estás seguro de que deseas eliminar permanentemente a ${huespedAEditar.nombre}?`,
                    )
                  ) {
                    setHuespedes(
                      huespedes.filter((h) => h.id !== huespedAEditar.id),
                    );
                    setHuespedAEditar(null);
                    mostrarNotificacion(
                      `Huésped ${huespedAEditar.nombre} eliminado.`,
                    );
                    try {
                      await supabase
                        .from("huespedes")
                        .delete()
                        .eq("id", huespedAEditar.id);
                    } catch (e) {
                      console.warn(e);
                    }
                  }
                }}
                className="px-3.5 py-2 rounded-xl bg-[#2D1E12] border border-[#5A3418] text-rose-400 hover:bg-rose-950/40 text-xs font-semibold cursor-pointer"
              >
                ✕ Eliminar
              </button>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setHuespedAEditar(null)}
                  className="px-4 py-2 rounded-xl bg-[#2D1E12] text-xs font-semibold text-[#C9B096] cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  onClick={async () => {
                    const idEdit = huespedAEditar.id;
                    setHuespedes(
                      huespedes.map((h) =>
                        h.id === idEdit
                          ? {
                              ...h,
                              nombre: formHuespedNombre.trim(),
                              documento: formHuespedDoc.trim(),
                              contacto: formHuespedContacto.trim(),
                              email: formHuespedEmail.trim(),
                              fotocopiaRecibida: formHuespedFotocopia,
                            }
                          : h,
                      ),
                    );
                    setHuespedAEditar(null);
                    mostrarNotificacion("Datos del huésped actualizados.");

                    try {
                      await supabase
                        .from("huespedes")
                        .update({
                          nombre: formHuespedNombre.trim(),
                          documento: formHuespedDoc.trim(),
                          contacto: formHuespedContacto.trim(),
                          email: formHuespedEmail.trim(),
                          fotocopia_recibida: formHuespedFotocopia,
                        })
                        .eq("id", idEdit);
                    } catch (e) {
                      console.warn(e);
                    }
                  }}
                  className="px-5 py-2 rounded-xl bg-[#E0A526] hover:bg-[#F28C38] text-[#1E140C] font-bold text-xs shadow cursor-pointer"
                >
                  Guardar Cambios
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 11. MODAL HISTORIAL DE HUÉSPED */}
      {huespedHistorial && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-[#24170E] border border-[#5A3418] rounded-3xl p-6 text-[#F5EBDC] space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#3D2817] pb-3">
              <div>
                <h3 className="font-['Young_Serif',serif] text-2xl text-[#E0A526]">
                  {huespedHistorial.nombre}
                </h3>
                <p className="text-xs text-[#C9B096]">
                  Código {huespedHistorial.codigo} · CI:{" "}
                  {huespedHistorial.documento}
                </p>
              </div>
              <button
                onClick={() => setHuespedHistorial(null)}
                className="text-[#C9B096] hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-[#1E140C] rounded-xl border border-[#3D2817]">
                <span className="text-[#C9B096] block text-[11px]">
                  Total Estadías:
                </span>
                <span className="text-[#E0A526] font-bold text-base">
                  {
                    estadias.filter(
                      (e) =>
                        (huespedHistorial.nombre &&
                          e.huespedNombre
                            .toLowerCase()
                            .includes(huespedHistorial.nombre.toLowerCase())) ||
                        (huespedHistorial.documento &&
                          e.documento === huespedHistorial.documento),
                    ).length
                  }{" "}
                  visitas
                </span>
              </div>
              <div className="p-3 bg-[#1E140C] rounded-xl border border-[#3D2817]">
                <span className="text-[#C9B096] block text-[11px]">
                  Fotocopia de Carnet:
                </span>
                <span
                  className={`font-bold text-xs ${huespedHistorial.fotocopiaRecibida ? "text-[#5FD08E]" : "text-[#F0C14B]"}`}
                >
                  {huespedHistorial.fotocopiaRecibida
                    ? "✓ Documento en archivo"
                    : "⚠️ Pendiente de entrega"}
                </span>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold text-[#C9B096] mb-2 uppercase tracking-wider">
                Historial de reservas registradas:
              </h4>
              <div className="space-y-2">
                {reservas.filter(
                  (r) =>
                    r.huespedNombre
                      .toLowerCase()
                      .includes(huespedHistorial.nombre.toLowerCase()) ||
                    r.documento === huespedHistorial.documento,
                ).length === 0 ? (
                  <p className="text-xs text-[#6E5644] italic p-3 bg-[#1E140C] rounded-xl text-center">
                    No se registran estadías anteriores en el sistema.
                  </p>
                ) : (
                  reservas
                    .filter(
                      (r) =>
                        r.huespedNombre
                          .toLowerCase()
                          .includes(huespedHistorial.nombre.toLowerCase()) ||
                        r.documento === huespedHistorial.documento,
                    )
                    .map((r) => (
                      <div
                        key={r.id}
                        className="p-3 rounded-xl bg-[#1E140C] border border-[#3D2817] flex justify-between items-center text-xs"
                      >
                        <div>
                          <p className="font-bold text-white">
                            {r.ambienteCodigo}
                          </p>
                          <p className="text-[11px] text-[#C9B096]">
                            {r.fechaEntrada} al {r.fechaSalida}
                          </p>
                        </div>
                        <div className="text-right">
                          <span className="text-[#E0A526] font-bold block">
                            Bs {r.montoTotal}
                          </span>
                          <span className="text-[10px] text-[#5FD08E] font-semibold">
                            {r.estadoPago.toUpperCase()}
                          </span>
                        </div>
                      </div>
                    ))
                )}
              </div>
            </div>

            <div className="flex justify-end pt-2 border-t border-[#3D2817]">
              <button
                onClick={() => setHuespedHistorial(null)}
                className="px-5 py-2 rounded-xl bg-[#E0A526] text-[#1E140C] font-bold text-xs cursor-pointer"
              >
                Cerrar Historial
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 12. MODAL NUEVA TAREA DE ATENCIÓN AL CLIENTE */}
      {showNuevaTareaAtencionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#24170E] border border-[#5A3418] rounded-3xl p-6 text-[#F5EBDC] space-y-4 shadow-2xl">
            <h3 className="font-['Young_Serif',serif] text-2xl text-[#E0A526]">
              Nueva tarea / atención
            </h3>
            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Huésped solicitante
                </label>
                <div className="space-y-1.5">
                  <select
                    value={formAtencionHuesped}
                    onChange={(e) => {
                      const selNom = e.target.value;
                      setFormAtencionHuesped(selNom);
                      if (selNom) {
                        const estAct = estadias.find(
                          (es) =>
                            es.huespedNombre.toLowerCase() ===
                            selNom.toLowerCase(),
                        );
                        const resAct = reservas.find(
                          (r) =>
                            r.huespedNombre.toLowerCase() ===
                            selNom.toLowerCase(),
                        );
                        const ambDetectado =
                          estAct?.ambienteCodigo || resAct?.ambienteCodigo;
                        if (ambDetectado) {
                          setFormAtencionAmbiente(ambDetectado);
                        }
                      }
                    }}
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-[#F5EBDC] outline-none"
                  >
                    <option value="">
                      -- Seleccionar de huéspedes registrados --
                    </option>
                    {huespedes.map((h) => (
                      <option key={h.id} value={h.nombre}>
                        {h.nombre} ({h.codigo})
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={formAtencionHuesped}
                    onChange={(e) => setFormAtencionHuesped(e.target.value)}
                    placeholder="O escribe nombre del huésped..."
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#E0A526]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Habitación / Ambiente asignado *
                </label>
                <select
                  value={formAtencionAmbiente}
                  onChange={(e) => setFormAtencionAmbiente(e.target.value)}
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-[#F5EBDC] outline-none"
                >
                  {ambientes.map((a) => (
                    <option key={a.id} value={a.codigo}>
                      {a.nombre || a.codigo} — {tipoHabitacionReal(a)}
                    </option>
                  ))}
                </select>
                <span className="text-[10px] text-[#5FD08E] mt-1 block">
                  ⚡ Se autoselecciona según la habitación del huésped
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    Tipo de solicitud *
                  </label>
                  <select
                    value={formAtencionTipo}
                    onChange={(e) => setFormAtencionTipo(e.target.value as any)}
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-[#F5EBDC] outline-none"
                  >
                    <option value="Petición especial">Petición especial</option>
                    <option value="Requerimiento">Requerimiento</option>
                    <option value="Toallas / Amenities">
                      Toallas / Amenities
                    </option>
                    <option value="Queja">Queja / Reclamo</option>
                    <option value="Mantenimiento">Mantenimiento rápido</option>
                    <option value="Otro">Otro</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    Prioridad *
                  </label>
                  <select
                    value={formAtencionPrioridad}
                    onChange={(e) =>
                      setFormAtencionPrioridad(e.target.value as any)
                    }
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-[#F5EBDC] outline-none"
                  >
                    <option value="Normal">Normal</option>
                    <option value="Alta">Alta</option>
                    <option value="Urgente">Urgente</option>
                    <option value="Baja">Baja</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Detalle de la solicitud *
                </label>
                <textarea
                  rows={3}
                  value={formAtencionDesc}
                  onChange={(e) => setFormAtencionDesc(e.target.value)}
                  placeholder="Detalla qué necesita el huésped o el problema reportado..."
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#E0A526]"
                />
              </div>
              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Responsable asignado
                </label>
                <select
                  value={formAtencionResponsable}
                  onChange={(e) => setFormAtencionResponsable(e.target.value)}
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-[#F5EBDC] outline-none"
                >
                  <option value="Recepción">Recepción (Leonel)</option>
                  <option value="Limpieza">Limpieza (Grimanez)</option>
                  <option value="Administración">
                    Administración (Tamara)
                  </option>
                </select>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#3D2817]">
              <button
                onClick={() => setShowNuevaTareaAtencionModal(false)}
                className="px-4 py-2 rounded-xl bg-[#2D1E12] text-xs font-semibold text-[#C9B096] cursor-pointer"
              >
                Cancelar
              </button>
              <button
                onClick={async () => {
                  if (!formAtencionDesc.trim()) {
                    mostrarNotificacion(
                      "Por favor ingresa el detalle de la solicitud.",
                    );
                    return;
                  }
                  const nueva: TareaAtencion = {
                    id: `tat-${Date.now()}`,
                    ambienteCodigo: formAtencionAmbiente,
                    huespedNombre: formAtencionHuesped.trim() || "Huésped",
                    tipo: formAtencionTipo,
                    descripcion: formAtencionDesc.trim(),
                    prioridad: formAtencionPrioridad,
                    responsable: formAtencionResponsable,
                    estado: "pendiente",
                    fecha: new Date().toISOString().split("T")[0],
                  };
                  setTareasAtencion([nueva, ...tareasAtencion]);
                  setShowNuevaTareaAtencionModal(false);
                  mostrarNotificacion(
                    "Tarea de atención registrada exitosamente.",
                  );

                  try {
                    await supabase.from("tareas_atencion").insert({
                      ambiente_codigo: nueva.ambienteCodigo,
                      huesped_nombre: nueva.huespedNombre,
                      tipo: nueva.tipo,
                      descripcion: nueva.descripcion,
                      prioridad: nueva.prioridad,
                      responsable: nueva.responsable,
                      estado: nueva.estado,
                    });
                  } catch (e) {
                    console.warn(e);
                  }
                }}
                className="px-5 py-2 rounded-xl bg-[#E0A526] hover:bg-[#F28C38] text-[#1E140C] font-bold text-xs shadow cursor-pointer"
              >
                Guardar Tarea
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 13. MODAL EDITAR TAREA DE ATENCIÓN */}
      {tareaAtencionAEditar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#24170E] border border-[#5A3418] rounded-3xl p-6 text-[#F5EBDC] space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#3D2817] pb-3">
              <h3 className="font-['Young_Serif',serif] text-2xl text-[#E0A526]">
                Modificar atención ({tareaAtencionAEditar.ambienteCodigo})
              </h3>
              <button
                onClick={() => setTareaAtencionAEditar(null)}
                className="text-[#C9B096] hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[#E0A526] mb-1 font-bold">
                  Seleccionar tarea / atención a modificar:
                </label>
                <select
                  value={tareaAtencionAEditar.id}
                  onChange={(e) => {
                    const tSel = tareasAtencion.find(
                      (t) => t.id === e.target.value,
                    );
                    if (tSel) {
                      setTareaAtencionAEditar(tSel);
                      setFormAtencionAmbiente(tSel.ambienteCodigo);
                      setFormAtencionHuesped(tSel.huespedNombre);
                      setFormAtencionTipo(tSel.tipo);
                      setFormAtencionDesc(tSel.descripcion);
                      setFormAtencionPrioridad(tSel.prioridad);
                      setFormAtencionResponsable(tSel.responsable);
                      setFormAtencionEstado(tSel.estado);
                    }
                  }}
                  className="w-full bg-[#1E140C] border-2 border-[#E0A526] rounded-xl px-3 py-2 text-xs text-white font-bold outline-none"
                >
                  {tareasAtencion.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.ambienteCodigo} ({t.huespedNombre}) — {t.tipo} [
                      {t.estado.toUpperCase()}]
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    Habitación
                  </label>
                  <select
                    value={formAtencionAmbiente}
                    onChange={(e) => setFormAtencionAmbiente(e.target.value)}
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-[#F5EBDC] outline-none"
                  >
                    {ambientes.map((a) => (
                      <option key={a.id} value={a.codigo}>
                        {a.nombre || a.codigo} — {tipoHabitacionReal(a)}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    Huésped
                  </label>
                  <input
                    type="text"
                    value={formAtencionHuesped}
                    onChange={(e) => setFormAtencionHuesped(e.target.value)}
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#E0A526]"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    Tipo
                  </label>
                  <select
                    value={formAtencionTipo}
                    onChange={(e) => setFormAtencionTipo(e.target.value as any)}
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-[#F5EBDC] outline-none"
                  >
                    <option value="Petición especial">Petición especial</option>
                    <option value="Requerimiento">Requerimiento</option>
                    <option value="Toallas / Amenities">
                      Toallas / Amenities
                    </option>
                    <option value="Queja">Queja / Reclamo</option>
                    <option value="Mantenimiento">Mantenimiento rápido</option>
                    <option value="Otro">Otro</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    Prioridad
                  </label>
                  <select
                    value={formAtencionPrioridad}
                    onChange={(e) =>
                      setFormAtencionPrioridad(e.target.value as any)
                    }
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-[#F5EBDC] outline-none"
                  >
                    <option value="Normal">Normal</option>
                    <option value="Alta">Alta</option>
                    <option value="Urgente">Urgente</option>
                    <option value="Baja">Baja</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Detalle *
                </label>
                <textarea
                  rows={3}
                  value={formAtencionDesc}
                  onChange={(e) => setFormAtencionDesc(e.target.value)}
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#E0A526]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    Responsable
                  </label>
                  <select
                    value={formAtencionResponsable}
                    onChange={(e) => setFormAtencionResponsable(e.target.value)}
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-[#F5EBDC] outline-none"
                  >
                    <option value="Recepción">Recepción (Leonel)</option>
                    <option value="Limpieza">Limpieza (Grimanez)</option>
                    <option value="Administración">
                      Administración (Tamara)
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    Estado *
                  </label>
                  <select
                    value={formAtencionEstado}
                    onChange={(e) =>
                      setFormAtencionEstado(e.target.value as any)
                    }
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-[#F5EBDC] outline-none"
                  >
                    <option value="pendiente">Pendiente</option>
                    <option value="en_proceso">En proceso</option>
                    <option value="resuelta">Resuelta</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-[#3D2817]">
              <button
                onClick={async () => {
                  if (
                    confirm(
                      "¿Estás seguro de que deseas eliminar esta tarea de atención?",
                    )
                  ) {
                    setTareasAtencion(
                      tareasAtencion.filter(
                        (t) => t.id !== tareaAtencionAEditar.id,
                      ),
                    );
                    setTareaAtencionAEditar(null);
                    mostrarNotificacion("Tarea eliminada.");
                    try {
                      await supabase
                        .from("tareas_atencion")
                        .delete()
                        .eq("id", tareaAtencionAEditar.id);
                    } catch (e) {
                      console.warn(e);
                    }
                  }
                }}
                className="px-3.5 py-2 rounded-xl bg-[#2D1E12] border border-[#5A3418] text-rose-400 hover:bg-rose-950/40 text-xs font-semibold cursor-pointer"
              >
                ✕ Eliminar
              </button>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setTareaAtencionAEditar(null)}
                  className="px-4 py-2 rounded-xl bg-[#2D1E12] text-xs font-semibold text-[#C9B096] cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  onClick={async () => {
                    const idEdit = tareaAtencionAEditar.id;
                    setTareasAtencion(
                      tareasAtencion.map((t) =>
                        t.id === idEdit
                          ? {
                              ...t,
                              ambienteCodigo: formAtencionAmbiente,
                              huespedNombre:
                                formAtencionHuesped.trim() || "Huésped",
                              tipo: formAtencionTipo,
                              descripcion: formAtencionDesc.trim(),
                              prioridad: formAtencionPrioridad,
                              responsable: formAtencionResponsable,
                              estado: formAtencionEstado,
                            }
                          : t,
                      ),
                    );
                    setTareaAtencionAEditar(null);
                    mostrarNotificacion("Tarea de atención actualizada.");

                    try {
                      await supabase
                        .from("tareas_atencion")
                        .update({
                          ambiente_codigo: formAtencionAmbiente,
                          huesped_nombre: formAtencionHuesped.trim(),
                          tipo: formAtencionTipo,
                          descripcion: formAtencionDesc.trim(),
                          prioridad: formAtencionPrioridad,
                          responsable: formAtencionResponsable,
                          estado: formAtencionEstado,
                        })
                        .eq("id", idEdit);
                    } catch (e) {
                      console.warn(e);
                    }
                  }}
                  className="px-5 py-2 rounded-xl bg-[#E0A526] hover:bg-[#F28C38] text-[#1E140C] font-bold text-xs shadow cursor-pointer"
                >
                  Guardar Cambios
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 13.5. MODAL EDITAR / ELIMINAR RESERVA */}
      {reservaAEditar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#24170E] border border-[#5A3418] rounded-3xl p-6 text-[#F5EBDC] space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#3D2817] pb-3">
              <h3 className="font-['Young_Serif',serif] text-2xl text-[#E0A526]">
                Modificar Reserva
              </h3>
              <button
                onClick={() => setReservaAEditar(null)}
                className="text-[#C9B096] hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[#E0A526] mb-1 font-bold">
                  Seleccionar reserva a modificar:
                </label>
                <select
                  value={reservaAEditar.id}
                  onChange={(e) => {
                    const resSel = reservas.find(
                      (r) => r.id === e.target.value,
                    );
                    if (resSel) {
                      setReservaAEditar(resSel);
                      setFormResHuesped(resSel.huespedNombre);
                      setFormResDoc(resSel.documento || "");
                      setFormResTel(resSel.contacto || "");
                      setFormResAmbiente(resSel.ambienteCodigo);
                      setFormResEntrada(resSel.fechaEntrada);
                      setFormResSalida(resSel.fechaSalida);
                      setFormResPago(resSel.estadoPago);
                      setFormResTotal(resSel.montoTotal || 300);
                    }
                  }}
                  className="w-full bg-[#1E140C] border-2 border-[#E0A526] rounded-xl px-3 py-2 text-xs text-white font-bold outline-none"
                >
                  {reservas.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.huespedNombre} — {r.ambienteCodigo} ({r.fechaEntrada}{" "}
                      al {r.fechaSalida}) [Bs {r.montoTotal || 300}]
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Huésped *
                </label>
                <input
                  type="text"
                  value={formResHuesped}
                  onChange={(e) => setFormResHuesped(e.target.value)}
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#E0A526]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    C.I. / Documento
                  </label>
                  <input
                    type="text"
                    value={formResDoc}
                    onChange={(e) => setFormResDoc(e.target.value)}
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#E0A526]"
                  />
                </div>
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    Teléfono / WhatsApp
                  </label>
                  <input
                    type="text"
                    value={formResTel}
                    onChange={(e) => setFormResTel(e.target.value)}
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#E0A526]"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    Ambiente / Habitación *
                  </label>
                  <select
                    value={formResAmbiente}
                    onChange={(e) => setFormResAmbiente(e.target.value)}
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-[#F5EBDC] outline-none"
                  >
                    {ambientes.map((a) => (
                      <option key={a.id} value={a.nombre || a.codigo}>
                        {a.nombre || a.codigo} — {tipoHabitacionReal(a)}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    Monto Total (Bs) *
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={formResTotal}
                    onChange={(e) => setFormResTotal(Number(e.target.value))}
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#E0A526]"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    Fecha Entrada *
                  </label>
                  <input
                    type="date"
                    value={formResEntrada}
                    onChange={(e) => setFormResEntrada(e.target.value)}
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#E0A526]"
                  />
                </div>
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    Fecha Salida *
                  </label>
                  <input
                    type="date"
                    value={formResSalida}
                    onChange={(e) => setFormResSalida(e.target.value)}
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#E0A526]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Estado de Pago
                </label>
                <select
                  value={formResPago}
                  onChange={(e) => setFormResPago(e.target.value as any)}
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-[#F5EBDC] outline-none"
                >
                  <option value="pendiente">Pendiente de pago</option>
                  <option value="confirmada">Pagada (Confirmada)</option>
                </select>
              </div>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-[#3D2817]">
              <button
                onClick={async () => {
                  if (
                    confirm(
                      `¿Estás seguro de que deseas eliminar la reserva de ${reservaAEditar.huespedNombre}?`,
                    )
                  ) {
                    setReservas(
                      reservas.filter((r) => r.id !== reservaAEditar.id),
                    );
                    setReservaAEditar(null);
                    mostrarNotificacion("Reserva eliminada.");
                    try {
                      await supabase
                        .from("reservas")
                        .delete()
                        .eq("id", reservaAEditar.id);
                    } catch (e) {
                      console.warn(e);
                    }
                  }
                }}
                className="px-3 py-2 rounded-xl bg-[#2D1E12] border border-[#5A3418] text-rose-400 hover:bg-rose-950/40 text-xs font-semibold cursor-pointer"
              >
                ✕ Eliminar
              </button>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setReservaAEditar(null)}
                  className="px-4 py-2 rounded-xl bg-[#2D1E12] text-xs font-semibold text-[#C9B096] cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  onClick={async () => {
                    const idEdit = reservaAEditar.id;
                    setReservas(
                      reservas.map((r) =>
                        r.id === idEdit
                          ? {
                              ...r,
                              huespedNombre:
                                formResHuesped.trim() || r.huespedNombre,
                              documento: formResDoc.trim(),
                              contacto: formResTel.trim(),
                              ambienteCodigo: formResAmbiente,
                              fechaEntrada: formResEntrada,
                              fechaSalida: formResSalida,
                              estadoPago: formResPago,
                              montoTotal: Number(formResTotal) || 300,
                            }
                          : r,
                      ),
                    );
                    setReservaAEditar(null);
                    mostrarNotificacion("Reserva modificada correctamente.");

                    try {
                      await supabase
                        .from("reservas")
                        .update({
                          huesped_nombre: formResHuesped.trim(),
                          documento: formResDoc.trim(),
                          contacto: formResTel.trim(),
                          ambiente_codigo: formResAmbiente,
                          fecha_entrada: formResEntrada,
                          fecha_salida: formResSalida,
                          estado_pago: formResPago,
                          monto_total: Number(formResTotal) || 300,
                        })
                        .eq("id", idEdit);
                    } catch (e) {
                      console.warn(e);
                    }
                  }}
                  className="px-5 py-2 rounded-xl bg-[#E0A526] hover:bg-[#F28C38] text-[#1E140C] font-bold text-xs shadow cursor-pointer"
                >
                  Guardar Cambios
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 14. MODAL EDITAR PERSONAL / USUARIO */}
      {usuarioAEditar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#24170E] border border-[#5A3418] rounded-3xl p-6 text-[#F5EBDC] space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#3D2817] pb-3">
              <h3 className="font-['Young_Serif',serif] text-2xl text-[#E0A526]">
                Modificar Usuario
              </h3>
              <button
                onClick={() => setUsuarioAEditar(null)}
                className="text-[#C9B096] hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[#E0A526] mb-1 font-bold">
                  Seleccionar personal a modificar:
                </label>
                <select
                  value={usuarioAEditar.id}
                  onChange={(e) => {
                    const uSel = personal.find((p) => p.id === e.target.value);
                    if (uSel) {
                      setUsuarioAEditar(uSel);
                      setFormUserNombre(uSel.nombre);
                      setFormUserRol(uSel.rol);
                      setFormUserActivo(uSel.activo);
                    }
                  }}
                  className="w-full bg-[#1E140C] border-2 border-[#E0A526] rounded-xl px-3 py-2 text-xs text-white font-bold outline-none"
                >
                  {personal.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.nombre} ({p.rol.toUpperCase()}) — {p.email}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Correo (invariable)
                </label>
                <input
                  type="email"
                  readOnly
                  value={usuarioAEditar.email}
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-[#C9B096] outline-none cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Nombre Completo *
                </label>
                <input
                  type="text"
                  value={formUserNombre}
                  onChange={(e) => setFormUserNombre(e.target.value)}
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#E0A526]"
                />
              </div>
              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Rol Asignado *
                </label>
                <select
                  value={formUserRol}
                  onChange={(e) => setFormUserRol(e.target.value as any)}
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-[#F5EBDC] outline-none"
                >
                  <option value="administrador">Administrador</option>
                  <option value="recepcionista">Recepcionista</option>
                  <option value="limpieza">Limpieza</option>
                </select>
              </div>
              <label className="flex items-center gap-2 p-2.5 bg-[#1E140C] rounded-xl border border-[#3D2817] cursor-pointer">
                <input
                  type="checkbox"
                  checked={formUserActivo}
                  onChange={(e) => setFormUserActivo(e.target.checked)}
                  className="w-4 h-4 rounded text-[#E0A526] accent-[#E0A526]"
                />
                <span className="text-xs text-[#F5EBDC]">
                  Usuario Activo (permitir acceso al sistema)
                </span>
              </label>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-[#3D2817]">
              <button
                onClick={async () => {
                  if (
                    confirm(
                      `¿Estás seguro de que deseas eliminar permanentemente a ${usuarioAEditar.nombre}?`,
                    )
                  ) {
                    setPersonal(
                      personal.filter((x) => x.id !== usuarioAEditar.id),
                    );
                    setUsuarioAEditar(null);
                    mostrarNotificacion(
                      `Usuario ${usuarioAEditar.nombre} eliminado.`,
                    );
                    try {
                      await supabase
                        .from("perfiles")
                        .delete()
                        .eq("id", usuarioAEditar.id);
                    } catch (e) {
                      console.warn(e);
                    }
                  }
                }}
                className="px-3 py-2 rounded-xl bg-[#2D1E12] border border-[#5A3418] text-rose-400 hover:bg-rose-950/40 text-xs font-semibold cursor-pointer"
              >
                ✕ Eliminar
              </button>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setUsuarioAEditar(null)}
                  className="px-4 py-2 rounded-xl bg-[#2D1E12] text-xs font-semibold text-[#C9B096] cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  onClick={async () => {
                    const idEdit = usuarioAEditar.id;
                    setPersonal(
                      personal.map((p) =>
                        p.id === idEdit
                          ? {
                              ...p,
                              nombre: formUserNombre.trim(),
                              rol: formUserRol,
                              activo: formUserActivo,
                            }
                          : p,
                      ),
                    );
                    setUsuarioAEditar(null);
                    mostrarNotificacion("Datos del personal actualizados.");

                    try {
                      await supabase
                        .from("perfiles")
                        .update({
                          nombre: formUserNombre.trim(),
                          rol: formUserRol,
                          activo: formUserActivo,
                        })
                        .eq("id", idEdit);
                    } catch (e) {
                      console.warn(e);
                    }
                  }}
                  className="px-5 py-2 rounded-xl bg-[#E0A526] hover:bg-[#F28C38] text-[#1E140C] font-bold text-xs shadow cursor-pointer"
                >
                  Guardar Cambios
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 15. MODAL DE CHECK-IN Y VERIFICACIÓN DE FOTOCOPIA */}
      {showCheckInModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#24170E] border border-[#5A3418] rounded-3xl p-6 text-[#F5EBDC] space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#3D2817] pb-3">
              <h3 className="font-['Young_Serif',serif] text-2xl text-[#E0A526]">
                Check-in de Huésped
              </h3>
              <button
                onClick={() => setShowCheckInModal(null)}
                className="text-[#C9B096] hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-3 bg-[#1E140C] border border-[#3D2817] rounded-xl text-xs space-y-1">
              <p className="text-white font-bold text-sm">
                {showCheckInModal.huespedNombre}
              </p>
              <p className="text-[#E0A526] font-semibold">
                Habitación / Ambiente: {showCheckInModal.ambienteCodigo}
              </p>
              <p className="text-[#C9B096]">
                Estadía: {showCheckInModal.fechaEntrada} al{" "}
                {showCheckInModal.fechaSalida}
              </p>
              {showCheckInModal.saldoPendiente > 0 ? (
                <p className="text-[#F28C38] font-bold">
                  Saldo pendiente de cobro: Bs {showCheckInModal.saldoPendiente}
                </p>
              ) : (
                <p className="text-[#5FD08E] font-bold">
                  ✓ Reserva totalmente pagada
                </p>
              )}
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Cédula de Identidad / Pasaporte *
                </label>
                <input
                  type="text"
                  value={formCheckInDoc}
                  onChange={(e) => setFormCheckInDoc(e.target.value)}
                  placeholder="Ej. 5849201 TJ"
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#E0A526]"
                />
              </div>

              <label className="flex items-center gap-2.5 p-3 bg-[#1E140C] rounded-xl border border-[#3D2817] cursor-pointer">
                <input
                  type="checkbox"
                  checked={formCheckInFotocopia}
                  onChange={(e) => setFormCheckInFotocopia(e.target.checked)}
                  className="w-4 h-4 rounded text-[#E0A526] accent-[#E0A526]"
                />
                <div>
                  <span className="text-xs font-bold text-[#F5EBDC] block">
                    Fotocopia de Carnet de Identidad recibida
                  </span>
                  <span className="text-[11px] text-[#C9B096]">
                    Requisito legal para registro de huéspedes y Policía
                    Turística
                  </span>
                </div>
              </label>

              <div className="p-3 rounded-xl bg-[#2D1E12] border border-[#5A3418] text-[11px] text-[#C9B096] space-y-1">
                <p className="font-bold text-[#E0A526]">
                  Control de Horarios PMS:
                </p>
                <p>
                  • Horario oficial Check-in: <strong>8:30 a 12:00</strong>
                </p>
                <p>
                  • Al confirmar, la habitación pasará a estado{" "}
                  <strong>OCUPADA</strong> y se activará la estadía.
                </p>
              </div>

              {showCheckInModal.saldoPendiente > 0 && (
                <div className="p-3 rounded-xl bg-[#1E140C] border border-[#5A3418] space-y-2.5">
                  <label className="block text-[#E0A526] font-bold text-xs">
                    Cobro al momento del Check-in (Bs{" "}
                    {showCheckInModal.saldoPendiente})
                  </label>
                  <select
                    value={formCheckInPago}
                    onChange={(e) => setFormCheckInPago(e.target.value as any)}
                    className="w-full bg-[#24170E] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-[#F5EBDC] outline-none"
                  >
                    <option value="pendiente">
                      Dejar pago pendiente hasta el Check-out
                    </option>
                    <option value="Efectivo">
                      Confirmar pago en Efectivo ahora
                    </option>
                    <option value="Pago QR (Presencial)">
                      Confirmar pago QR ahora
                    </option>
                  </select>

                  {formCheckInPago === "Pago QR (Presencial)" && (
                    <div className="space-y-1">
                      <label className="block text-[11px] text-[#C9B096]">
                        Foto de comprobante QR:
                      </label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            setFormCheckInComprobante(
                              URL.createObjectURL(e.target.files[0]),
                            );
                          }
                        }}
                        className="text-xs text-[#C9B096]"
                      />
                    </div>
                  )}
                </div>
              )}

              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Observaciones de ingreso (opcional)
                </label>
                <input
                  type="text"
                  value={formCheckInObs}
                  onChange={(e) => setFormCheckInObs(e.target.value)}
                  placeholder="Ej. Equipaje en custodia, requerimientos..."
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#3D2817]">
              <button
                onClick={() => setShowCheckInModal(null)}
                className="px-4 py-2 rounded-xl bg-[#2D1E12] text-xs font-semibold text-[#C9B096] cursor-pointer"
              >
                Cancelar
              </button>
              <button
                onClick={async () => {
                  const check = showCheckInModal;
                  const docFinal =
                    formCheckInDoc.trim() || check.documento || "Sin doc";
                  const pagoConfirmadoAhora =
                    check.saldoPendiente > 0 && formCheckInPago !== "pendiente";
                  const saldoFinal = pagoConfirmadoAhora
                    ? 0
                    : check.saldoPendiente;

                  // 1. Actualizar reserva a en_curso (y pagada si pagó ahora)
                  if (check.reservaId) {
                    setReservas((prev) =>
                      prev.map((r) =>
                        r.id === check.reservaId
                          ? {
                              ...r,
                              estado: "en_curso",
                              documento: docFinal,
                              estadoPago: pagoConfirmadoAhora
                                ? "confirmada"
                                : r.estadoPago,
                            }
                          : r,
                      ),
                    );
                  }

                  // 2. Crear o actualizar estadía en_curso
                  const nuevaEstadia: Estadia = {
                    id: check.estadiaId || `est-${Date.now()}`,
                    codigoEstadia: `AS-${Date.now().toString().slice(-4)}`,
                    huespedNombre: check.huespedNombre,
                    documento: docFinal,
                    contacto: check.contacto,
                    ambienteCodigo: check.ambienteCodigo,
                    fechaEntrada: check.fechaEntrada,
                    fechaSalida: check.fechaSalida,
                    personas: 1,
                    saldoPendiente: saldoFinal,
                    estado: "en_curso",
                    fotocopiaRecibida: formCheckInFotocopia,
                  };

                  // Si pagó en Check-in, registrar automáticamente en Control de Caja
                  if (pagoConfirmadoAhora) {
                    const ambObj = ambientes.find(
                      (a) =>
                        a.codigo === check.ambienteCodigo ||
                        a.nombre === check.ambienteCodigo,
                    );
                    const nombreHab = ambObj?.nombre || check.ambienteCodigo;
                    const hoyCajaStr = new Date().toISOString().split("T")[0];
                    const movIngreso: MovimientoCaja = {
                      id: `c-${Date.now()}`,
                      tipo: "ingreso",
                      fecha: hoyCajaStr,
                      categoria: "Hospedaje",
                      detalle: `${nombreHab} - ${check.huespedNombre}`,
                      monto: check.saldoPendiente,
                      metodo: formCheckInPago,
                      comprobanteUrl: formCheckInComprobante || undefined,
                      estadiaVinculada: check.reservaId || nuevaEstadia.id,
                    };
                    setCajaMovimientos((prev) => [movIngreso, ...prev]);
                    try {
                      await supabase.from("movimientos_caja").insert({
                        tipo: "ingreso",
                        fecha: hoyCajaStr,
                        categoria: "Hospedaje",
                        detalle: movIngreso.detalle,
                        monto: movIngreso.monto,
                        metodo: movIngreso.metodo,
                        comprobante_url: formCheckInComprobante || null,
                        estadia_vinculada: check.reservaId || nuevaEstadia.id,
                      });
                    } catch (e) {
                      console.warn(e);
                    }
                  }

                  setEstadias((prev) => [
                    nuevaEstadia,
                    ...prev.filter((e) => e.id !== check.estadiaId),
                  ]);

                  // 3. Ocupar habitación
                  setAmbientes((prev) =>
                    prev.map((a) =>
                      a.codigo === check.ambienteCodigo ||
                      a.nombre === check.ambienteCodigo ||
                      check.ambienteCodigo.includes(a.codigo)
                        ? {
                            ...a,
                            estado: "ocupada",
                            huespedActual: check.huespedNombre,
                            codigoEstadia: nuevaEstadia.codigoEstadia,
                          }
                        : a,
                    ),
                  );

                  // 4. Actualizar o registrar huésped
                  setHuespedes((prev) => {
                    const yaExiste = prev.find(
                      (h) =>
                        h.nombre.toLowerCase() ===
                        check.huespedNombre.toLowerCase(),
                    );
                    if (yaExiste) {
                      return prev.map((h) =>
                        h.id === yaExiste.id
                          ? {
                              ...h,
                              documento: docFinal,
                              codigoEstadiaActiva: nuevaEstadia.codigoEstadia,
                              fotocopiaRecibida: formCheckInFotocopia,
                            }
                          : h,
                      );
                    } else {
                      const nuevoH: Huesped = {
                        id: `h-${Date.now()}`,
                        codigo: `HU-${String(prev.length + 1).padStart(4, "0")}`,
                        nombre: check.huespedNombre,
                        documento: docFinal,
                        contacto: check.contacto || "Sin teléfono",
                        estadiasTotal: 1,
                        montoAcumulado: 0,
                        codigoEstadiaActiva: nuevaEstadia.codigoEstadia,
                        fotocopiaRecibida: formCheckInFotocopia,
                      };
                      return [nuevoH, ...prev];
                    }
                  });

                  setShowCheckInModal(null);
                  mostrarNotificacion(
                    `✓ Check-in completado para ${check.huespedNombre}. ${check.ambienteCodigo} ahora está OCUPADA.`,
                  );

                  try {
                    if (check.reservaId) {
                      await supabase
                        .from("reservas")
                        .update({
                          estado: "en_curso",
                          documento: docFinal,
                          ...(pagoConfirmadoAhora
                            ? { estado_pago: "confirmada" }
                            : {}),
                        })
                        .eq("id", check.reservaId);
                    }
                    await supabase
                      .from("ambientes")
                      .update({ estado: "ocupada" })
                      .or(
                        `codigo.eq.${check.ambienteCodigo},nombre.eq.${check.ambienteCodigo}`,
                      );
                    await supabase.from("estadias").insert({
                      codigo_estadia: nuevaEstadia.codigoEstadia,
                      huesped_nombre: check.huespedNombre,
                      documento: docFinal,
                      contacto: check.contacto,
                      ambiente_codigo: check.ambienteCodigo,
                      fecha_entrada: check.fechaEntrada,
                      fecha_salida: check.fechaSalida,
                      estado: "en_curso",
                      fotocopia_recibida: formCheckInFotocopia,
                    });
                  } catch (e) {
                    console.warn(e);
                  }
                }}
                className="px-5 py-2.5 rounded-xl bg-[#E0A526] hover:bg-[#F28C38] text-[#1E140C] font-bold text-xs shadow cursor-pointer"
              >
                ✓ Confirmar Check-in e Ingreso
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 16. MODAL DE CHECK-OUT Y ASIGNACIÓN AUTOMÁTICA A LIMPIEZA */}
      {showCheckOutWarning && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#24170E] border border-[#5A3418] rounded-3xl p-6 text-[#F5EBDC] space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#3D2817] pb-3">
              <h3 className="font-['Young_Serif',serif] text-2xl text-[#C2570C]">
                Salida / Check-out
              </h3>
              <button
                onClick={() => setShowCheckOutWarning(null)}
                className="text-[#C9B096] hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-3 bg-[#1E140C] border border-[#3D2817] rounded-xl text-xs space-y-1">
              <p className="text-white font-bold text-sm">
                {showCheckOutWarning.huespedNombre}
              </p>
              <p className="text-[#E0A526] font-semibold">
                Habitación: {showCheckOutWarning.ambienteCodigo}
              </p>
              <p className="text-[#C9B096]">
                Estadía: {showCheckOutWarning.fechaEntrada} al{" "}
                {showCheckOutWarning.fechaSalida}
              </p>
              {showCheckOutWarning.saldoPendiente > 0 && (
                <p className="text-[#F28C38] font-bold">
                  ⚠️ Saldo pendiente de pago: Bs{" "}
                  {showCheckOutWarning.saldoPendiente}
                </p>
              )}
            </div>

            <div className="space-y-3 text-xs">
              <label className="flex items-center gap-2.5 p-3 bg-[#1E140C] rounded-xl border border-[#3D2817] cursor-pointer">
                <input
                  type="checkbox"
                  checked={formCheckOutLlave}
                  onChange={(e) => setFormCheckOutLlave(e.target.checked)}
                  className="w-4 h-4 rounded text-[#E0A526] accent-[#E0A526]"
                />
                <span className="text-xs font-semibold text-[#F5EBDC]">
                  Llaves de habitación entregadas en recepción
                </span>
              </label>

              <label className="flex items-center gap-2.5 p-3 bg-[#1E140C] rounded-xl border border-[#3D2817] cursor-pointer">
                <input
                  type="checkbox"
                  checked={formCheckOutHabitacionOk}
                  onChange={(e) =>
                    setFormCheckOutHabitacionOk(e.target.checked)
                  }
                  className="w-4 h-4 rounded text-[#E0A526] accent-[#E0A526]"
                />
                <span className="text-xs font-semibold text-[#F5EBDC]">
                  Revisión de habitación completada (sin daños)
                </span>
              </label>

              {checkoutErrorPago && !estaEstadiaPagada(showCheckOutWarning) && (
                <div className="p-3.5 rounded-xl bg-rose-950/70 border border-rose-500 text-rose-200 space-y-2.5">
                  <p className="font-bold text-rose-400 text-xs">
                    Pago pendiente detectado
                  </p>
                  <p className="text-[11px]">
                    No se encontró ningún pago confirmado en Caja ni en la
                    reserva para{" "}
                    <strong>{showCheckOutWarning.ambienteCodigo}</strong>. Debes
                    registrar el pago antes de completar el Check-out.
                  </p>
                  {!mostrarPagoEnCheckout && (
                    <button
                      type="button"
                      onClick={() => setMostrarPagoEnCheckout(true)}
                      className="px-4 py-2 rounded-xl bg-[#E0A526] hover:bg-[#F28C38] text-[#1E140C] font-bold text-xs shadow cursor-pointer"
                    >
                      Pagar reserva / estadía
                    </button>
                  )}
                </div>
              )}

              {mostrarPagoEnCheckout && (
                <div className="p-3.5 rounded-xl bg-[#1E140C] border border-[#E0A526]/60 space-y-3">
                  <p className="text-xs font-bold text-[#E0A526]">
                    Registrar pago para liberar Check-out
                  </p>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[11px] text-[#C9B096] mb-1">
                        Monto (Bs) *
                      </label>
                      <input
                        type="number"
                        value={formCheckoutMonto}
                        onChange={(e) => setFormCheckoutMonto(e.target.value)}
                        className="w-full bg-[#24170E] border border-[#3D2817] rounded-xl px-3 py-1.5 text-xs text-white outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#C9B096] mb-1">
                        Método *
                      </label>
                      <select
                        value={formCheckoutMetodo}
                        onChange={(e) =>
                          setFormCheckoutMetodo(e.target.value as any)
                        }
                        className="w-full bg-[#24170E] border border-[#3D2817] rounded-xl px-3 py-1.5 text-xs text-[#E0A526] outline-none"
                      >
                        <option value="Efectivo">Efectivo</option>
                        <option value="Pago QR (Presencial)">Pago QR</option>
                      </select>
                    </div>
                  </div>

                  {formCheckoutMetodo === "Pago QR (Presencial)" && (
                    <div>
                      <label className="block text-[11px] text-[#C9B096] mb-1">
                        Foto de comprobante QR *
                      </label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            setFormCheckoutComprobante(
                              URL.createObjectURL(e.target.files[0]),
                            );
                          }
                        }}
                        className="text-xs text-[#C9B096]"
                      />
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={async () => {
                      const est = showCheckOutWarning;
                      const montoNum = parseFloat(formCheckoutMonto) || 0;
                      if (montoNum <= 0) {
                        mostrarNotificacion(
                          "Ingresa un monto válido para el pago.",
                        );
                        return;
                      }
                      const resVinc = encontrarReservaDeEstadia(est);
                      const ambObj = ambientes.find(
                        (a) =>
                          a.codigo === est.ambienteCodigo ||
                          a.nombre === est.ambienteCodigo,
                      );
                      const nombreHab = ambObj?.nombre || est.ambienteCodigo;
                      const hoyStr = new Date().toISOString().split("T")[0];

                      const nuevoIng: MovimientoCaja = {
                        id: `c-${Date.now()}`,
                        tipo: "ingreso",
                        fecha: hoyStr,
                        categoria: "Hospedaje",
                        detalle: `${nombreHab} - ${est.huespedNombre}`,
                        monto: montoNum,
                        metodo: formCheckoutMetodo,
                        comprobanteUrl: formCheckoutComprobante || undefined,
                        estadiaVinculada: resVinc?.id || est.id,
                      };

                      setCajaMovimientos((prev) => [nuevoIng, ...prev]);
                      setEstadias((prev) =>
                        prev.map((x) =>
                          x.id === est.id ? { ...x, saldoPendiente: 0 } : x,
                        ),
                      );
                      setShowCheckOutWarning({ ...est, saldoPendiente: 0 });
                      if (resVinc) {
                        setReservas((prev) =>
                          prev.map((r) =>
                            r.id === resVinc.id
                              ? { ...r, estadoPago: "confirmada" }
                              : r,
                          ),
                        );
                      }

                      setCheckoutErrorPago(false);
                      setMostrarPagoEnCheckout(false);
                      mostrarNotificacion(
                        `✓ Pago de Bs ${montoNum} registrado en Caja para ${nombreHab}. Ya puedes confirmar el Check-out.`,
                      );

                      try {
                        await supabase.from("movimientos_caja").insert({
                          tipo: "ingreso",
                          fecha: hoyStr,
                          categoria: "Hospedaje",
                          detalle: nuevoIng.detalle,
                          monto: montoNum,
                          metodo: formCheckoutMetodo,
                          comprobante_url: formCheckoutComprobante || null,
                          estadia_vinculada: resVinc?.id || est.id,
                        });
                        await supabase
                          .from("estadias")
                          .update({ saldo_pendiente: 0 })
                          .eq("id", est.id);
                        if (resVinc) {
                          await supabase
                            .from("reservas")
                            .update({ estado_pago: "confirmada" })
                            .eq("id", resVinc.id);
                        }
                      } catch (err) {
                        console.warn(err);
                      }
                    }}
                    className="w-full py-2 rounded-xl bg-[#2F7D4F] hover:bg-[#389960] text-white font-bold text-xs shadow cursor-pointer"
                  >
                    ✓ Confirmar Pago y Registrar en Caja
                  </button>
                </div>
              )}

              <div className="p-3 rounded-xl bg-[#2D1E12] border border-[#5A3418] text-[11px] text-[#6DB7D9]">
                Al confirmar la salida, la habitación{" "}
                {showCheckOutWarning.ambienteCodigo} pasará automáticamente a
                estado <strong>EN LIMPIEZA</strong> y se creará la orden de
                preparación.
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#3D2817]">
              <button
                onClick={() => setShowCheckOutWarning(null)}
                className="px-4 py-2 rounded-xl bg-[#2D1E12] text-xs font-semibold text-[#C9B096] cursor-pointer"
              >
                Cancelar
              </button>
              <button
                onClick={async () => {
                  const est = showCheckOutWarning;
                  if (!estaEstadiaPagada(est)) {
                    setCheckoutErrorPago(true);
                    mostrarNotificacion(
                      "No se puede confirmar Check-out: la reserva/estadía no tiene pago confirmado.",
                    );
                    return;
                  }

                  // 1. Finalizar estadía
                  setEstadias((prev) =>
                    prev.map((e) =>
                      e.id === est.id ? { ...e, estado: "finalizada" } : e,
                    ),
                  );

                  // 2. Finalizar reserva si existe
                  setReservas((prev) =>
                    prev.map((r) =>
                      r.huespedNombre.toLowerCase() ===
                        est.huespedNombre.toLowerCase() &&
                      r.estado === "en_curso"
                        ? { ...r, estado: "finalizada" }
                        : r,
                    ),
                  );

                  // 3. Habitación a Limpieza
                  setAmbientes((prev) =>
                    prev.map((a) =>
                      a.codigo === est.ambienteCodigo ||
                      a.nombre === est.ambienteCodigo ||
                      est.ambienteCodigo.includes(a.codigo)
                        ? {
                            ...a,
                            estado: "limpieza",
                            huespedActual: undefined,
                            codigoEstadia: undefined,
                          }
                        : a,
                    ),
                  );

                  // 4. Crear tarea de limpieza automática
                  const nuevaLimpieza: TareaLimpieza = {
                    id: `t-out-${Date.now()}`,
                    ambienteCodigo: est.ambienteCodigo,
                    tarea: `Limpieza y desinfección completa tras salida de ${est.huespedNombre}`,
                    responsable: "Grimanez Cordero",
                    origen: "checkout",
                    estado: "pendiente",
                  };
                  setTareasLimpieza((prev) => [nuevaLimpieza, ...prev]);

                  // 5. Quitar estadía activa en huésped
                  setHuespedes((prev) =>
                    prev.map((h) =>
                      h.nombre.toLowerCase() === est.huespedNombre.toLowerCase()
                        ? {
                            ...h,
                            codigoEstadiaActiva: undefined,
                            estadiasTotal: h.estadiasTotal + 1,
                          }
                        : h,
                    ),
                  );

                  setShowCheckOutWarning(null);
                  mostrarNotificacion(
                    `✓ Check-out realizado. Habitación ${est.ambienteCodigo} enviada a LIMPIEZA.`,
                  );

                  try {
                    await supabase
                      .from("estadias")
                      .update({ estado: "finalizada" })
                      .eq("id", est.id);
                    await supabase
                      .from("ambientes")
                      .update({ estado: "limpieza" })
                      .or(
                        `codigo.eq.${est.ambienteCodigo},nombre.eq.${est.ambienteCodigo}`,
                      );
                    await supabase.from("tareas_limpieza").insert({
                      ambiente_codigo: est.ambienteCodigo,
                      tarea: `Limpieza tras salida de ${est.huespedNombre}`,
                      responsable: "Grimanez Cordero",
                      origen: "checkout",
                      estado: "pendiente",
                    });
                  } catch (e) {
                    console.warn(e);
                  }
                }}
                className="px-5 py-2.5 rounded-xl bg-[#C2570C] hover:bg-[#E0A526] hover:text-[#1E140C] text-white font-bold text-xs shadow cursor-pointer"
              >
                ✓ Confirmar Salida y Enviar a Limpieza
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 17. MODAL NUEVA ESTADÍA DIRECTA (SIN RESERVA PREVIA) */}
      {showNuevaEstadiaModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#24170E] border border-[#5A3418] rounded-3xl p-6 text-[#F5EBDC] space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#3D2817] pb-3">
              <h3 className="font-['Young_Serif',serif] text-2xl text-[#E0A526]">
                Nueva estadía directa
              </h3>
              <button
                onClick={() => setShowNuevaEstadiaModal(false)}
                className="text-[#C9B096] hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Habitación libre *
                </label>
                {(() => {
                  const libresEst = ambientes.filter(
                    (a) =>
                      a.estado === "disponible" &&
                      !estaAmbienteOcupadoEnFechas(
                        a,
                        estDirectaEntrada,
                        estDirectaSalida,
                      ),
                  );
                  return (
                    <select
                      value={estDirectaAmbienteId}
                      onChange={(e) => {
                        const idSel = e.target.value;
                        setEstDirectaAmbienteId(idSel);
                        const ambObj = ambientes.find((a) => a.id === idSel);
                        if (ambObj) {
                          const noches = Math.max(
                            1,
                            Math.round(
                              (new Date(
                                estDirectaSalida + "T00:00:00",
                              ).getTime() -
                                new Date(
                                  estDirectaEntrada + "T00:00:00",
                                ).getTime()) /
                                86400000,
                            ),
                          );
                          setEstDirectaMonto(
                            String(noches * ambObj.tarifa_base),
                          );
                        }
                      }}
                      className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-[#F5EBDC]"
                    >
                      {libresEst.length === 0 ? (
                        <option value="">No hay habitaciones libres</option>
                      ) : (
                        libresEst.map((a) => (
                          <option key={a.id} value={a.id}>
                            {a.nombre || a.codigo} — {tipoHabitacionReal(a)}
                          </option>
                        ))
                      )}
                    </select>
                  );
                })()}
              </div>

              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Elegir huésped registrado (opcional):
                </label>
                <select
                  onChange={(e) => {
                    const h = huespedes.find((x) => x.id === e.target.value);
                    if (h) {
                      setEstDirectaHuesped(h.nombre);
                      setEstDirectaDoc(h.documento);
                      setEstDirectaTel(h.contacto);
                    }
                  }}
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-[#E0A526] outline-none"
                >
                  <option value="">
                    — Seleccionar existente o escribir nuevo —
                  </option>
                  {huespedes.map((h) => (
                    <option key={h.id} value={h.id}>
                      {h.nombre} · CI: {h.documento}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[#C9B096] mb-1 font-semibold">
                  Nombre completo del huésped *
                </label>
                <input
                  type="text"
                  value={estDirectaHuesped}
                  onChange={(e) => setEstDirectaHuesped(e.target.value)}
                  placeholder="Ej. María López"
                  className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    Carnet / Documento (CI) *
                  </label>
                  <input
                    type="text"
                    value={estDirectaDoc}
                    onChange={(e) => setEstDirectaDoc(e.target.value)}
                    placeholder="Ej. 5849201 TJ"
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    Teléfono / WhatsApp
                  </label>
                  <input
                    type="text"
                    value={estDirectaTel}
                    onChange={(e) => setEstDirectaTel(e.target.value)}
                    placeholder="Ej. 71829304"
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    Entrada *
                  </label>
                  <input
                    type="date"
                    value={estDirectaEntrada}
                    onChange={(e) => setEstDirectaEntrada(e.target.value)}
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-2.5 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    Salida *
                  </label>
                  <input
                    type="date"
                    value={estDirectaSalida}
                    onChange={(e) => setEstDirectaSalida(e.target.value)}
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-2.5 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-[#C9B096] mb-1 font-semibold">
                    Personas
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={6}
                    value={estDirectaPersonas}
                    onChange={(e) =>
                      setEstDirectaPersonas(Number(e.target.value))
                    }
                    className="w-full bg-[#1E140C] border border-[#3D2817] rounded-xl px-2.5 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2.5 p-3 bg-[#1E140C] rounded-xl border border-[#3D2817] cursor-pointer">
                <input
                  type="checkbox"
                  checked={estDirectaFotocopia}
                  onChange={(e) => setEstDirectaFotocopia(e.target.checked)}
                  className="w-4 h-4 accent-[#E0A526]"
                />
                <span className="text-xs font-semibold text-[#F5EBDC]">
                  Fotocopia de Carnet recibida
                </span>
              </label>

              <div className="p-3 rounded-xl bg-[#1E140C] border border-[#5A3418] space-y-2.5">
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[#E0A526] mb-1 font-bold">
                      Estado de pago *
                    </label>
                    <select
                      value={estDirectaPago}
                      onChange={(e) => setEstDirectaPago(e.target.value as any)}
                      className="w-full bg-[#24170E] border border-[#3D2817] rounded-xl px-2.5 py-2 text-xs text-[#F5EBDC]"
                    >
                      <option value="pendiente">
                        Pendiente hasta Check-out
                      </option>
                      <option value="Efectivo">
                        Confirmar pago en Efectivo
                      </option>
                      <option value="Pago QR (Presencial)">
                        Confirmar pago QR
                      </option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[#C9B096] mb-1 font-semibold">
                      Monto total (Bs)
                    </label>
                    <input
                      type="number"
                      value={estDirectaMonto}
                      onChange={(e) => setEstDirectaMonto(e.target.value)}
                      className="w-full bg-[#24170E] border border-[#3D2817] rounded-xl px-2.5 py-2 text-xs text-white"
                    />
                  </div>
                </div>

                {estDirectaPago === "Pago QR (Presencial)" && (
                  <div>
                    <label className="block text-[11px] text-[#C9B096] mb-1">
                      Foto de comprobante QR:
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          setEstDirectaComprobante(
                            URL.createObjectURL(e.target.files[0]),
                          );
                        }
                      }}
                      className="text-xs text-[#C9B096]"
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#3D2817]">
              <button
                onClick={() => setShowNuevaEstadiaModal(false)}
                className="px-4 py-2 rounded-xl bg-[#2D1E12] text-xs font-semibold text-[#C9B096] cursor-pointer"
              >
                Cancelar
              </button>
              <button
                onClick={async () => {
                  if (!estDirectaHuesped.trim() || !estDirectaAmbienteId) {
                    mostrarNotificacion(
                      "Completa el nombre del huésped y selecciona una habitación libre.",
                    );
                    return;
                  }
                  const amb = ambientes.find(
                    (a) => a.id === estDirectaAmbienteId,
                  );
                  if (!amb) return;

                  const docFinal = estDirectaDoc.trim() || "Sin doc";
                  const montoNum =
                    parseFloat(estDirectaMonto) || amb.tarifa_base || 300;
                  const pagada = estDirectaPago !== "pendiente";
                  const nombreHab = amb.nombre || amb.codigo;
                  const codigoEst = `AS-${Date.now().toString().slice(-4)}`;
                  const estId = `est-${Date.now()}`;
                  const resId = `res-dir-${Date.now()}`;

                  const nuevaEst: Estadia = {
                    id: estId,
                    codigoEstadia: codigoEst,
                    huespedNombre: estDirectaHuesped.trim(),
                    documento: docFinal,
                    contacto: estDirectaTel.trim() || "Sin teléfono",
                    ambienteCodigo: nombreHab,
                    fechaEntrada: estDirectaEntrada,
                    fechaSalida: estDirectaSalida,
                    personas: estDirectaPersonas || 1,
                    saldoPendiente: pagada ? 0 : montoNum,
                    estado: "en_curso",
                    fotocopiaRecibida: estDirectaFotocopia,
                  };

                  const nuevaRes: Reserva = {
                    id: resId,
                    codigo: `RES-${amb.codigo}-${Date.now().toString().slice(-4)}`,
                    ambienteId: amb.id,
                    ambienteCodigo: nombreHab,
                    huespedNombre: estDirectaHuesped.trim(),
                    documento: docFinal,
                    contacto: estDirectaTel.trim(),
                    fechaEntrada: estDirectaEntrada,
                    fechaSalida: estDirectaSalida,
                    estado: "en_curso",
                    estadoPago: pagada ? "confirmada" : "pendiente",
                    montoTotal: montoNum,
                  };

                  setEstadias((prev) => [nuevaEst, ...prev]);
                  setReservas((prev) => [nuevaRes, ...prev]);
                  setAmbientes((prev) =>
                    prev.map((a) =>
                      a.id === amb.id
                        ? {
                            ...a,
                            estado: "ocupada",
                            huespedActual: estDirectaHuesped.trim(),
                            codigoEstadia: codigoEst,
                          }
                        : a,
                    ),
                  );
                  setHuespedes((prev) => {
                    const ex = prev.find(
                      (h) =>
                        h.nombre.toLowerCase() ===
                        estDirectaHuesped.trim().toLowerCase(),
                    );
                    if (ex) {
                      return prev.map((h) =>
                        h.id === ex.id
                          ? {
                              ...h,
                              documento: docFinal,
                              codigoEstadiaActiva: codigoEst,
                              fotocopiaRecibida: estDirectaFotocopia,
                            }
                          : h,
                      );
                    }
                    return [
                      {
                        id: `h-${Date.now()}`,
                        codigo: `HU-${String(prev.length + 1).padStart(4, "0")}`,
                        nombre: estDirectaHuesped.trim(),
                        documento: docFinal,
                        contacto: estDirectaTel.trim() || "Sin teléfono",
                        estadiasTotal: 1,
                        montoAcumulado: 0,
                        codigoEstadiaActiva: codigoEst,
                        fotocopiaRecibida: estDirectaFotocopia,
                      },
                      ...prev,
                    ];
                  });

                  if (pagada) {
                    const hoyCajaStr = new Date().toISOString().split("T")[0];
                    const mov: MovimientoCaja = {
                      id: `c-${Date.now()}`,
                      tipo: "ingreso",
                      fecha: hoyCajaStr,
                      categoria: "Hospedaje",
                      detalle: `${nombreHab} - ${estDirectaHuesped.trim()}`,
                      monto: montoNum,
                      metodo: estDirectaPago,
                      comprobanteUrl: estDirectaComprobante || undefined,
                      estadiaVinculada: resId,
                    };
                    setCajaMovimientos((prev) => [mov, ...prev]);
                    try {
                      await supabase.from("movimientos_caja").insert({
                        tipo: "ingreso",
                        fecha: hoyCajaStr,
                        categoria: "Hospedaje",
                        detalle: mov.detalle,
                        monto: montoNum,
                        metodo: mov.metodo,
                        comprobante_url: estDirectaComprobante || null,
                        estadia_vinculada: resId,
                      });
                    } catch (err) {
                      console.warn(err);
                    }
                  }

                  setShowNuevaEstadiaModal(false);
                  mostrarNotificacion(
                    `✓ Estadía directa iniciada para ${estDirectaHuesped.trim()} en ${nombreHab}.`,
                  );

                  try {
                    await supabase
                      .from("ambientes")
                      .update({ estado: "ocupada" })
                      .eq("id", amb.id);
                    await supabase.from("estadias").insert({
                      codigo_estadia: codigoEst,
                      huesped_nombre: estDirectaHuesped.trim(),
                      documento: docFinal,
                      contacto: estDirectaTel.trim(),
                      ambiente_codigo: nombreHab,
                      fecha_entrada: estDirectaEntrada,
                      fecha_salida: estDirectaSalida,
                      personas: estDirectaPersonas || 1,
                      saldo_pendiente: pagada ? 0 : montoNum,
                      estado: "en_curso",
                      fotocopia_recibida: estDirectaFotocopia,
                    });
                    await supabase.from("reservas").insert({
                      codigo: nuevaRes.codigo,
                      ambiente_id: amb.id,
                      ambiente_codigo: nombreHab,
                      huesped_nombre: estDirectaHuesped.trim(),
                      documento: docFinal,
                      contacto: estDirectaTel.trim(),
                      fecha_entrada: estDirectaEntrada,
                      fecha_salida: estDirectaSalida,
                      estado: "en_curso",
                      estado_pago: pagada ? "confirmada" : "pendiente",
                      total: montoNum,
                    });
                  } catch (err) {
                    console.warn(err);
                  }
                }}
                className="px-5 py-2.5 rounded-xl bg-[#E0A526] hover:bg-[#F28C38] text-[#1E140C] font-bold text-xs shadow cursor-pointer"
              >
                ✓ Registrar Ingreso Directo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
