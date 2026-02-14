import { useState } from "react";
import { useAppDispatch } from "../app/hooks";
import { fetchPatient } from "../features/patients/patientsSlice";
import "./forms.css";

export default function LoadPatientForm() {
  const dispatch = useAppDispatch();
  const [patientIdToLoad, setPatientIdToLoad] = useState("");

  return (
    <section className="card-section">
      <h2>Load Patient by ID</h2>
      <div className="inline-row">
        <input
          placeholder="Patient ID"
          value={patientIdToLoad}
          onChange={(e) => setPatientIdToLoad(e.target.value)}
        />
        <button
          onClick={async () => {
            const id = Number(patientIdToLoad);
            await dispatch(fetchPatient(id));
          }}
          disabled={!patientIdToLoad.trim()}
        >
          Load
        </button>
      </div>
    </section>
  );
}
