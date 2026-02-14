using ClinicApi.Data;
using ClinicApi.Dtos;
using ClinicApi.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Globalization;

namespace ClinicApi.Controllers;

[ApiController]
public class AppointmentsController : ControllerBase
{
    private readonly AppDbContext _db;
    public AppointmentsController(AppDbContext db) => _db = db;

    // POST /appointments
    [HttpPost("appointments")]
    public async Task<ActionResult<Appointment>> CreateAppointment([FromBody] CreateAppointmentDto dto)
    {
        var patientExists = await _db.Patients.AnyAsync(p => p.Id == dto.PatientId);
        if (!patientExists) return BadRequest(new { message = "PatientId does not exist." });

        var appt = new Appointment
        {
            PatientId = dto.PatientId,
            StartDateTime = dto.StartDateTime,
            Dentist = dto.Dentist.Trim(),
            Treatment = dto.Treatment.Trim(),
            DurationMinutes = dto.DurationMinutes
        };

        _db.Appointments.Add(appt);
        await _db.SaveChangesAsync();

        return Created($"/appointments/{appt.Id}", appt);
    }

    // GET /appointments/{patientId}
    [HttpGet("appointments/{patientId:int}")]
    public async Task<ActionResult<IEnumerable<object>>> GetAppointmentsForPatient(int patientId)
    {
        var appts = await _db.Appointments
            .Where(a => a.PatientId == patientId)
            .OrderBy(a => a.StartDateTime)
            .Select(a => new
            {
                a.Id,
                a.StartDateTime,
                a.Dentist,
                a.Treatment,
                a.DurationMinutes
            })
            .ToListAsync();

        return Ok(appts);
    }

    // GET /appointments/by-date?date=YYYY-MM-DD
    [HttpGet("appointments/by-date")]
    public async Task<ActionResult<IEnumerable<object>>> GetAppointmentsByDate([FromQuery] string date)
    {
        if (!DateOnly.TryParseExact(date, "yyyy-MM-dd", CultureInfo.InvariantCulture, DateTimeStyles.None, out var day))
        {
            return BadRequest(new { message = "Invalid date format. Use YYYY-MM-DD." });
        }

        var dayStart = day.ToDateTime(TimeOnly.MinValue);
        var nextDayStart = dayStart.AddDays(1);

        var appts = await _db.Appointments
            .Where(a => a.StartDateTime >= dayStart && a.StartDateTime < nextDayStart)
            .OrderBy(a => a.StartDateTime)
            .Select(a => new
            {
                a.Id,
                a.StartDateTime,
                a.Dentist,
                a.Treatment,
                a.DurationMinutes,
                a.PatientId,
                PatientFullName = a.Patient != null ? a.Patient.FullName : string.Empty
            })
            .ToListAsync();

        return Ok(appts);
    }
}
