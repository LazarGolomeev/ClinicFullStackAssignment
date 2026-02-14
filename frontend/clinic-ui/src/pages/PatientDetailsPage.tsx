import { useState } from "react";
import { useAppSelector } from "../app/hooks";
import type { RootState } from "../app/store";
import CreateAppointmentForm from "../components/CreateAppointmentForm";
import LoadPatientForm from "../components/LoadPatientForm";
import Modal from "../components/Modal";
import PatientDetailsSection from "../components/PatientDetailsSection";

export default function PatientDetailsPage() {
  const patient = useAppSelector((s: RootState) => s.patients.current);
  const [isCreateAppointmentOpen, setIsCreateAppointmentOpen] = useState(false);

  return (
    <>
      <LoadPatientForm />
      <PatientDetailsSection
        patient={patient}
        onCreateAppointmentClick={() => setIsCreateAppointmentOpen(true)}
      />

      <Modal
        title="Create Appointment"
        isOpen={isCreateAppointmentOpen}
        onClose={() => setIsCreateAppointmentOpen(false)}
      >
        {patient ? (
          <CreateAppointmentForm
            patientId={patient.id}
            onSuccess={() => setIsCreateAppointmentOpen(false)}
          />
        ) : (
          <p>Load a patient before creating an appointment.</p>
        )}
      </Modal>
    </>
  );
}
