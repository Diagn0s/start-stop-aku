using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StartStopAku.Domain.Entities;
using StartStopAku.Infrastructure.Persistence;

namespace StartStopAku.Api.Controllers;

public record CompanyValueDto(int Id, string Icon, string Title, string Description, int SortOrder, bool IsActive);

public record SaveCompanyValueRequest(string Icon, string Title, string Description, int SortOrder, bool IsActive);

[ApiController]
[Route("api/company-values")]
public class CompanyValuesController : ControllerBase
{
    private readonly AppDbContext _db;

    public CompanyValuesController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<ActionResult<List<CompanyValueDto>>> GetAll([FromQuery] bool all = false)
    {
        var query = _db.CompanyValues.AsQueryable();
        if (!(all && User.Identity?.IsAuthenticated == true)) query = query.Where(v => v.IsActive);
        var values = await query.OrderBy(v => v.SortOrder).ToListAsync();
        return Ok(values.Select(ToDto));
    }

    [Authorize]
    [HttpPost]
    public async Task<ActionResult<CompanyValueDto>> Create(SaveCompanyValueRequest request)
    {
        var value = MapToEntity(new CompanyValue(), request);
        _db.CompanyValues.Add(value);
        await _db.SaveChangesAsync();
        return Ok(ToDto(value));
    }

    [Authorize]
    [HttpPost("{id:int}")]
    public async Task<ActionResult<CompanyValueDto>> Update(int id, SaveCompanyValueRequest request)
    {
        var value = await _db.CompanyValues.FindAsync(id);
        if (value is null) return NotFound();
        MapToEntity(value, request);
        await _db.SaveChangesAsync();
        return Ok(ToDto(value));
    }

    [Authorize]
    [HttpPost("{id:int}/delete")]
    public async Task<IActionResult> Delete(int id)
    {
        var value = await _db.CompanyValues.FindAsync(id);
        if (value is null) return NotFound();
        _db.CompanyValues.Remove(value);
        await _db.SaveChangesAsync();
        return NoContent();
    }

    private static CompanyValue MapToEntity(CompanyValue v, SaveCompanyValueRequest r)
    {
        v.Icon = r.Icon;
        v.Title = r.Title;
        v.Description = r.Description;
        v.SortOrder = r.SortOrder;
        v.IsActive = r.IsActive;
        return v;
    }

    private static CompanyValueDto ToDto(CompanyValue v) => new(v.Id, v.Icon, v.Title, v.Description, v.SortOrder, v.IsActive);
}
