import { useState } from "react";
import AppointmentsPage from "./pages/AppointmentsPage";
import SideMenu, { type PageKey } from "./components/SideMenu";
import PatientManagementPage from "./pages/PatientManagementPage";
import PatientDetailsPage from "./pages/PatientDetailsPage";
import "./App.css";

export default function App() {
  const [activePage, setActivePage] = useState<PageKey>("patientManagement");

  return (
    <div className="app-shell">
      <h1 className="app-title">Clinic UI</h1>

      <div className="app-content">
        <SideMenu activePage={activePage} onSelectPage={setActivePage} />

        <main className="app-main">
          {activePage === "patientManagement" && (
            <PatientManagementPage onOpenPatientDetails={() => setActivePage("patientDetails")} />
          )}
          {activePage === "patientDetails" && (
            <PatientDetailsPage />
          )}
          {activePage === "appointments" && <AppointmentsPage />}
        </main>
      </div>
    </div>
  );
}
