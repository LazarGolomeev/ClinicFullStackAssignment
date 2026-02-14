import { useCallback, useEffect, useState } from "react";
import type { AppointmentByDate } from "../types/domain";
import "../components/forms.css";
import "./AppointmentsPage.css";

const API_BASE = import.meta.env.VITE_API_BASE_URL as string;

export default function AppointmentsPage() {
  const [date, setDate] = useState("");
  const [appointments, setAppointments] = useState<AppointmentByDate[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "failed">("idle");
  const [error, setError] = useState<string | null>(null);

  const loadAppointments = useCallback(async () => {
    if (!date) {
      setAppointments([]);
      setError(null);
      setStatus("idle");
      return;
    }

    try {
      setStatus("loading");
      setError(null);

      const res = await fetch(`${API_BASE}/appointments/by-date?date=${encodeURIComponent(date)}`);
      if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(text || "Failed to fetch appointments by date");
      }

      const data = (await res.json()) as AppointmentByDate[];
      setAppointments(data);
      setStatus("idle");
    } catch (err) {
      setStatus("failed");
      setAppointments([]);
      setError(err instanceof Error ? err.message : "Failed to fetch appointments by date");
    }
  }, [date]);

  useEffect(() => {
    void loadAppointments();
  }, [loadAppointments]);

  return (
    <section className="card-section">
      <h2>Appointments by Date</h2>

      <div className="appointments-filter">
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </div>

      {error && <p className="text-danger">{error}</p>}

      {!error && date && appointments.length === 0 && status !== "loading" && (
        <p>No appointments found for this date.</p>
      )}

      {appointments.length > 0 && (
        <div className="appointments-list-wrap">
          <table className="appointments-table">
            <thead>
              <tr>
                <th>Start</th>
                <th>Patient</th>
                <th>Dentist</th>
                <th>Treatment</th>
                <th>Duration</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((appt) => (
                <tr key={appt.id}>
                  <td>{new Date(appt.startDateTime).toLocaleString()}</td>
                  <td>{appt.patientFullName} (#{appt.patientId})</td>
                  <td>{appt.dentist}</td>
                  <td>{appt.treatment}</td>
                  <td>{appt.durationMinutes}m</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
