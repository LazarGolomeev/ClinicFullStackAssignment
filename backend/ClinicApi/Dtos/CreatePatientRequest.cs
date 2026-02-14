using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Http;

namespace ClinicApi.Dtos;

public class CreatePatientRequest
{
    [Required, MaxLength(200)]
    public string FullName { get; set; } = string.Empty;

    [Required, MaxLength(400)]
    public string Address { get; set; } = string.Empty;

    public IFormFile? Photo { get; set; }
}
