# Clinic Assignment

Full-stack clinic management app with:
- Backend: ASP.NET Core Web API + EF Core + SQLite
- Frontend: React + TypeScript + Vite + Redux Toolkit

## Prerequisites
- .NET SDK 10.x
- Node.js 20+ (or current LTS)

## Quick Start
1. Clone repository.
2. Configure frontend environment:
   - Copy `frontend/clinic-ui/.env.example` to `frontend/clinic-ui/.env`
3. Start backend:
```powershell
cd backend/ClinicApi
dotnet run
```
4. Start frontend (new terminal):
```powershell
cd frontend/clinic-ui
npm install
npm run dev
```

Frontend runs at `http://localhost:5173` by default.
Backend runs at `http://localhost:5270` by default (see launch settings).

## Database Behavior
- SQLite database file: `backend/ClinicApi/clinic.db`
- On startup, backend runs EF migrations automatically.
- If `clinic.db` is missing, it is recreated with tables on app start.

## Key API Endpoints
- `POST /patients`
- `GET /patients`
- `GET /patients/{id}`
- `POST /appointments`
- `GET /appointments/{patientId}`
- `GET /appointments/by-date?date=YYYY-MM-DD`

## Tests
Backend integration tests are in `backend/ClinicApi.Tests`.

Run all tests:
```powershell
dotnet test clinic-assignment.sln
```

Run frontend quality checks:
```powershell
cd frontend/clinic-ui
npm run lint
npm run build
```

## Known Limitations / Future Improvements
- No authentication/authorization is implemented; endpoints are open for assignment simplicity.
- Appointment overlap/conflict checks are not yet enforced (same dentist/time collisions).
- Frontend navigation uses local view state; URL-based routing (`react-router`) could improve deep-linking.
- Validation UX can be expanded with field-level inline messages and richer backend validation payloads.
- Dentist/treatment option lists are currently static in frontend code; they could be served by backend configuration endpoints.
- Automated frontend tests are not included yet; adding React Testing Library coverage would strengthen confidence.
