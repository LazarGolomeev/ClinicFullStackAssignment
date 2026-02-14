import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { PatientDetails, PatientCreated } from "../../types/domain";

const API_BASE = import.meta.env.VITE_API_BASE_URL as string;

type PatientsState = {
  current: PatientDetails | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
};

const initialState: PatientsState = {
  current: null,
  status: "idle",
  error: null,
};

export const createPatient = createAsyncThunk<
  PatientCreated,
  { fullName: string; address: string; photoFile?: File | null }
>("patients/createPatient", async ({ fullName, address, photoFile }) => {
  const formData = new FormData();
  formData.append("FullName", fullName);
  formData.append("Address", address);
  if (photoFile) formData.append("Photo", photoFile); // matches backend DTO property

  const res = await fetch(`${API_BASE}/patients`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(text || "Failed to create patient");
  }

  return res.json();
});

export const fetchPatient = createAsyncThunk<PatientDetails, number>(
  "patients/fetchPatient",
  async (id) => {
    const res = await fetch(`${API_BASE}/patients/${id}`);
    if (!res.ok) throw new Error("Failed to fetch patient");
    return res.json();
  }
);

export const createAppointment = createAsyncThunk<
  unknown,
  {
    patientId: number;
    startDateTime: string;
    dentist: string;
    treatment: string;
    durationMinutes: number;
  }
>("patients/createAppointment", async (payload) => {
  const res = await fetch(`${API_BASE}/appointments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(text || "Failed to create appointment");
  }

  return res.json();
});

const patientsSlice = createSlice({
  name: "patients",
  initialState,
  reducers: {
    clearCurrent(state) {
      state.current = null;
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPatient.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchPatient.fulfilled, (state, action: PayloadAction<PatientDetails>) => {
        state.status = "succeeded";
        state.current = action.payload;
      })
      .addCase(fetchPatient.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Unknown error";
      });
  },
});

export const { clearCurrent } = patientsSlice.actions;
export default patientsSlice.reducer;
