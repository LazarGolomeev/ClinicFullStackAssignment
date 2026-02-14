using System.ComponentModel.DataAnnotations;

namespace ClinicApi.Models;

public class Patient
{
    public int Id { get; set; }

    [Required, MaxLength(200)]
    public string FullName { get; set; } = string.Empty;

    [Required, MaxLength(400)]
    public string Address { get; set; } = string.Empty;

    // We'll store just the file name/path for now
    public string? PhotoFileName { get; set; }

    public List<Appointment> Appointments { get; set; } = new();
}
