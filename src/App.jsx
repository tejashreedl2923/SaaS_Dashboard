import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import { NotificationProvider } from "./context/NotificationContext";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import { AppProvider } from "./components/AppContext";
import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import Customers from "./pages/Customers";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

function App() {

  const [collapsed, setCollapsed] = useState(false);

  return (

  <NotificationProvider>

<AppProvider>
  <BrowserRouter>

    <div className="flex h-screen bg-slate-950">

      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      />

      <div className="flex flex-col flex-1 overflow-hidden">

        <Navbar
          collapsed={collapsed}
          setCollapsed={setCollapsed}
        />

        <main className="flex-1 overflow-y-auto bg-slate-900 p-8">

          <Routes>

            <Route path="/" element={<Dashboard />} />

            <Route path="/analytics" element={<Analytics />} />

            <Route path="/customers" element={<Customers />} />

            <Route path="/reports" element={<Reports />} />

            <Route path="/settings" element={<Settings />} />

          </Routes>

        </main>

      </div>

    </div>

  </BrowserRouter>

</AppProvider>

</NotificationProvider>

  );

}

export default App;