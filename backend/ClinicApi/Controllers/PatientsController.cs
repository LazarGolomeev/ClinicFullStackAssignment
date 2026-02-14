using ClinicApi.Data;
using ClinicApi.Dtos;
using ClinicApi.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ClinicApi.Controllers;

[ApiController]
[Route("patients")]
public class PatientsController : ControllerBase
{
   private readonly AppDbContext _db;
    private readonly IWebHostEnvironment _env;

    public PatientsController(AppDbContext db, IWebHostEnvironment env)
    {
        _db = db;
        _env = env;
    }

    [HttpPost]
    [Consumes("multipart/form-data")]
    public async Task<ActionResult<Patient>> CreatePatient([FromForm] CreatePatientRequest req)
    {
        var patient = new Patient
        {
            FullName = req.FullName.Trim(),
            Address = req.Address.Trim()
        };

        if (req.Photo is not null && req.Photo.Length > 0)
        {
            var uploads = Path.Combine(_env.WebRootPath ?? "wwwroot", "uploads");
            Directory.CreateDirectory(uploads);

            var safeName = $"{Guid.NewGuid():N}{Path.GetExtension(req.Photo.FileName)}";
            var filePath = Path.Combine(uploads, safeName);

            using var stream = System.IO.File.Create(filePath);
            await req.Photo.CopyToAsync(stream);

            patient.PhotoFileName = safeName;
        }

        _db.Patients.Add(patient);
        await _db.SaveChangesAsync();

        return CreatedAtAction(nameof(GetPatient), new { id = patient.Id }, patient);
    }

    // GET /patients
    [HttpGet]
    public async Task<ActionResult<IEnumerable<object>>> GetPatients()
    {
        var patients = await _db.Patients
            .OrderBy(p => p.FullName)
            .Select(p => new
            {
                p.Id,
                p.FullName,
                p.Address,
                PhotoUrl = p.PhotoFileName == null ? null : $"/uploads/{p.PhotoFileName}"
            })
            .ToListAsync();

        return Ok(patients);
    }

    // GET /patients/{id}
    [HttpGet("{id:int}")]
    public async Task<ActionResult<object>> GetPatient(int id)
    {
        var patient = await _db.Patients
            .Include(p => p.Appointments)
            .FirstOrDefaultAsync(p => p.Id == id);

        if (patient is null) return NotFound();

        return Ok(new
        {
            patient.Id,
            patient.FullName,
            patient.Address,
            PhotoUrl = patient.PhotoFileName is null ? null : $"/uploads/{patient.PhotoFileName}",
            Appointments = patient.Appointments
                .OrderBy(a => a.StartDateTime)
                .Select(a => new
                {
                    a.Id,
                    a.StartDateTime,
                    a.Dentist,
                    a.Treatment,
                    a.DurationMinutes
                })
        });
    }
}
