import type { PatientDetails } from "../types/domain";
import "./forms.css";
import "./PatientDetailsSection.css";

type PatientDetailsSectionProps = {
  patient: PatientDetails | null;
  onCreateAppointmentClick: () => void;
};

export default function PatientDetailsSection({
  patient,
  onCreateAppointmentClick,
}: PatientDetailsSectionProps) {
  return (
    <section className="card-section">
      <div className="section-header">
        <h2 className="section-title">Patient Details</h2>
        <button
          type="button"
          className="icon-button"
          onClick={onCreateAppointmentClick}
          disabled={!patient}
          aria-label="Create appointment"
        >
          +
        </button>
      </div>
      {!patient ? (
        <p>No patient loaded yet.</p>
      ) : (
        <>
          <div className="patient-info">
            <div className="patient-info-text">
              <p className="patient-detiails">
                <b>Name:</b> {patient.fullName}
              </p>
              <p className="patient-detiails">
                <b>Address:</b> {patient.address}
              </p>
            </div>

            {patient.photoUrl && (
              <div className="photo-wrap photo-wrap-right">
                <img
                  src={`${import.meta.env.VITE_API_BASE_URL}${patient.photoUrl}`}
                  alt="Patient"
                  className="patient-details-photo"
                />
              </div>
            )}
          </div>

          <h3>Appointments</h3>
          {patient.appointments.length === 0 ? (
            <p>No appointments yet.</p>
          ) : (
            <ul>
              {patient.appointments.map((a) => (
                <li key={a.id}>
                  {new Date(a.startDateTime).toLocaleString()} | {a.treatment} |{" "}
                  {a.dentist} ({a.durationMinutes}m)
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  );
}
