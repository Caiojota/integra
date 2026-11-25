import { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, NavLink, Navigate } from "react-router-dom";
import integraLogo from "./assets/logos/integra-lockup-navy.svg";

/**
 * Cada módulo é carregado sob demanda (code-splitting automático do Vite/Rollup):
 * o JS de "SESMT" só baixa quando o usuário clica em SESMT, não no carregamento
 * inicial do app. É assim que resolvemos o problema de "ficar pesado" conforme
 * a plataforma ganha mais módulos.
 */
const DashboardPage = lazy(() => import("./modules/dashboard/DashboardPage"));
const SesmtPage = lazy(() => import("./modules/sesmt/SesmtPage"));
const NrExplicadaPage = lazy(() => import("./modules/nr-explicada/NrExplicadaPage"));

const MODULES = [
  { path: "/dashboard", label: "Dashboard" },
  { path: "/sesmt", label: "SESMT" },
  { path: "/nr-explicada", label: "NR Explicada" },
];

function Shell() {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <nav
        style={{
          width: 220,
          background: "var(--brand)",
          padding: "var(--space-6) var(--space-4)",
          display: "flex",
          flexDirection: "column",
          gap: "var(--space-2)",
        }}
      >
        <img src={integraLogo} alt="Integra+" style={{ width: "100%", marginBottom: "var(--space-8)" }} />
        {MODULES.map((m) => (
          <NavLink
            key={m.path}
            to={m.path}
            style={({ isActive }) => ({
              color: isActive ? "var(--accent)" : "#fff",
              textDecoration: "none",
              padding: "var(--space-2) var(--space-3)",
              borderRadius: "var(--radius-md)",
              background: isActive ? "rgba(255,255,255,0.08)" : "transparent",
              fontFamily: "var(--font-sans)",
              fontWeight: isActive ? 600 : 400,
            })}
          >
            {m.label}
          </NavLink>
        ))}
      </nav>
      <main style={{ flex: 1, background: "var(--surface-100)" }}>
        <Suspense fallback={<div style={{ padding: "var(--space-8)" }}>Carregando módulo…</div>}>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/sesmt" element={<SesmtPage />} />
            <Route path="/nr-explicada" element={<NrExplicadaPage />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  );
}
