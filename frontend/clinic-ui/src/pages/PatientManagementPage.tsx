import { useCallback, useEffect, useState } from "react";
import { useAppDispatch } from "../app/hooks";
import CreatePatientForm from "../components/CreatePatientForm";
import Modal from "../components/Modal";
import { fetchPatient } from "../features/patients/patientsSlice";
import type { PatientListItem } from "../types/domain";
import "../components/forms.css";
import "./PatientManagementPage.css";

const API_BASE = import.meta.env.VITE_API_BASE_URL as string;

type PatientManagementPageProps = {
  onOpenPatientDetails: () => void;
};

export default function PatientManagementPage({
  onOpenPatientDetails,
}: PatientManagementPageProps) {
  const dispatch = useAppDispatch();
  const [patients, setPatients] = useState<PatientListItem[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "failed">("idle");
  const [error, setError] = useState<string | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const loadPatients = useCallback(async () => {
    try {
      setStatus("loading");
      setError(null);

      const res = await fetch(`${API_BASE}/patients`);
      if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(text || "Failed to load patients");
      }

      const data = (await res.json()) as PatientListItem[];
      setPatients(data);
      setStatus("idle");
    } catch (err) {
      setStatus("failed");
      setPatients([]);
      setError(err instanceof Error ? err.message : "Failed to load patients");
    }
  }, []);

  useEffect(() => {
    void loadPatients();
  }, [loadPatients]);

  return (
    <section className="card-section">
      <div className="section-header">
        <h2 className="section-title">Patient Management</h2>
        <button type="button" onClick={() => setIsCreateOpen(true)}>
          Create New Patient
        </button>
      </div>

      {status === "loading" && <p>Loading patients...</p>}
      {error && <p className="text-danger">{error}</p>}

      {status !== "loading" && !error && patients.length === 0 && (
        <p>No patients found.</p>
      )}

      {patients.length > 0 && (
        <ul className="patient-list">
          {patients.map((patient) => (
            <li key={patient.id} className="patient-list-item">
              <button
                type="button"
                className="patient-link"
                onClick={async () => {
                  await dispatch(fetchPatient(patient.id));
                  onOpenPatientDetails();
                }}
              >
                <div className="patient-information">
                  <span className="patient-name">{patient.fullName}</span>
                  <span className="patient-address">{patient.address}</span>
                </div>
                <img
                  src={`${import.meta.env.VITE_API_BASE_URL}${patient.photoUrl}`}
                  alt={`${patient.fullName}'s photo`}
                  className="patient-photo"
                />
              </button>
            </li>
          ))}
        </ul>
      )}

      <Modal
        title="Create New Patient"
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
      >
        <CreatePatientForm
          compact
          showTitle={false}
          autoLoadPatient={false}
          onCreated={async (patientId) => {
            await dispatch(fetchPatient(patientId));
            setIsCreateOpen(false);
            await loadPatients();
            onOpenPatientDetails();
          }}
        />
      </Modal>
    </section>
  );
}
