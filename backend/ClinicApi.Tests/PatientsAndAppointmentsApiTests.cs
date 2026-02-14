using System.Net;
using System.Net.Http.Json;
using System.Text.Json;
using ClinicApi.Tests.Infrastructure;
using Xunit;

namespace ClinicApi.Tests;

public class PatientsAndAppointmentsApiTests : IClassFixture<ClinicApiFactory>
{
    private readonly HttpClient _client;

    public PatientsAndAppointmentsApiTests(ClinicApiFactory factory)
    {
        _client = factory.CreateClient();
    }

    [Fact]
    public async Task CreatePatient_ThenGetPatient_ReturnsPatientDetails()
    {
        using var form = new MultipartFormDataContent
        {
            { new StringContent("John Doe"), "FullName" },
            { new StringContent("123 Main St"), "Address" }
        };

        var createResponse = await _client.PostAsync("/patients", form);
        Assert.Equal(HttpStatusCode.Created, createResponse.StatusCode);

        using var createdJson = JsonDocument.Parse(await createResponse.Content.ReadAsStringAsync());
        var patientId = createdJson.RootElement.GetProperty("id").GetInt32();

        var detailsResponse = await _client.GetAsync($"/patients/{patientId}");
        Assert.Equal(HttpStatusCode.OK, detailsResponse.StatusCode);

        using var detailsJson = JsonDocument.Parse(await detailsResponse.Content.ReadAsStringAsync());
        Assert.Equal("John Doe", detailsJson.RootElement.GetProperty("fullName").GetString());
        Assert.Equal("123 Main St", detailsJson.RootElement.GetProperty("address").GetString());
    }

    [Fact]
    public async Task CreateAppointment_ThenGetAppointmentsForPatient_ReturnsAppointment()
    {
        var patientId = await CreatePatient("Jane Doe", "456 Second St");

        var appointmentPayload = new
        {
            patientId,
            startDateTime = "2026-03-10T10:30:00Z",
            dentist = "Dr. Sarah Johnson",
            treatment = "Cleaning",
            durationMinutes = 30
        };

        var createApptResponse = await _client.PostAsJsonAsync("/appointments", appointmentPayload);
        Assert.Equal(HttpStatusCode.Created, createApptResponse.StatusCode);

        var listResponse = await _client.GetAsync($"/appointments/{patientId}");
        Assert.Equal(HttpStatusCode.OK, listResponse.StatusCode);

        using var listJson = JsonDocument.Parse(await listResponse.Content.ReadAsStringAsync());
        var appointments = listJson.RootElement;
        Assert.Equal(JsonValueKind.Array, appointments.ValueKind);
        Assert.NotEmpty(appointments.EnumerateArray());
    }

    [Fact]
    public async Task GetAppointmentsByDate_ReturnsAppointmentsForSpecifiedDay()
    {
        var patientId = await CreatePatient("Alex Smith", "789 Third St");

        var appointmentPayload = new
        {
            patientId,
            startDateTime = "2026-04-15T09:00:00Z",
            dentist = "Dr. Emily Davis",
            treatment = "Filling",
            durationMinutes = 45
        };

        var createApptResponse = await _client.PostAsJsonAsync("/appointments", appointmentPayload);
        Assert.Equal(HttpStatusCode.Created, createApptResponse.StatusCode);

        var dateResponse = await _client.GetAsync("/appointments/by-date?date=2026-04-15");
        Assert.Equal(HttpStatusCode.OK, dateResponse.StatusCode);

        using var dateJson = JsonDocument.Parse(await dateResponse.Content.ReadAsStringAsync());
        var appointments = dateJson.RootElement.EnumerateArray().ToList();
        Assert.NotEmpty(appointments);
        Assert.Contains(appointments, a => a.GetProperty("patientId").GetInt32() == patientId);
    }

    private async Task<int> CreatePatient(string fullName, string address)
    {
        using var form = new MultipartFormDataContent
        {
            { new StringContent(fullName), "FullName" },
            { new StringContent(address), "Address" }
        };

        var createResponse = await _client.PostAsync("/patients", form);
        Assert.Equal(HttpStatusCode.Created, createResponse.StatusCode);

        using var createdJson = JsonDocument.Parse(await createResponse.Content.ReadAsStringAsync());
        return createdJson.RootElement.GetProperty("id").GetInt32();
    }
}
