import { lazy, Suspense } from "react";
import { NavLink, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ENGINES } from "./engines.js";
import { Overview, EnginePage, Analytics, NetworkPage, NotFound } from "./pages.jsx";
import { pageMotion } from "./EngineTransition.jsx";
import { Loader, StatusPill } from "./components.jsx";

const World = lazy(() => import("./World.jsx"));

const NAV = [
  { to: "/", label: "Nexus Overview", icon: "◉", end: true },
  ...ENGINES.map((e) => ({ to: e.path, label: e.name, icon: e.icon })),
  { to: "/world", label: "Nexus World", icon: "◍" },
  { to: "/analytics", label: "Live Analytics", icon: "▤" },
  { to: "/network", label: "Engine Network", icon: "✦" },
];

export default function App() {
  const loc = useLocation();
  const reduced = useReducedMotion();
  return (
    <div className="app">
      <div className="particles" aria-hidden="true" />
      <aside className="sidebar no-print">
        <div className="brand">
          <span className="brand-mark">◈</span>
          <div><strong>NEXUS AI</strong><small>Regenerative Intelligence</small><small className="team">ÆTHERION<br />The Innovation Syndicate</small></div>
        </div>
        <nav aria-label="Main navigation">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
              <span className="nav-icon">{n.icon}</span>
              <span>{n.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="side-foot"><StatusPill /></div>
      </aside>
      <main className="main">
        <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
          <motion.div
            key={loc.pathname}
            className="page"
            {...pageMotion(reduced)}
          >
            <Suspense fallback={<Loader label="Loading module" />}>
              <Routes location={loc}>
                <Route path="/" element={<Overview />} />
                {ENGINES.map((e) => (
                  <Route key={e.id} path={e.path} element={<EnginePage key={e.id} engine={e} />} />
                ))}
                <Route path="/world" element={<World />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/network" element={<NetworkPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}