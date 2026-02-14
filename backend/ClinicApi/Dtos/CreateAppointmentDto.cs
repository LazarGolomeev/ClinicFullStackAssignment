using System.ComponentModel.DataAnnotations;

namespace ClinicApi.Dtos;

public class CreateAppointmentDto
{
    [Required]
    public int PatientId { get; set; }

    [Required]
    public DateTime StartDateTime { get; set; }

    [Required, MaxLength(100)]
    public string Dentist { get; set; } = string.Empty;

    [Required, MaxLength(100)]
    public string Treatment { get; set; } = string.Empty;

    [Range(5, 600)]
    public int DurationMinutes { get; set; }
}
