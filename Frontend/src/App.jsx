import { useState } from "react";
import { T } from "./styles/theme";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import SchedulerDetail from "./pages/SchedulerDetails";

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");

  return (
    <div style={{
      display: "flex",
      width: "100vw",
      height: "100vh",
      overflow: "hidden",
      background: T.bg,
      color: T.text,
      fontFamily: "'Inter', system-ui, sans-serif",
      boxSizing: "border-box",
    }}>
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <main style={{
        flex: 1,
        height: "100vh",
        overflowY: "auto",
        overflowX: "hidden",
      }}>
        {activePage === "dashboard"
          ? <Dashboard setActivePage={setActivePage} />
          : <SchedulerDetail schedulerId={activePage} />
        }
      </main>
    </div>
  );
}