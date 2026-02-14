import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import type { RootState } from "../app/store";
import { createPatient, fetchPatient } from "../features/patients/patientsSlice";
import "./forms.css";

type CreatePatientFormProps = {
  title?: string;
  showTitle?: boolean;
  compact?: boolean;
  autoLoadPatient?: boolean;
  onCreated?: (patientId: number) => void;
};

export default function CreatePatientForm({
  title = "Create New Patient",
  showTitle = true,
  compact = false,
  autoLoadPatient = true,
  onCreated,
}: CreatePatientFormProps) {
  const dispatch = useAppDispatch();
  const status = useAppSelector((s: RootState) => s.patients.status);
  const error = useAppSelector((s: RootState) => s.patients.error);

  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");
  const [photoFile, setPhotoFile] = useState<File | null>(null);

  const content = (
    <>
      {showTitle && <h2>{title}</h2>}

      <div className="form-grid">
        <input
          placeholder="Full name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />
        <input
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setPhotoFile(e.target.files?.[0] ?? null)}
        />

        <button
          onClick={async () => {
            const created = await dispatch(createPatient({ fullName, address, photoFile })).unwrap();
            if (autoLoadPatient) {
              await dispatch(fetchPatient(created.id));
            }
            onCreated?.(created.id);
          }}
          disabled={!fullName.trim() || !address.trim()}
        >
          Create
        </button>

        {status === "loading" && <p>Loading...</p>}
        {error && <p className="text-danger">{error}</p>}
      </div>
    </>
  );

  if (compact) return content;

  return <section className="card-section">{content}</section>;
}
