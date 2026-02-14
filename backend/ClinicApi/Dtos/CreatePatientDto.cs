using System.ComponentModel.DataAnnotations;

namespace ClinicApi.Dtos;

public class CreatePatientDto
{
    [Required, MaxLength(200)]
    public string FullName { get; set; } = string.Empty;

    [Required, MaxLength(400)]
    public string Address { get; set; } = string.Empty;
}
