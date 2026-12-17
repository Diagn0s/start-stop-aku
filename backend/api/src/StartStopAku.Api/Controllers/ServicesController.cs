using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StartStopAku.Domain.Entities;
using StartStopAku.Infrastructure.Persistence;

namespace StartStopAku.Api.Controllers;

public record ServiceDto(int Id, string Section, string Icon, string Title, string Description, string Gradient, int SortOrder, bool IsActive);

public record SaveServiceRequest(string Section, string Icon, string Title, string Description, string Gradient, int SortOrder, bool IsActive);

[ApiController]
[Route("api/services")]
public class ServicesController : ControllerBase
{
    private readonly AppDbContext _db;

    public ServicesController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<ActionResult<List<ServiceDto>>> GetAll([FromQuery] string? section, [FromQuery] bool all = false)
    {
        var query = _db.Services.AsQueryable();
        if (!(all && User.Identity?.IsAuthenticated == true)) query = query.Where(s => s.IsActive);
        if (!string.IsNullOrWhiteSpace(section) && Enum.TryParse<ServiceSection>(section, true, out var sectionEnum))
        {
            query = query.Where(s => s.Section == sectionEnum);
        }
        var services = await query.OrderBy(s => s.SortOrder).ToListAsync();
        return Ok(services.Select(ToDto));
    }

    [Authorize]
    [HttpPost]
    public async Task<ActionResult<ServiceDto>> Create(SaveServiceRequest request)
    {
        var service = MapToEntity(new Service(), request);
        _db.Services.Add(service);
        await _db.SaveChangesAsync();
        return Ok(ToDto(service));
    }

    [Authorize]
    [HttpPost("{id:int}")]
    public async Task<ActionResult<ServiceDto>> Update(int id, SaveServiceRequest request)
    {
        var service = await _db.Services.FindAsync(id);
        if (service is null) return NotFound();
        MapToEntity(service, request);
        await _db.SaveChangesAsync();
        return Ok(ToDto(service));
    }

    [Authorize]
    [HttpPost("{id:int}/delete")]
    public async Task<IActionResult> Delete(int id)
    {
        var service = await _db.Services.FindAsync(id);
        if (service is null) return NotFound();
        _db.Services.Remove(service);
        await _db.SaveChangesAsync();
        return NoContent();
    }

    private static Service MapToEntity(Service s, SaveServiceRequest r)
    {
        s.Section = Enum.Parse<ServiceSection>(r.Section, true);
        s.Icon = r.Icon;
        s.Title = r.Title;
        s.Description = r.Description;
        s.Gradient = r.Gradient;
        s.SortOrder = r.SortOrder;
        s.IsActive = r.IsActive;
        return s;
    }

    private static ServiceDto ToDto(Service s) => new(s.Id, s.Section.ToString(), s.Icon, s.Title, s.Description, s.Gradient, s.SortOrder, s.IsActive);
}
