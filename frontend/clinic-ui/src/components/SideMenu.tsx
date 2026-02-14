import "./SideMenu.css";

type PageKey = "patientManagement" | "patientDetails" | "appointments";

type SideMenuProps = {
  activePage: PageKey;
  onSelectPage: (page: PageKey) => void;
};

export default function SideMenu({ activePage, onSelectPage }: SideMenuProps) {
  return (
    <aside className="side-menu">
      <h2 className="side-menu-title">Pages</h2>
      <div className="side-menu-list">
        <button
          type="button"
          className={`side-menu-button ${activePage === "patientManagement" ? "is-active" : ""}`}
          onClick={() => onSelectPage("patientManagement")}
        >
          Patient Management
        </button>
        <button
          type="button"
          className={`side-menu-button ${activePage === "patientDetails" ? "is-active" : ""}`}
          onClick={() => onSelectPage("patientDetails")}
        >
          Patient Details
        </button>
        <button
          type="button"
          className={`side-menu-button ${activePage === "appointments" ? "is-active" : ""}`}
          onClick={() => onSelectPage("appointments")}
        >
          Appointments by Date
        </button>
      </div>
    </aside>
  );
}

export type { PageKey };
