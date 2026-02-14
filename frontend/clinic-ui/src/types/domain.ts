export type Appointment = {
  id: number;
  startDateTime: string;
  dentist: string;
  treatment: string;
  durationMinutes: number;
};

export type AppointmentByDate = Appointment & {
  patientId: number;
  patientFullName: string;
};

export type PatientDetails = {
  id: number;
  fullName: string;
  address: string;
  photoUrl: string | null;
  appointments: Appointment[];
};

export type PatientListItem = {
  id: number;
  fullName: string;
  address: string;
  photoUrl: string | null;
};

// For create patient response (your API returns EF entity)
// We'll accept extra fields, but we mainly use id for navigation
export type PatientCreated = {
  id: number;
  fullName: string;
  address: string;
  photoFileName?: string | null;
};
