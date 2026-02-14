import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import type { RootState } from "../app/store";
import { createAppointment, fetchPatient } from "../features/patients/patientsSlice";
import "./forms.css";

const DENTIST_OPTIONS = [
  "Dr. Sarah Johnson",
  "Dr. Michael Brown",
  "Dr. Emily Davis",
  "Dr. Daniel Wilson",
] as const;

const TREATMENT_OPTIONS = [
  { label: "Cleaning", value: "Cleaning", durationMinutes: 30 },
  { label: "Filling", value: "Filling", durationMinutes: 45 },
  { label: "Extraction", value: "Extraction", durationMinutes: 60 },
  { label: "Root Canal", value: "Root Canal", durationMinutes: 90 },
] as const;

type CreateAppointmentFormProps = {
  patientId: number;
  onSuccess?: () => void;
};

export default function CreateAppointmentForm({
  patientId,
  onSuccess,
}: CreateAppointmentFormProps) {
  const dispatch = useAppDispatch();
  const patient = useAppSelector((s: RootState) => s.patients.current);

  const [startDateTime, setStartDateTime] = useState("");
  const [dentist, setDentist] = useState("");
  const [treatment, setTreatment] = useState("");
  const [appointmentStatus, setAppointmentStatus] = useState<"idle" | "loading" | "succeeded" | "failed">("idle");
  const [appointmentError, setAppointmentError] = useState<string | null>(null);
  const selectedTreatment = TREATMENT_OPTIONS.find((option) => option.value === treatment);

  return (
    <section className="card-section">
      <h2>Create Appointment</h2>
      <div className="form-grid">
        <input
          type="datetime-local"
          value={startDateTime}
          onChange={(e) => setStartDateTime(e.target.value)}
        />
        <select
          value={dentist}
          onChange={(e) => setDentist(e.target.value)}
        >
          <option value="">Select dentist</option>
          {DENTIST_OPTIONS.map((dentistOption) => (
            <option key={dentistOption} value={dentistOption}>
              {dentistOption}
            </option>
          ))}
        </select>
        <select
          value={treatment}
          onChange={(e) => setTreatment(e.target.value)}
        >
          <option value="">Select treatment</option>
          {TREATMENT_OPTIONS.map((treatmentOption) => (
            <option key={treatmentOption.value} value={treatmentOption.value}>
              {treatmentOption.label} ({treatmentOption.durationMinutes}m)
            </option>
          ))}
        </select>

        <button
          onClick={async () => {
            if (!selectedTreatment) {
              setAppointmentError("Please select a treatment.");
              setAppointmentStatus("failed");
              return;
            }

            try {
              setAppointmentStatus("loading");
              setAppointmentError(null);

              await dispatch(
                createAppointment({
                  patientId,
                  startDateTime: new Date(startDateTime).toISOString(),
                  dentist,
                  treatment,
                  durationMinutes: selectedTreatment.durationMinutes,
                })
              ).unwrap();

              setAppointmentStatus("succeeded");

              if (patient?.id === patientId) {
                await dispatch(fetchPatient(patientId));
              }

              onSuccess?.();
            } catch (err) {
              setAppointmentStatus("failed");
              setAppointmentError(err instanceof Error ? err.message : "Failed to create appointment");
            }
          }}
          disabled={
            !startDateTime.trim() ||
            !dentist.trim() ||
            !treatment.trim() ||
            appointmentStatus === "loading"
          }
        >
          {appointmentStatus === "loading" ? "Creating..." : "Create Appointment"}
        </button>

        {appointmentStatus === "succeeded" && <p className="text-success">Appointment created.</p>}
        {appointmentError && <p className="text-danger">{appointmentError}</p>}
      </div>
    </section>
  );
}
