using System.ComponentModel.DataAnnotations;

namespace ClinicApi.Models;

public class Appointment
{
    public int Id { get; set; }

    [Required]
    public DateTime StartDateTime { get; set; }

    [Required, MaxLength(100)]
    public string Dentist { get; set; } = string.Empty;

    [Required, MaxLength(100)]
    public string Treatment { get; set; } = string.Empty;

    // e.g. Cleaning=30, Filling=45, Extraction=60 etc.
    [Range(5, 600)]
    public int DurationMinutes { get; set; }

    // FK
    public int PatientId { get; set; }
    public Patient? Patient { get; set; }
}
